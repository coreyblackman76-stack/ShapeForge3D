(() => {
  const form = document.querySelector("#modelSearch");
  const input = form.elements.model;
  const sources = document.querySelector("#modelSources");
  const results = document.querySelector("#modelResults");
  const status = document.querySelector("#modelStatus");
  const more = document.querySelector("#moreModels");
  const endpoint = "https://commons.wikimedia.org/w/api.php";
  let currentRequest;
  let continuation;
  let query = "";

  function link(label, url, style) {
    const element = document.createElement("a");
    element.className = style;
    element.textContent = label;
    element.href = url;
    return element;
  }

  function updateSources(term) {
    const q = encodeURIComponent(term);
    sources.replaceChildren(
      link("Printables", term ? `https://www.printables.com/search/models?q=${q}` : "https://www.printables.com/model", "action-chip"),
      link("MakerWorld", term ? `https://makerworld.com/en/search/models?keyword=${q}` : "https://makerworld.com/en", "action-chip"),
      link("Thingiverse", term ? `https://www.thingiverse.com/search?q=${q}&type=things` : "https://www.thingiverse.com", "action-chip")
    );
  }

  function modelCard(page, info) {
    const card = document.createElement("article");
    card.className = "model-card";
    const title = page.title.replace(/^File:/, "").replace(/\.stl$/i, "");
    const heading = document.createElement("h3");
    heading.textContent = title;
    const license = document.createElement("p");
    license.textContent = info.extmetadata?.LicenseShortName?.value || "See source for licence";
    if (info.thumburl) {
      const preview = document.createElement("img");
      preview.className = "library-preview";
      preview.loading = "lazy";
      preview.alt = `Preview of ${title}`;
      preview.src = info.thumburl;
      card.append(preview);
    }
    const actions = document.createElement("div");
    actions.className = "quick-actions";
    actions.append(
      link("Download STL", info.url, "secondary"),
      link("Source and licence", info.descriptionurl, "action-chip")
    );
    card.append(heading, license, actions);
    return card;
  }

  async function search(append = false) {
    currentRequest?.abort();
    const request = new AbortController();
    currentRequest = request;
    more.hidden = true;
    if (!append) {
      query = input.value.trim();
      continuation = undefined;
      results.replaceChildren();
      updateSources(query);
    }
    status.textContent = "Loading STL files from Wikimedia Commons…";
    const params = new URLSearchParams({
      action: "query", format: "json", formatversion: "2", origin: "*",
      generator: "search", gsrnamespace: "6", gsrlimit: "18",
      gsrsearch: [query, "filetype:3d"].filter(Boolean).join(" "),
      prop: "imageinfo", iiprop: "url|extmetadata",
      iiurlwidth: "320", iiextmetadatafilter: "LicenseShortName",
      ...continuation
    });

    try {
      const response = await fetch(`${endpoint}?${params}`, {signal: request.signal});
      if (!response.ok) throw new Error("Wikimedia request failed");
      const data = await response.json();
      if (data.error) throw new Error(data.error.info);
      if (request.signal.aborted) return;
      for (const page of data.query?.pages ?? []) {
        const info = page.imageinfo?.[0];
        if (!/\.stl$/i.test(page.title) || !info?.url || !info.descriptionurl) continue;
        results.append(modelCard(page, info));
      }
      continuation = data.continue;
      more.hidden = !continuation;
      status.textContent = results.childElementCount
        ? `${results.childElementCount} STL files shown from Wikimedia Commons.`
        : "No Commons matches. Try a shorter search or use the model-site links above.";
    } catch {
      if (request.signal.aborted) return;
      status.textContent = "Commons is unavailable. You can still search the model sites above.";
      more.hidden = !continuation;
    }
  }

  form.addEventListener("submit", event => {
    event.preventDefault();
    search();
  });
  document.querySelectorAll("[data-model-query]").forEach(button => {
    button.addEventListener("click", () => {
      input.value = button.dataset.modelQuery;
      search();
    });
  });
  more.addEventListener("click", () => search(true));
  search();
})();
