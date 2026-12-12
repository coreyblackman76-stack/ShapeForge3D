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
  const featured = [
    [
      "File:3D Gears Nevit.stl",
      {
        "thumburl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/3D_Gears_Nevit.stl/330px-3D_Gears_Nevit.stl.png",
        "url": "https://upload.wikimedia.org/wikipedia/commons/5/58/3D_Gears_Nevit.stl",
        "descriptionurl": "https://commons.wikimedia.org/wiki/File:3D_Gears_Nevit.stl",
        "extmetadata": {
          "LicenseShortName": {
            "value": "CC0"
          }
        }
      }
    ],
    [
      "File:Christopher Polhem mechanical wooden modelTM1997.stl",
      {
        "thumburl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Christopher_Polhem_mechanical_wooden_modelTM1997.stl/330px-Christopher_Polhem_mechanical_wooden_modelTM1997.stl.png",
        "url": "https://upload.wikimedia.org/wikipedia/commons/9/99/Christopher_Polhem_mechanical_wooden_modelTM1997.stl",
        "descriptionurl": "https://commons.wikimedia.org/wiki/File:Christopher_Polhem_mechanical_wooden_modelTM1997.stl",
        "extmetadata": {
          "LicenseShortName": {
            "value": "CC BY-SA 4.0"
          }
        }
      }
    ],
    [
      "File:Zahnrad 20230523 001.stl",
      {
        "thumburl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Zahnrad_20230523_001.stl/330px-Zahnrad_20230523_001.stl.png",
        "url": "https://upload.wikimedia.org/wikipedia/commons/6/63/Zahnrad_20230523_001.stl",
        "descriptionurl": "https://commons.wikimedia.org/wiki/File:Zahnrad_20230523_001.stl",
        "extmetadata": {
          "LicenseShortName": {
            "value": "CC0"
          }
        }
      }
    ],
    [
      "File:Bevel Gear-Side Clutch Part v9 (Hatch, Crew, Apollo 11 by NASA and Smithsonian Institution).stl",
      {
        "thumburl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Bevel_Gear-Side_Clutch_Part_v9_%28Hatch%2C_Crew%2C_Apollo_11_by_NASA_and_Smithsonian_Institution%29.stl/330px-Bevel_Gear-Side_Clutch_Part_v9_%28Hatch%2C_Crew%2C_Apollo_11_by_NASA_and_Smithsonian_Institution%29.stl.png",
        "url": "https://upload.wikimedia.org/wikipedia/commons/0/00/Bevel_Gear-Side_Clutch_Part_v9_%28Hatch%2C_Crew%2C_Apollo_11_by_NASA_and_Smithsonian_Institution%29.stl",
        "descriptionurl": "https://commons.wikimedia.org/wiki/File:Bevel_Gear-Side_Clutch_Part_v9_(Hatch,_Crew,_Apollo_11_by_NASA_and_Smithsonian_Institution).stl",
        "extmetadata": {
          "LicenseShortName": {
            "value": "CC0"
          }
        }
      }
    ],
    [
      "File:External Input Bevel Gear v27 (Hatch, Crew, Apollo 11 by NASA and Smithsonian Institution).stl",
      {
        "thumburl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/External_Input_Bevel_Gear_v27_%28Hatch%2C_Crew%2C_Apollo_11_by_NASA_and_Smithsonian_Institution%29.stl/330px-External_Input_Bevel_Gear_v27_%28Hatch%2C_Crew%2C_Apollo_11_by_NASA_and_Smithsonian_Institution%29.stl.png",
        "url": "https://upload.wikimedia.org/wikipedia/commons/7/73/External_Input_Bevel_Gear_v27_%28Hatch%2C_Crew%2C_Apollo_11_by_NASA_and_Smithsonian_Institution%29.stl",
        "descriptionurl": "https://commons.wikimedia.org/wiki/File:External_Input_Bevel_Gear_v27_(Hatch,_Crew,_Apollo_11_by_NASA_and_Smithsonian_Institution).stl",
        "extmetadata": {
          "LicenseShortName": {
            "value": "CC0"
          }
        }
      }
    ],
    [
      "File:Gear Cover Plate v2 (Hatch, Crew, Apollo 11 by NASA and Smithsonian Institution).stl",
      {
        "thumburl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Gear_Cover_Plate_v2_%28Hatch%2C_Crew%2C_Apollo_11_by_NASA_and_Smithsonian_Institution%29.stl/330px-Gear_Cover_Plate_v2_%28Hatch%2C_Crew%2C_Apollo_11_by_NASA_and_Smithsonian_Institution%29.stl.png",
        "url": "https://upload.wikimedia.org/wikipedia/commons/7/73/Gear_Cover_Plate_v2_%28Hatch%2C_Crew%2C_Apollo_11_by_NASA_and_Smithsonian_Institution%29.stl",
        "descriptionurl": "https://commons.wikimedia.org/wiki/File:Gear_Cover_Plate_v2_(Hatch,_Crew,_Apollo_11_by_NASA_and_Smithsonian_Institution).stl",
        "extmetadata": {
          "LicenseShortName": {
            "value": "CC0"
          }
        }
      }
    ],
    [
      "File:Gear Cover Plate v3 (Hatch, Crew, Apollo 11 by NASA and Smithsonian Institution).stl",
      {
        "thumburl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Gear_Cover_Plate_v3_%28Hatch%2C_Crew%2C_Apollo_11_by_NASA_and_Smithsonian_Institution%29.stl/330px-Gear_Cover_Plate_v3_%28Hatch%2C_Crew%2C_Apollo_11_by_NASA_and_Smithsonian_Institution%29.stl.png",
        "url": "https://upload.wikimedia.org/wikipedia/commons/8/89/Gear_Cover_Plate_v3_%28Hatch%2C_Crew%2C_Apollo_11_by_NASA_and_Smithsonian_Institution%29.stl",
        "descriptionurl": "https://commons.wikimedia.org/wiki/File:Gear_Cover_Plate_v3_(Hatch,_Crew,_Apollo_11_by_NASA_and_Smithsonian_Institution).stl",
        "extmetadata": {
          "LicenseShortName": {
            "value": "CC0"
          }
        }
      }
    ],
    [
      "File:Key - Ratchet Gear v2 (Hatch, Crew, Apollo 11 by NASA and Smithsonian Institution).stl",
      {
        "thumburl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Key_-_Ratchet_Gear_v2_%28Hatch%2C_Crew%2C_Apollo_11_by_NASA_and_Smithsonian_Institution%29.stl/330px-Key_-_Ratchet_Gear_v2_%28Hatch%2C_Crew%2C_Apollo_11_by_NASA_and_Smithsonian_Institution%29.stl.png",
        "url": "https://upload.wikimedia.org/wikipedia/commons/5/58/Key_-_Ratchet_Gear_v2_%28Hatch%2C_Crew%2C_Apollo_11_by_NASA_and_Smithsonian_Institution%29.stl",
        "descriptionurl": "https://commons.wikimedia.org/wiki/File:Key_-_Ratchet_Gear_v2_(Hatch,_Crew,_Apollo_11_by_NASA_and_Smithsonian_Institution).stl",
        "extmetadata": {
          "LicenseShortName": {
            "value": "CC0"
          }
        }
      }
    ],
    [
      "File:Main Ratchet Gear v12 (Hatch, Crew, Apollo 11 by NASA and Smithsonian Institution).stl",
      {
        "thumburl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/Main_Ratchet_Gear_v12_%28Hatch%2C_Crew%2C_Apollo_11_by_NASA_and_Smithsonian_Institution%29.stl/330px-Main_Ratchet_Gear_v12_%28Hatch%2C_Crew%2C_Apollo_11_by_NASA_and_Smithsonian_Institution%29.stl.png",
        "url": "https://upload.wikimedia.org/wikipedia/commons/4/48/Main_Ratchet_Gear_v12_%28Hatch%2C_Crew%2C_Apollo_11_by_NASA_and_Smithsonian_Institution%29.stl",
        "descriptionurl": "https://commons.wikimedia.org/wiki/File:Main_Ratchet_Gear_v12_(Hatch,_Crew,_Apollo_11_by_NASA_and_Smithsonian_Institution).stl",
        "extmetadata": {
          "LicenseShortName": {
            "value": "CC0"
          }
        }
      }
    ],
    [
      "File:N=13, P=12 External Input Spur Gear v16 (Hatch, Crew, Apollo 11 by NASA and Smithsonian Institution).stl",
      {
        "thumburl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/N%3D13%2C_P%3D12_External_Input_Spur_Gear_v16_%28Hatch%2C_Crew%2C_Apollo_11_by_NASA_and_Smithsonian_Institution%29.stl/330px-N%3D13%2C_P%3D12_External_Input_Spur_Gear_v16_%28Hatch%2C_Crew%2C_Apollo_11_by_NASA_and_Smithsonian_Institution%29.stl.png",
        "url": "https://upload.wikimedia.org/wikipedia/commons/f/ff/N%3D13%2C_P%3D12_External_Input_Spur_Gear_v16_%28Hatch%2C_Crew%2C_Apollo_11_by_NASA_and_Smithsonian_Institution%29.stl",
        "descriptionurl": "https://commons.wikimedia.org/wiki/File:N%3D13,_P%3D12_External_Input_Spur_Gear_v16_(Hatch,_Crew,_Apollo_11_by_NASA_and_Smithsonian_Institution).stl",
        "extmetadata": {
          "LicenseShortName": {
            "value": "CC0"
          }
        }
      }
    ],
    [
      "File:N=19, P=12 Handle Input Spur Gear v13 (Hatch, Crew, Apollo 11 by NASA and Smithsonian Institution).stl",
      {
        "thumburl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/N%3D19%2C_P%3D12_Handle_Input_Spur_Gear_v13_%28Hatch%2C_Crew%2C_Apollo_11_by_NASA_and_Smithsonian_Institution%29.stl/330px-N%3D19%2C_P%3D12_Handle_Input_Spur_Gear_v13_%28Hatch%2C_Crew%2C_Apollo_11_by_NASA_and_Smithsonian_Institution%29.stl.png",
        "url": "https://upload.wikimedia.org/wikipedia/commons/6/61/N%3D19%2C_P%3D12_Handle_Input_Spur_Gear_v13_%28Hatch%2C_Crew%2C_Apollo_11_by_NASA_and_Smithsonian_Institution%29.stl",
        "descriptionurl": "https://commons.wikimedia.org/wiki/File:N%3D19,_P%3D12_Handle_Input_Spur_Gear_v13_(Hatch,_Crew,_Apollo_11_by_NASA_and_Smithsonian_Institution).stl",
        "extmetadata": {
          "LicenseShortName": {
            "value": "CC0"
          }
        }
      }
    ],
    [
      "File:N=19, P=28 - Stat. Ratchet Spur Gear v13 (Hatch, Crew, Apollo 11 by NASA and Smithsonian Institution).stl",
      {
        "thumburl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/N%3D19%2C_P%3D28_-_Stat._Ratchet_Spur_Gear_v13_%28Hatch%2C_Crew%2C_Apollo_11_by_NASA_and_Smithsonian_Institution%29.stl/330px-N%3D19%2C_P%3D28_-_Stat._Ratchet_Spur_Gear_v13_%28Hatch%2C_Crew%2C_Apollo_11_by_NASA_and_Smithsonian_Institution%29.stl.png",
        "url": "https://upload.wikimedia.org/wikipedia/commons/c/cb/N%3D19%2C_P%3D28_-_Stat._Ratchet_Spur_Gear_v13_%28Hatch%2C_Crew%2C_Apollo_11_by_NASA_and_Smithsonian_Institution%29.stl",
        "descriptionurl": "https://commons.wikimedia.org/wiki/File:N%3D19,_P%3D28_-_Stat._Ratchet_Spur_Gear_v13_(Hatch,_Crew,_Apollo_11_by_NASA_and_Smithsonian_Institution).stl",
        "extmetadata": {
          "LicenseShortName": {
            "value": "CC0"
          }
        }
      }
    ],
    [
      "File:N=41, P=28 - Handle Spur Gear v9 (Hatch, Crew, Apollo 11 by NASA and Smithsonian Institution).stl",
      {
        "thumburl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/N%3D41%2C_P%3D28_-_Handle_Spur_Gear_v9_%28Hatch%2C_Crew%2C_Apollo_11_by_NASA_and_Smithsonian_Institution%29.stl/330px-N%3D41%2C_P%3D28_-_Handle_Spur_Gear_v9_%28Hatch%2C_Crew%2C_Apollo_11_by_NASA_and_Smithsonian_Institution%29.stl.png",
        "url": "https://upload.wikimedia.org/wikipedia/commons/d/df/N%3D41%2C_P%3D28_-_Handle_Spur_Gear_v9_%28Hatch%2C_Crew%2C_Apollo_11_by_NASA_and_Smithsonian_Institution%29.stl",
        "descriptionurl": "https://commons.wikimedia.org/wiki/File:N%3D41,_P%3D28_-_Handle_Spur_Gear_v9_(Hatch,_Crew,_Apollo_11_by_NASA_and_Smithsonian_Institution).stl",
        "extmetadata": {
          "LicenseShortName": {
            "value": "CC0"
          }
        }
      }
    ],
    [
      "File:N=41, P=28 - Spur Gear v11 (Hatch, Crew, Apollo 11 by NASA and Smithsonian Institution).stl",
      {
        "thumburl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/N%3D41%2C_P%3D28_-_Spur_Gear_v11_%28Hatch%2C_Crew%2C_Apollo_11_by_NASA_and_Smithsonian_Institution%29.stl/330px-N%3D41%2C_P%3D28_-_Spur_Gear_v11_%28Hatch%2C_Crew%2C_Apollo_11_by_NASA_and_Smithsonian_Institution%29.stl.png",
        "url": "https://upload.wikimedia.org/wikipedia/commons/5/56/N%3D41%2C_P%3D28_-_Spur_Gear_v11_%28Hatch%2C_Crew%2C_Apollo_11_by_NASA_and_Smithsonian_Institution%29.stl",
        "descriptionurl": "https://commons.wikimedia.org/wiki/File:N%3D41,_P%3D28_-_Spur_Gear_v11_(Hatch,_Crew,_Apollo_11_by_NASA_and_Smithsonian_Institution).stl",
        "extmetadata": {
          "LicenseShortName": {
            "value": "CC0"
          }
        }
      }
    ],
    [
      "File:N=67, P=12 Large Section Gear v38 (Hatch, Crew, Apollo 11 by NASA and Smithsonian Institution).stl",
      {
        "thumburl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/N%3D67%2C_P%3D12_Large_Section_Gear_v38_%28Hatch%2C_Crew%2C_Apollo_11_by_NASA_and_Smithsonian_Institution%29.stl/330px-N%3D67%2C_P%3D12_Large_Section_Gear_v38_%28Hatch%2C_Crew%2C_Apollo_11_by_NASA_and_Smithsonian_Institution%29.stl.png",
        "url": "https://upload.wikimedia.org/wikipedia/commons/d/d5/N%3D67%2C_P%3D12_Large_Section_Gear_v38_%28Hatch%2C_Crew%2C_Apollo_11_by_NASA_and_Smithsonian_Institution%29.stl",
        "descriptionurl": "https://commons.wikimedia.org/wiki/File:N%3D67,_P%3D12_Large_Section_Gear_v38_(Hatch,_Crew,_Apollo_11_by_NASA_and_Smithsonian_Institution).stl",
        "extmetadata": {
          "LicenseShortName": {
            "value": "CC0"
          }
        }
      }
    ],
    [
      "File:Ogham Stone at Gearha South (An Gaorthadh Theas).stl",
      {
        "thumburl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Ogham_Stone_at_Gearha_South_%28An_Gaorthadh_Theas%29.stl/330px-Ogham_Stone_at_Gearha_South_%28An_Gaorthadh_Theas%29.stl.png",
        "url": "https://upload.wikimedia.org/wikipedia/commons/4/46/Ogham_Stone_at_Gearha_South_%28An_Gaorthadh_Theas%29.stl",
        "descriptionurl": "https://commons.wikimedia.org/wiki/File:Ogham_Stone_at_Gearha_South_(An_Gaorthadh_Theas).stl",
        "extmetadata": {
          "LicenseShortName": {
            "value": "CC BY-SA 4.0"
          }
        }
      }
    ],
    [
      "File:Esnault mosquito larva pupa separator variation 2.stl",
      {
        "thumburl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/Esnault_mosquito_larva_pupa_separator_variation_2.stl/330px-Esnault_mosquito_larva_pupa_separator_variation_2.stl.png",
        "url": "https://upload.wikimedia.org/wikipedia/commons/3/32/Esnault_mosquito_larva_pupa_separator_variation_2.stl",
        "descriptionurl": "https://commons.wikimedia.org/wiki/File:Esnault_mosquito_larva_pupa_separator_variation_2.stl",
        "extmetadata": {
          "LicenseShortName": {
            "value": "CC BY 4.0"
          }
        }
      }
    ],
    [
      "File:3d Printable Barnstar.stl",
      {
        "thumburl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/3d_Printable_Barnstar.stl/330px-3d_Printable_Barnstar.stl.png",
        "url": "https://upload.wikimedia.org/wikipedia/commons/8/85/3d_Printable_Barnstar.stl",
        "descriptionurl": "https://commons.wikimedia.org/wiki/File:3d_Printable_Barnstar.stl",
        "extmetadata": {
          "LicenseShortName": {
            "value": "CC BY-SA 4.0"
          }
        }
      }
    ],
    [
      "File:WikipediaGlobeOnePiece.stl",
      {
        "thumburl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/WikipediaGlobeOnePiece.stl/330px-WikipediaGlobeOnePiece.stl.png",
        "url": "https://upload.wikimedia.org/wikipedia/commons/8/83/WikipediaGlobeOnePiece.stl",
        "descriptionurl": "https://commons.wikimedia.org/wiki/File:WikipediaGlobeOnePiece.stl",
        "extmetadata": {
          "LicenseShortName": {
            "value": "CC BY-SA 4.0"
          }
        }
      }
    ],
    [
      "File:Logo de Wikimédia TN User Group.stl",
      {
        "thumburl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Logo_de_Wikim%C3%A9dia_TN_User_Group.stl/330px-Logo_de_Wikim%C3%A9dia_TN_User_Group.stl.png",
        "url": "https://upload.wikimedia.org/wikipedia/commons/5/51/Logo_de_Wikim%C3%A9dia_TN_User_Group.stl",
        "descriptionurl": "https://commons.wikimedia.org/wiki/File:Logo_de_Wikim%C3%A9dia_TN_User_Group.stl",
        "extmetadata": {
          "LicenseShortName": {
            "value": "CC BY-SA 4.0"
          }
        }
      }
    ],
    [
      "File:Reconstrução facial - crânio - Cáceres-MT.stl",
      {
        "thumburl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/Reconstru%C3%A7%C3%A3o_facial_-_cr%C3%A2nio_-_C%C3%A1ceres-MT.stl/330px-Reconstru%C3%A7%C3%A3o_facial_-_cr%C3%A2nio_-_C%C3%A1ceres-MT.stl.png",
        "url": "https://upload.wikimedia.org/wikipedia/commons/0/0b/Reconstru%C3%A7%C3%A3o_facial_-_cr%C3%A2nio_-_C%C3%A1ceres-MT.stl",
        "descriptionurl": "https://commons.wikimedia.org/wiki/File:Reconstru%C3%A7%C3%A3o_facial_-_cr%C3%A2nio_-_C%C3%A1ceres-MT.stl",
        "extmetadata": {
          "LicenseShortName": {
            "value": "CC BY-SA 4.0"
          }
        }
      }
    ],
    [
      "File:Puchar Wikipedia 10 cm.stl",
      {
        "thumburl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Puchar_Wikipedia_10_cm.stl/330px-Puchar_Wikipedia_10_cm.stl.png",
        "url": "https://upload.wikimedia.org/wikipedia/commons/4/46/Puchar_Wikipedia_10_cm.stl",
        "descriptionurl": "https://commons.wikimedia.org/wiki/File:Puchar_Wikipedia_10_cm.stl",
        "extmetadata": {
          "LicenseShortName": {
            "value": "CC BY-SA 4.0"
          }
        }
      }
    ],
    [
      "File:Wiktionnary-logo-3D.stl",
      {
        "thumburl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/Wiktionnary-logo-3D.stl/330px-Wiktionnary-logo-3D.stl.png",
        "url": "https://upload.wikimedia.org/wikipedia/commons/f/fa/Wiktionnary-logo-3D.stl",
        "descriptionurl": "https://commons.wikimedia.org/wiki/File:Wiktionnary-logo-3D.stl",
        "extmetadata": {
          "LicenseShortName": {
            "value": "CC BY-SA 3.0"
          }
        }
      }
    ],
    [
      "File:Wikiversity-logo-3D.stl",
      {
        "thumburl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/Wikiversity-logo-3D.stl/330px-Wikiversity-logo-3D.stl.png",
        "url": "https://upload.wikimedia.org/wikipedia/commons/8/82/Wikiversity-logo-3D.stl",
        "descriptionurl": "https://commons.wikimedia.org/wiki/File:Wikiversity-logo-3D.stl",
        "extmetadata": {
          "LicenseShortName": {
            "value": "CC BY-SA 3.0"
          }
        }
      }
    ],
    [
      "File:Meta-wiki-logo-3D.stl",
      {
        "thumburl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Meta-wiki-logo-3D.stl/330px-Meta-wiki-logo-3D.stl.png",
        "url": "https://upload.wikimedia.org/wikipedia/commons/c/c1/Meta-wiki-logo-3D.stl",
        "descriptionurl": "https://commons.wikimedia.org/wiki/File:Meta-wiki-logo-3D.stl",
        "extmetadata": {
          "LicenseShortName": {
            "value": "Public domain"
          }
        }
      }
    ],
    [
      "File:High quality skull.stl",
      {
        "thumburl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/High_quality_skull.stl/330px-High_quality_skull.stl.png",
        "url": "https://upload.wikimedia.org/wikipedia/commons/d/d8/High_quality_skull.stl",
        "descriptionurl": "https://commons.wikimedia.org/wiki/File:High_quality_skull.stl",
        "extmetadata": {
          "LicenseShortName": {
            "value": "CC BY-SA 4.0"
          }
        }
      }
    ],
    [
      "File:Commons-logo.stl",
      {
        "thumburl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Commons-logo.stl/330px-Commons-logo.stl.png",
        "url": "https://upload.wikimedia.org/wikipedia/commons/b/bf/Commons-logo.stl",
        "descriptionurl": "https://commons.wikimedia.org/wiki/File:Commons-logo.stl",
        "extmetadata": {
          "LicenseShortName": {
            "value": "Public domain"
          }
        }
      }
    ],
    [
      "File:J35 elongated triangular orthobicupola.stl",
      {
        "thumburl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/J35_elongated_triangular_orthobicupola.stl/330px-J35_elongated_triangular_orthobicupola.stl.png",
        "url": "https://upload.wikimedia.org/wikipedia/commons/0/09/J35_elongated_triangular_orthobicupola.stl",
        "descriptionurl": "https://commons.wikimedia.org/wiki/File:J35_elongated_triangular_orthobicupola.stl",
        "extmetadata": {
          "LicenseShortName": {
            "value": "Public domain"
          }
        }
      }
    ],
    [
      "File:Decagonal antiprism.stl",
      {
        "thumburl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Decagonal_antiprism.stl/330px-Decagonal_antiprism.stl.png",
        "url": "https://upload.wikimedia.org/wikipedia/commons/5/58/Decagonal_antiprism.stl",
        "descriptionurl": "https://commons.wikimedia.org/wiki/File:Decagonal_antiprism.stl",
        "extmetadata": {
          "LicenseShortName": {
            "value": "Public domain"
          }
        }
      }
    ],
    [
      "File:Apollo 15 landing site 3D.stl",
      {
        "thumburl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Apollo_15_landing_site_3D.stl/330px-Apollo_15_landing_site_3D.stl.png",
        "url": "https://upload.wikimedia.org/wikipedia/commons/9/90/Apollo_15_landing_site_3D.stl",
        "descriptionurl": "https://commons.wikimedia.org/wiki/File:Apollo_15_landing_site_3D.stl",
        "extmetadata": {
          "LicenseShortName": {
            "value": "Public domain"
          }
        }
      }
    ],
    [
      "File:Dawn 3D Model.stl",
      {
        "thumburl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Dawn_3D_Model.stl/330px-Dawn_3D_Model.stl.png",
        "url": "https://upload.wikimedia.org/wikipedia/commons/4/4c/Dawn_3D_Model.stl",
        "descriptionurl": "https://commons.wikimedia.org/wiki/File:Dawn_3D_Model.stl",
        "extmetadata": {
          "LicenseShortName": {
            "value": "Public domain"
          }
        }
      }
    ],
    [
      "File:二十三夜塔（印西市大森）.stl",
      {
        "thumburl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/%E4%BA%8C%E5%8D%81%E4%B8%89%E5%A4%9C%E5%A1%94%EF%BC%88%E5%8D%B0%E8%A5%BF%E5%B8%82%E5%A4%A7%E6%A3%AE%EF%BC%89.stl/330px-%E4%BA%8C%E5%8D%81%E4%B8%89%E5%A4%9C%E5%A1%94%EF%BC%88%E5%8D%B0%E8%A5%BF%E5%B8%82%E5%A4%A7%E6%A3%AE%EF%BC%89.stl.png",
        "url": "https://upload.wikimedia.org/wikipedia/commons/5/58/%E4%BA%8C%E5%8D%81%E4%B8%89%E5%A4%9C%E5%A1%94%EF%BC%88%E5%8D%B0%E8%A5%BF%E5%B8%82%E5%A4%A7%E6%A3%AE%EF%BC%89.stl",
        "descriptionurl": "https://commons.wikimedia.org/wiki/File:%E4%BA%8C%E5%8D%81%E4%B8%89%E5%A4%9C%E5%A1%94%EF%BC%88%E5%8D%B0%E8%A5%BF%E5%B8%82%E5%A4%A7%E6%A3%AE%EF%BC%89.stl",
        "extmetadata": {
          "LicenseShortName": {
            "value": "CC BY 4.0"
          }
        }
      }
    ],
    [
      "File:Small ditrigonal dodecicosidodecahedron.stl",
      {
        "thumburl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/Small_ditrigonal_dodecicosidodecahedron.stl/330px-Small_ditrigonal_dodecicosidodecahedron.stl.png",
        "url": "https://upload.wikimedia.org/wikipedia/commons/e/e2/Small_ditrigonal_dodecicosidodecahedron.stl",
        "descriptionurl": "https://commons.wikimedia.org/wiki/File:Small_ditrigonal_dodecicosidodecahedron.stl",
        "extmetadata": {
          "LicenseShortName": {
            "value": "CC BY-SA 4.0"
          }
        }
      }
    ],
    [
      "File:Grand hendecagrammic bipyramid (dual uniform).stl",
      {
        "thumburl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Grand_hendecagrammic_bipyramid_%28dual_uniform%29.stl/330px-Grand_hendecagrammic_bipyramid_%28dual_uniform%29.stl.png",
        "url": "https://upload.wikimedia.org/wikipedia/commons/a/a9/Grand_hendecagrammic_bipyramid_%28dual_uniform%29.stl",
        "descriptionurl": "https://commons.wikimedia.org/wiki/File:Grand_hendecagrammic_bipyramid_(dual_uniform).stl",
        "extmetadata": {
          "LicenseShortName": {
            "value": "CC BY-SA 4.0"
          }
        }
      }
    ],
    [
      "File:We Are Beautiful – 171216-PLRN-1 – solid.stl",
      {
        "thumburl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/We_Are_Beautiful_%E2%80%93_171216-PLRN-1_%E2%80%93_solid.stl/330px-We_Are_Beautiful_%E2%80%93_171216-PLRN-1_%E2%80%93_solid.stl.png",
        "url": "https://upload.wikimedia.org/wikipedia/commons/6/6e/We_Are_Beautiful_%E2%80%93_171216-PLRN-1_%E2%80%93_solid.stl",
        "descriptionurl": "https://commons.wikimedia.org/wiki/File:We_Are_Beautiful_%E2%80%93_171216-PLRN-1_%E2%80%93_solid.stl",
        "extmetadata": {
          "LicenseShortName": {
            "value": "CC0"
          }
        }
      }
    ],
    [
      "File:We Are Beautiful – 238112-VLNN-1 – surface.stl",
      {
        "thumburl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/We_Are_Beautiful_%E2%80%93_238112-VLNN-1_%E2%80%93_surface.stl/330px-We_Are_Beautiful_%E2%80%93_238112-VLNN-1_%E2%80%93_surface.stl.png",
        "url": "https://upload.wikimedia.org/wikipedia/commons/1/12/We_Are_Beautiful_%E2%80%93_238112-VLNN-1_%E2%80%93_surface.stl",
        "descriptionurl": "https://commons.wikimedia.org/wiki/File:We_Are_Beautiful_%E2%80%93_238112-VLNN-1_%E2%80%93_surface.stl",
        "extmetadata": {
          "LicenseShortName": {
            "value": "CC0"
          }
        }
      }
    ],
    [
      "File:We Are Beautiful – 746625-VLNP-2 – solid.stl",
      {
        "thumburl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/We_Are_Beautiful_%E2%80%93_746625-VLNP-2_%E2%80%93_solid.stl/330px-We_Are_Beautiful_%E2%80%93_746625-VLNP-2_%E2%80%93_solid.stl.png",
        "url": "https://upload.wikimedia.org/wikipedia/commons/f/f5/We_Are_Beautiful_%E2%80%93_746625-VLNP-2_%E2%80%93_solid.stl",
        "descriptionurl": "https://commons.wikimedia.org/wiki/File:We_Are_Beautiful_%E2%80%93_746625-VLNP-2_%E2%80%93_solid.stl",
        "extmetadata": {
          "LicenseShortName": {
            "value": "CC0"
          }
        }
      }
    ],
    [
      "File:3D Model of a Greek Olpe (Oinochoe).stl",
      {
        "thumburl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/3D_Model_of_a_Greek_Olpe_%28Oinochoe%29.stl/330px-3D_Model_of_a_Greek_Olpe_%28Oinochoe%29.stl.png",
        "url": "https://upload.wikimedia.org/wikipedia/commons/3/3d/3D_Model_of_a_Greek_Olpe_%28Oinochoe%29.stl",
        "descriptionurl": "https://commons.wikimedia.org/wiki/File:3D_Model_of_a_Greek_Olpe_(Oinochoe).stl",
        "extmetadata": {
          "LicenseShortName": {
            "value": "CC BY-SA 4.0"
          }
        }
      }
    ],
    [
      "File:3D-Modell des Sierpinski-Dreiecks 20220520 Iteration 10.stl",
      {
        "thumburl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/3D-Modell_des_Sierpinski-Dreiecks_20220520_Iteration_10.stl/330px-3D-Modell_des_Sierpinski-Dreiecks_20220520_Iteration_10.stl.png",
        "url": "https://upload.wikimedia.org/wikipedia/commons/c/ca/3D-Modell_des_Sierpinski-Dreiecks_20220520_Iteration_10.stl",
        "descriptionurl": "https://commons.wikimedia.org/wiki/File:3D-Modell_des_Sierpinski-Dreiecks_20220520_Iteration_10.stl",
        "extmetadata": {
          "LicenseShortName": {
            "value": "CC0"
          }
        }
      }
    ],
    [
      "File:0 A.D. hele corral.stl",
      {
        "thumburl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/0_A.D._hele_corral.stl/330px-0_A.D._hele_corral.stl.png",
        "url": "https://upload.wikimedia.org/wikipedia/commons/1/17/0_A.D._hele_corral.stl",
        "descriptionurl": "https://commons.wikimedia.org/wiki/File:0_A.D._hele_corral.stl",
        "extmetadata": {
          "LicenseShortName": {
            "value": "CC BY-SA 3.0"
          }
        }
      }
    ],
    [
      "File:0 A.D. kush wall gate.stl",
      {
        "thumburl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/0_A.D._kush_wall_gate.stl/330px-0_A.D._kush_wall_gate.stl.png",
        "url": "https://upload.wikimedia.org/wikipedia/commons/d/d4/0_A.D._kush_wall_gate.stl",
        "descriptionurl": "https://commons.wikimedia.org/wiki/File:0_A.D._kush_wall_gate.stl",
        "extmetadata": {
          "LicenseShortName": {
            "value": "CC BY-SA 3.0"
          }
        }
      }
    ],
    [
      "File:0 A.D. maur range struct.stl",
      {
        "thumburl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/0_A.D._maur_range_struct.stl/330px-0_A.D._maur_range_struct.stl.png",
        "url": "https://upload.wikimedia.org/wikipedia/commons/a/af/0_A.D._maur_range_struct.stl",
        "descriptionurl": "https://commons.wikimedia.org/wiki/File:0_A.D._maur_range_struct.stl",
        "extmetadata": {
          "LicenseShortName": {
            "value": "CC BY-SA 3.0"
          }
        }
      }
    ],
    [
      "File:Terrain004 1K.stl",
      {
        "thumburl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Terrain004_1K.stl/330px-Terrain004_1K.stl.png",
        "url": "https://upload.wikimedia.org/wikipedia/commons/8/8f/Terrain004_1K.stl",
        "descriptionurl": "https://commons.wikimedia.org/wiki/File:Terrain004_1K.stl",
        "extmetadata": {
          "LicenseShortName": {
            "value": "CC0"
          }
        }
      }
    ],
    [
      "File:0 A.D. spart range.stl",
      {
        "thumburl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/0_A.D._spart_range.stl/330px-0_A.D._spart_range.stl.png",
        "url": "https://upload.wikimedia.org/wikipedia/commons/2/23/0_A.D._spart_range.stl",
        "descriptionurl": "https://commons.wikimedia.org/wiki/File:0_A.D._spart_range.stl",
        "extmetadata": {
          "LicenseShortName": {
            "value": "CC BY-SA 3.0"
          }
        }
      }
    ],
    [
      "File:U+2A67 Noto Sans Math 20230108.stl",
      {
        "thumburl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/U%2B2A67_Noto_Sans_Math_20230108.stl/330px-U%2B2A67_Noto_Sans_Math_20230108.stl.png",
        "url": "https://upload.wikimedia.org/wikipedia/commons/6/67/U%2B2A67_Noto_Sans_Math_20230108.stl",
        "descriptionurl": "https://commons.wikimedia.org/wiki/File:U%2B2A67_Noto_Sans_Math_20230108.stl",
        "extmetadata": {
          "LicenseShortName": {
            "value": "CC0"
          }
        }
      }
    ],
    [
      "File:U+291C Noto Sans Math 20230108.stl",
      {
        "thumburl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/U%2B291C_Noto_Sans_Math_20230108.stl/330px-U%2B291C_Noto_Sans_Math_20230108.stl.png",
        "url": "https://upload.wikimedia.org/wikipedia/commons/6/61/U%2B291C_Noto_Sans_Math_20230108.stl",
        "descriptionurl": "https://commons.wikimedia.org/wiki/File:U%2B291C_Noto_Sans_Math_20230108.stl",
        "extmetadata": {
          "LicenseShortName": {
            "value": "CC0"
          }
        }
      }
    ],
    [
      "File:U+2140 Noto Sans Math 20230108.stl",
      {
        "thumburl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/U%2B2140_Noto_Sans_Math_20230108.stl/330px-U%2B2140_Noto_Sans_Math_20230108.stl.png",
        "url": "https://upload.wikimedia.org/wikipedia/commons/f/fc/U%2B2140_Noto_Sans_Math_20230108.stl",
        "descriptionurl": "https://commons.wikimedia.org/wiki/File:U%2B2140_Noto_Sans_Math_20230108.stl",
        "extmetadata": {
          "LicenseShortName": {
            "value": "CC0"
          }
        }
      }
    ],
    [
      "File:U+021A Noto Sans 20230206.stl",
      {
        "thumburl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/U%2B021A_Noto_Sans_20230206.stl/330px-U%2B021A_Noto_Sans_20230206.stl.png",
        "url": "https://upload.wikimedia.org/wikipedia/commons/8/8d/U%2B021A_Noto_Sans_20230206.stl",
        "descriptionurl": "https://commons.wikimedia.org/wiki/File:U%2B021A_Noto_Sans_20230206.stl",
        "extmetadata": {
          "LicenseShortName": {
            "value": "CC0"
          }
        }
      }
    ],
    [
      "File:U+04DE Noto Sans 20230413.stl",
      {
        "thumburl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/U%2B04DE_Noto_Sans_20230413.stl/330px-U%2B04DE_Noto_Sans_20230413.stl.png",
        "url": "https://upload.wikimedia.org/wikipedia/commons/a/a2/U%2B04DE_Noto_Sans_20230413.stl",
        "descriptionurl": "https://commons.wikimedia.org/wiki/File:U%2B04DE_Noto_Sans_20230413.stl",
        "extmetadata": {
          "LicenseShortName": {
            "value": "CC0"
          }
        }
      }
    ],
    [
      "File:Pentomino 20230601 001.stl",
      {
        "thumburl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Pentomino_20230601_001.stl/330px-Pentomino_20230601_001.stl.png",
        "url": "https://upload.wikimedia.org/wikipedia/commons/9/94/Pentomino_20230601_001.stl",
        "descriptionurl": "https://commons.wikimedia.org/wiki/File:Pentomino_20230601_001.stl",
        "extmetadata": {
          "LicenseShortName": {
            "value": "CC0"
          }
        }
      }
    ],
    [
      "File:Pentomino 20230601 013.stl",
      {
        "thumburl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/Pentomino_20230601_013.stl/330px-Pentomino_20230601_013.stl.png",
        "url": "https://upload.wikimedia.org/wikipedia/commons/4/43/Pentomino_20230601_013.stl",
        "descriptionurl": "https://commons.wikimedia.org/wiki/File:Pentomino_20230601_013.stl",
        "extmetadata": {
          "LicenseShortName": {
            "value": "CC0"
          }
        }
      }
    ],
    [
      "File:U+1FC6 Noto Sans 20230523.stl",
      {
        "thumburl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/U%2B1FC6_Noto_Sans_20230523.stl/330px-U%2B1FC6_Noto_Sans_20230523.stl.png",
        "url": "https://upload.wikimedia.org/wikipedia/commons/6/64/U%2B1FC6_Noto_Sans_20230523.stl",
        "descriptionurl": "https://commons.wikimedia.org/wiki/File:U%2B1FC6_Noto_Sans_20230523.stl",
        "extmetadata": {
          "LicenseShortName": {
            "value": "CC0"
          }
        }
      }
    ],
    [
      "File:U+2C60 Noto Sans 20230523.stl",
      {
        "thumburl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/U%2B2C60_Noto_Sans_20230523.stl/330px-U%2B2C60_Noto_Sans_20230523.stl.png",
        "url": "https://upload.wikimedia.org/wikipedia/commons/5/5a/U%2B2C60_Noto_Sans_20230523.stl",
        "descriptionurl": "https://commons.wikimedia.org/wiki/File:U%2B2C60_Noto_Sans_20230523.stl",
        "extmetadata": {
          "LicenseShortName": {
            "value": "CC0"
          }
        }
      }
    ],
    [
      "File:U+2E0A Noto Sans 20230523.stl",
      {
        "thumburl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/U%2B2E0A_Noto_Sans_20230523.stl/330px-U%2B2E0A_Noto_Sans_20230523.stl.png",
        "url": "https://upload.wikimedia.org/wikipedia/commons/3/34/U%2B2E0A_Noto_Sans_20230523.stl",
        "descriptionurl": "https://commons.wikimedia.org/wiki/File:U%2B2E0A_Noto_Sans_20230523.stl",
        "extmetadata": {
          "LicenseShortName": {
            "value": "CC0"
          }
        }
      }
    ],
    [
      "File:U+2E29 Noto Sans 20230523.stl",
      {
        "thumburl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/U%2B2E29_Noto_Sans_20230523.stl/330px-U%2B2E29_Noto_Sans_20230523.stl.png",
        "url": "https://upload.wikimedia.org/wikipedia/commons/5/5d/U%2B2E29_Noto_Sans_20230523.stl",
        "descriptionurl": "https://commons.wikimedia.org/wiki/File:U%2B2E29_Noto_Sans_20230523.stl",
        "extmetadata": {
          "LicenseShortName": {
            "value": "CC0"
          }
        }
      }
    ],
    [
      "File:U+214F Noto Sans 20230523.stl",
      {
        "thumburl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/U%2B214F_Noto_Sans_20230523.stl/330px-U%2B214F_Noto_Sans_20230523.stl.png",
        "url": "https://upload.wikimedia.org/wikipedia/commons/9/97/U%2B214F_Noto_Sans_20230523.stl",
        "descriptionurl": "https://commons.wikimedia.org/wiki/File:U%2B214F_Noto_Sans_20230523.stl",
        "extmetadata": {
          "LicenseShortName": {
            "value": "CC0"
          }
        }
      }
    ],
    [
      "File:U+2033 Noto Sans 20230523.stl",
      {
        "thumburl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/U%2B2033_Noto_Sans_20230523.stl/330px-U%2B2033_Noto_Sans_20230523.stl.png",
        "url": "https://upload.wikimedia.org/wikipedia/commons/d/dd/U%2B2033_Noto_Sans_20230523.stl",
        "descriptionurl": "https://commons.wikimedia.org/wiki/File:U%2B2033_Noto_Sans_20230523.stl",
        "extmetadata": {
          "LicenseShortName": {
            "value": "CC0"
          }
        }
      }
    ],
    [
      "File:U+2159 Noto Sans 20230523.stl",
      {
        "thumburl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/U%2B2159_Noto_Sans_20230523.stl/330px-U%2B2159_Noto_Sans_20230523.stl.png",
        "url": "https://upload.wikimedia.org/wikipedia/commons/4/4a/U%2B2159_Noto_Sans_20230523.stl",
        "descriptionurl": "https://commons.wikimedia.org/wiki/File:U%2B2159_Noto_Sans_20230523.stl",
        "extmetadata": {
          "LicenseShortName": {
            "value": "CC0"
          }
        }
      }
    ],
    [
      "File:U+A7A5 Noto Sans 20230523.stl",
      {
        "thumburl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/U%2BA7A5_Noto_Sans_20230523.stl/330px-U%2BA7A5_Noto_Sans_20230523.stl.png",
        "url": "https://upload.wikimedia.org/wikipedia/commons/d/de/U%2BA7A5_Noto_Sans_20230523.stl",
        "descriptionurl": "https://commons.wikimedia.org/wiki/File:U%2BA7A5_Noto_Sans_20230523.stl",
        "extmetadata": {
          "LicenseShortName": {
            "value": "CC0"
          }
        }
      }
    ],
    [
      "File:Eclipse 2017 - Midwest - Minnesota.stl",
      {
        "thumburl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Eclipse_2017_-_Midwest_-_Minnesota.stl/330px-Eclipse_2017_-_Midwest_-_Minnesota.stl.png",
        "url": "https://upload.wikimedia.org/wikipedia/commons/2/25/Eclipse_2017_-_Midwest_-_Minnesota.stl",
        "descriptionurl": "https://commons.wikimedia.org/wiki/File:Eclipse_2017_-_Midwest_-_Minnesota.stl",
        "extmetadata": {
          "LicenseShortName": {
            "value": "Public domain"
          }
        }
      }
    ],
    [
      "File:Brainstem AS.stl",
      {
        "thumburl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Brainstem_AS.stl/330px-Brainstem_AS.stl.png",
        "url": "https://upload.wikimedia.org/wikipedia/commons/d/d2/Brainstem_AS.stl",
        "descriptionurl": "https://commons.wikimedia.org/wiki/File:Brainstem_AS.stl",
        "extmetadata": {
          "LicenseShortName": {
            "value": "CC BY 4.0"
          }
        }
      }
    ],
    [
      "File:Hello World.stl",
      {
        "thumburl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Hello_World.stl/330px-Hello_World.stl.png",
        "url": "https://upload.wikimedia.org/wikipedia/commons/4/4f/Hello_World.stl",
        "descriptionurl": "https://commons.wikimedia.org/wiki/File:Hello_World.stl",
        "extmetadata": {
          "LicenseShortName": {
            "value": "CC0"
          }
        }
      }
    ],
    [
      "File:A a (serif).stl",
      {
        "thumburl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/A_a_%28serif%29.stl/330px-A_a_%28serif%29.stl.png",
        "url": "https://upload.wikimedia.org/wikipedia/commons/a/a0/A_a_%28serif%29.stl",
        "descriptionurl": "https://commons.wikimedia.org/wiki/File:A_a_(serif).stl",
        "extmetadata": {
          "LicenseShortName": {
            "value": "CC0"
          }
        }
      }
    ],
    [
      "File:Tursiops truncatus 3d scan Natural History Museum University of Pisa C 281.stl",
      {
        "thumburl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Tursiops_truncatus_3d_scan_Natural_History_Museum_University_of_Pisa_C_281.stl/330px-Tursiops_truncatus_3d_scan_Natural_History_Museum_University_of_Pisa_C_281.stl.png",
        "url": "https://upload.wikimedia.org/wikipedia/commons/3/3d/Tursiops_truncatus_3d_scan_Natural_History_Museum_University_of_Pisa_C_281.stl",
        "descriptionurl": "https://commons.wikimedia.org/wiki/File:Tursiops_truncatus_3d_scan_Natural_History_Museum_University_of_Pisa_C_281.stl",
        "extmetadata": {
          "LicenseShortName": {
            "value": "CC BY-SA 4.0"
          }
        }
      }
    ],
    [
      "File:Splashscreen Blender 3.5 – Cozy Kitchen Milch5.stl",
      {
        "thumburl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/Splashscreen_Blender_3.5_%E2%80%93_Cozy_Kitchen_Milch5.stl/330px-Splashscreen_Blender_3.5_%E2%80%93_Cozy_Kitchen_Milch5.stl.png",
        "url": "https://upload.wikimedia.org/wikipedia/commons/2/2a/Splashscreen_Blender_3.5_%E2%80%93_Cozy_Kitchen_Milch5.stl",
        "descriptionurl": "https://commons.wikimedia.org/wiki/File:Splashscreen_Blender_3.5_%E2%80%93_Cozy_Kitchen_Milch5.stl",
        "extmetadata": {
          "LicenseShortName": {
            "value": "CC BY-SA 4.0"
          }
        }
      }
    ],
    [
      "File:Splashscreen Blender 3.5 – Cozy Kitchen Regal.stl",
      {
        "thumburl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Splashscreen_Blender_3.5_%E2%80%93_Cozy_Kitchen_Regal.stl/330px-Splashscreen_Blender_3.5_%E2%80%93_Cozy_Kitchen_Regal.stl.png",
        "url": "https://upload.wikimedia.org/wikipedia/commons/2/26/Splashscreen_Blender_3.5_%E2%80%93_Cozy_Kitchen_Regal.stl",
        "descriptionurl": "https://commons.wikimedia.org/wiki/File:Splashscreen_Blender_3.5_%E2%80%93_Cozy_Kitchen_Regal.stl",
        "extmetadata": {
          "LicenseShortName": {
            "value": "CC BY-SA 4.0"
          }
        }
      }
    ],
    [
      "File:Splashscreen Blender 3.5 – Cozy Kitchen Zerbrochenes Ei.stl",
      {
        "thumburl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Splashscreen_Blender_3.5_%E2%80%93_Cozy_Kitchen_Zerbrochenes_Ei.stl/330px-Splashscreen_Blender_3.5_%E2%80%93_Cozy_Kitchen_Zerbrochenes_Ei.stl.png",
        "url": "https://upload.wikimedia.org/wikipedia/commons/7/7e/Splashscreen_Blender_3.5_%E2%80%93_Cozy_Kitchen_Zerbrochenes_Ei.stl",
        "descriptionurl": "https://commons.wikimedia.org/wiki/File:Splashscreen_Blender_3.5_%E2%80%93_Cozy_Kitchen_Zerbrochenes_Ei.stl",
        "extmetadata": {
          "LicenseShortName": {
            "value": "CC BY-SA 4.0"
          }
        }
      }
    ]
  ];
  const shown = new Set();

  function link(label, url, style) {
    const element = document.createElement("a");
    element.className = style;
    element.textContent = label;
    element.href = url;
    element.target = "_blank";
    element.rel = "noopener";
    return element;
  }

  function updateSources(term) {
    const q = encodeURIComponent(term);
    sources.replaceChildren(
      link("Printables", term ? `https://www.printables.com/search/models?q=${q}` : "https://www.printables.com/model", "action-chip"),
      link("MakerWorld", term ? `https://makerworld.com/en/search/models?keyword=${q}` : "https://makerworld.com/en", "action-chip"),
      link("Thingiverse", term ? `https://www.thingiverse.com/search?q=${q}&type=things` : "https://www.thingiverse.com", "action-chip"),
      link("Thangs", term ? `https://thangs.com/search/${q}?scope=all` : "https://thangs.com/", "action-chip"),
      link("Yeggi", term ? `https://www.yeggi.com/q/${q}/` : "https://www.yeggi.com/", "action-chip")
    );
  }

  function addModel(page, info) {
    if (shown.has(page.title)) return;
    shown.add(page.title);
    results.append(modelCard(page, info));
  }

  function showFeatured(term) {
    const words = term.toLowerCase().split(/\s+/).filter(Boolean);
    for (const [title, info] of featured) {
      if (words.every(word => title.toLowerCase().includes(word))) addModel({title}, info);
    }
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
      preview.addEventListener("error", () => preview.remove(), {once: true});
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
      shown.clear();
      updateSources(query);
      showFeatured(query);
    }
    status.textContent = "Searching Wikimedia Commons…";
    let timedOut = false;
    const deadline = setTimeout(() => {
      timedOut = true;
      request.abort();
    }, 4500);
    const params = new URLSearchParams({
      action: "query", format: "json", formatversion: "2", origin: "*",
      generator: "search", gsrnamespace: "6", gsrlimit: "12",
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
      for (const page of (data.query?.pages ?? []).sort((a, b) => a.index - b.index)) {
        const info = page.imageinfo?.[0];
        if (!/\.stl$/i.test(page.title) || !info?.url || !info.descriptionurl) continue;
        addModel(page, info);
      }
      continuation = data.continue;
      more.hidden = !continuation;
      status.textContent = results.childElementCount
        ? `${results.childElementCount} STL files shown from Wikimedia Commons.`
        : "No Commons matches. Try a shorter search or use the model-site links above.";
    } catch {
      if (currentRequest !== request) return;
      status.textContent = timedOut
        ? "Commons is taking longer than expected. Use the available files or search the model sites above."
        : "Commons is unavailable. Use the available files or search the model sites above.";
      more.hidden = !continuation;
    } finally {
      clearTimeout(deadline);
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
  input.value = new URLSearchParams(location.search).get("q") || "";
  search();
})();
