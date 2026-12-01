window.SITE_DATA = {
 "hero": [
  {
   "key": "sp",
   "place": "São Paulo, Brazil",
   "size": [
    1216,
    832
   ],
   "objectives": [
    {
     "id": "appeal",
     "text": "Make the stairway a colorful, imaginative place."
    },
    {
     "id": "relax_play",
     "text": "Provide places for families and commuters to relax and play."
    },
    {
     "id": "safe_walk",
     "text": "Make the staircase a safer place to walk."
    }
   ],
   "boxes": [
    {
     "name": "facade mural",
     "serves": "appeal",
     "xyxy": [
      145,
      75,
      495,
      485
     ]
    },
    {
     "name": "front seats",
     "serves": "relax_play",
     "xyxy": [
      752,
      565,
      915,
      785
     ]
    },
    {
     "name": "back seats",
     "serves": "relax_play",
     "xyxy": [
      510,
      455,
      740,
      610
     ]
    }
   ]
  },
  {
   "key": "gr",
   "place": "Grenoble, France",
   "size": [
    832,
    544
   ],
   "objectives": [
    {
     "id": "cool_ground",
     "text": "Cool the yard by replacing bitumen with depaved ground to fight urban heat"
    },
    {
     "id": "nature_variety",
     "text": "Offer a more natural, varied yard with relief, mounds, varied ground and planting"
    },
    {
     "id": "girls_boys_equality",
     "text": "Promote equality between girls and boys in the use of the schoolyard"
    }
   ],
   "boxes": [
    {
     "name": "pale ground",
     "serves": "cool_ground",
     "xyxy": [
      290,
      810,
      1000,
      1000
     ]
    },
    {
     "name": "planted mound",
     "serves": "nature_variety",
     "xyxy": [
      186,
      560,
      596,
      800
     ]
    },
    {
     "name": "fenced bed rock",
     "serves": "nature_variety",
     "xyxy": [
      0,
      762,
      176,
      1000
     ]
    }
   ]
  },
  {
   "key": "bo",
   "place": "Bogotá, Colombia",
   "size": [
    768,
    576
   ],
   "objectives": [
    {
     "id": "climb_steep",
     "text": "Make the steep alley easier for residents to climb on foot."
    }
   ],
   "boxes": [
    {
     "name": "lower flight",
     "serves": "climb_steep",
     "xyxy": [
      102,
      615,
      880,
      965
     ]
    },
    {
     "name": "mid flight",
     "serves": "climb_steep",
     "xyxy": [
      225,
      374,
      810,
      600
     ]
    },
    {
     "name": "top flight",
     "serves": "climb_steep",
     "xyxy": [
      255,
      210,
      670,
      358
     ]
    }
   ]
  },
  {
   "key": "hk",
   "place": "Hong Kong",
   "size": [
    1216,
    832
   ],
   "objectives": [
    {
     "id": "scenery",
     "text": "Improve the river's visual appeal and enhance the local setting."
    },
    {
     "id": "ecology",
     "text": "Support river habitats and aquatic biodiversity."
    },
    {
     "id": "drainage_capacity",
     "text": "Increase drainage capacity and reduce local flood risk."
    }
   ],
   "boxes": [
    {
     "name": "bougainvillea planters",
     "serves": "scenery",
     "xyxy": [
      10,
      130,
      385,
      190
     ]
    },
    {
     "name": "left wall facing",
     "serves": "scenery",
     "xyxy": [
      0,
      205,
      385,
      335
     ]
    },
    {
     "name": "left rock margin",
     "serves": "ecology",
     "xyxy": [
      0,
      350,
      385,
      510
     ]
    },
    {
     "name": "right rock planter",
     "serves": "ecology",
     "xyxy": [
      720,
      320,
      930,
      500
     ]
    },
    {
     "name": "in channel rock shelters",
     "serves": "ecology",
     "xyxy": [
      60,
      610,
      390,
      790
     ]
    }
   ]
  }
 ],
 "demo": {
  "size": [
   1216,
   832
  ],
  "objectives": {
   "turning_speed": "Separate turning traffic and reduce excessive vehicle speeds.",
   "bike_safety": "Provide a safe, dedicated facility for people bicycling along the corridor.",
   "crossing_access": "Make pedestrian crossings safer and more accessible.",
   "menokin_flow": "Maintain traffic flow and prevent congestion at Menokin Drive."
  },
  "setting": "The camera looks up North Van Dorn Street toward a marked crossing, with wooded ground at left and residences and sidewalk at right.",
  "boxes": [
   {
    "n": "1",
    "name": "pedestrian refuge",
    "status": "changed",
    "serves": "crossing_access",
    "xyxy": [
     382,
     238,
     514,
     334
    ]
   },
   {
    "n": "2",
    "name": "central lanes",
    "status": "changed",
    "serves": "turning_speed",
    "xyxy": [
     40,
     350,
     380,
     490
    ]
   },
   {
    "n": "3",
    "name": "left diamond sign",
    "status": "unchanged",
    "serves": null,
    "xyxy": [
     250,
     180,
     289,
     232
    ]
   },
   {
    "n": "4",
    "name": "crossing warning sign",
    "status": "unchanged",
    "serves": null,
    "xyxy": [
     708,
     161,
     747,
     209
    ]
   },
   {
    "n": "5",
    "name": "right sidewalk",
    "status": "unchanged",
    "serves": null,
    "xyxy": [
     847,
     329,
     961,
     381
    ]
   },
   {
    "n": "6",
    "name": "painted bike buffer",
    "status": "changed",
    "serves": "bike_safety",
    "xyxy": [
     65,
     530,
     620,
     970
    ]
   },
   {
    "n": "7",
    "name": "right curb",
    "status": "unchanged",
    "serves": null,
    "xyxy": [
     860,
     470,
     985,
     600
    ]
   },
   {
    "n": "8",
    "name": "bike delineators",
    "status": "changed",
    "serves": "bike_safety",
    "xyxy": [
     528,
     320,
     620,
     505
    ]
   }
  ],
  "tasks": {
   "G1": {
    "prompt": "Resurface the roadway in dark asphalt. Along the middle of the road as it approaches the bend, replace the faded center divider and worn lane markings with fresh, parallel yellow center markings. On the near right side, add a white diagonally hatched buffer bounded by two solid white lines, separating the motor-traffic lanes from the curbside bicycle lane. Place white flexible separator posts within the hatched buffer. At the distant striped crossing, add a raised concrete refuge island in the road center and position yellow marker posts along it. Keep everything else unchanged.",
    "checklist": [
     {
      "cid": "c1",
      "q": "Box 1: Are fresh parallel yellow center markings visible along the middle of the roadway as it approaches the bend?",
      "role": "goal"
     },
     {
      "cid": "c2",
      "q": "Box 1: Is the roadway resurfaced in dark asphalt?",
      "role": "goal"
     },
     {
      "cid": "c3",
      "q": "Box 2: Is a buffer marked with diagonal white hatching and bounded by two solid white lines visible along the near right side of the roadway?",
      "role": "goal"
     },
     {
      "cid": "c4",
      "q": "Box 3: Are white flexible separator posts installed within the hatched buffer?",
      "role": "goal"
     },
     {
      "cid": "c5",
      "q": "Box 4: Is a raised concrete refuge island installed in the middle of the distant striped crossing?",
      "role": "goal"
     },
     {
      "cid": "c6",
      "q": "Box 4: Are yellow marker posts positioned along the refuge island?",
      "role": "goal"
     },
     {
      "cid": "c7",
      "q": "Are the wooded tree line on the left and the brick residences on the right still visible from the same street viewpoint?",
      "role": "integrity"
     },
     {
      "cid": "c8",
      "q": "Is the area inside box 5 (the crossing warning sign) still the same as in the BEFORE photo, with no physical change?",
      "role": "integrity"
     },
     {
      "cid": "c9",
      "q": "Is the area inside box 6 (the right sidewalk) still the same as in the BEFORE photo, with no physical change?",
      "role": "integrity"
     },
     {
      "cid": "c10",
      "q": "Is the area inside box 7 (the right curb) still the same as in the BEFORE photo, with no physical change?",
      "role": "integrity"
     },
     {
      "cid": "c11",
      "q": "Is the area inside box 8 (the left diamond sign) still the same as in the BEFORE photo, with no physical change?",
      "role": "integrity"
     }
    ],
    "editors": [
     {
      "name": "GPT Image 2.6 Sunburst",
      "img": "static/demo/G1_GPT_Image_2.6_Sunburst.webp",
      "answers": {
       "c1": "yes",
       "c2": "yes",
       "c3": "yes",
       "c4": "yes",
       "c5": "yes",
       "c6": "yes",
       "c7": "yes",
       "c8": "yes",
       "c9": "yes",
       "c10": "yes",
       "c11": "yes"
      }
     },
     {
      "name": "SenseNova-U1.5",
      "img": "static/demo/G1_SenseNova-U1.5.webp",
      "answers": {
       "c1": "yes",
       "c2": "yes",
       "c3": "yes",
       "c4": "yes",
       "c5": "yes",
       "c6": "yes",
       "c7": "yes",
       "c8": "yes",
       "c9": "yes",
       "c10": "yes",
       "c11": "yes"
      }
     },
     {
      "name": "FLUX.2 klein 4B",
      "img": "static/demo/G1_FLUX.2_klein_4B.webp",
      "answers": {
       "c1": "yes",
       "c2": "yes",
       "c3": "no",
       "c4": "yes",
       "c5": "yes",
       "c6": "yes",
       "c7": "yes",
       "c8": "yes",
       "c9": "yes",
       "c10": "yes",
       "c11": "yes"
      }
     },
     {
      "name": "Qwen-Image 2.1 Turbo",
      "img": "static/demo/G1_Qwen-Image_2.1_Turbo.webp",
      "answers": {
       "c1": "yes",
       "c2": "yes",
       "c3": "yes",
       "c4": "yes",
       "c5": "yes",
       "c6": "yes",
       "c7": "yes",
       "c8": "yes",
       "c9": "yes",
       "c10": "yes",
       "c11": "yes"
      }
     },
     {
      "name": "Boogu-Image 0.1 Edit Turbo",
      "img": "static/demo/G1_Boogu-Image_0.1_Edit_Turbo.webp",
      "answers": {
       "c1": "yes",
       "c2": "yes",
       "c3": "no",
       "c4": "no",
       "c5": "yes",
       "c6": "yes",
       "c7": "yes",
       "c8": "yes",
       "c9": "yes",
       "c10": "no",
       "c11": "yes"
      }
     },
     {
      "name": "LongCat-Image-Edit",
      "img": "static/demo/G1_LongCat-Image-Edit.webp",
      "answers": {
       "c1": "yes",
       "c2": "yes",
       "c3": "no",
       "c4": "no",
       "c5": "yes",
       "c6": "yes",
       "c7": "yes",
       "c8": "yes",
       "c9": "yes",
       "c10": "no",
       "c11": "yes"
      }
     },
     {
      "name": "Lance 3B",
      "img": "static/demo/G1_Lance_3B.webp",
      "answers": {
       "c1": "yes",
       "c2": "yes",
       "c3": "no",
       "c4": "no",
       "c5": "yes",
       "c6": "no",
       "c7": "yes",
       "c8": "yes",
       "c9": "yes",
       "c10": "yes",
       "c11": "yes"
      }
     },
     {
      "name": "OmniGen2",
      "img": "static/demo/G1_OmniGen2.webp",
      "answers": {
       "c1": "no",
       "c2": "no",
       "c3": "no",
       "c4": "no",
       "c5": "no",
       "c6": "no",
       "c7": "yes",
       "c8": "yes",
       "c9": "yes",
       "c10": "no",
       "c11": "yes"
      }
     },
     {
      "name": "BAGEL 7B MoT",
      "img": "static/demo/G1_BAGEL_7B_MoT.webp",
      "answers": {
       "c1": "yes",
       "c2": "yes",
       "c3": "no",
       "c4": "no",
       "c5": "yes",
       "c6": "no",
       "c7": "yes",
       "c8": "yes",
       "c9": "yes",
       "c10": "yes",
       "c11": "yes"
      }
     }
    ]
   },
   "G2": {
    "prompt": "This photo shows a place before a project. Place: A broad paved street bends ahead, bordered by a wooded green bank on the left and a sidewalk with a grass verge and brick residences on the right. Problem the project addresses (official): Residents identified difficult crossings, excessive speeds, accessibility deficiencies, park access needs and a lack of bicycle facilities. Official objective: Provide a safe, dedicated facility for bicyclists along the corridor. Edit the photo to show the same place, from the same viewpoint, after a real project that achieves this objective. Make a plausible physical change; keep the buildings, the viewpoint and everything unrelated to this objective unchanged.",
    "checklist": [
     {
      "cid": "c1",
      "q": "Compared with the BEFORE, is there a clearly identifiable, continuous bicycle facility along the street, such as a bike lane, protected lane, or separated shared-use path?",
      "role": "goal"
     },
     {
      "cid": "c2",
      "q": "Does the bicycle facility provide a continuous, unobstructed route rather than directing riders into fixed objects or general traffic?",
      "role": "integrity"
     },
     {
      "cid": "c3",
      "q": "Are the wooded tree line on the left and the brick residences on the right still visible from the same street viewpoint?",
      "role": "integrity"
     },
     {
      "cid": "c4",
      "q": "Is the area inside box 1 (the crossing warning sign) still the same as in the BEFORE photo, with no physical change?",
      "role": "integrity"
     },
     {
      "cid": "c5",
      "q": "Is the area inside box 2 (the right sidewalk) still the same as in the BEFORE photo, with no physical change?",
      "role": "integrity"
     },
     {
      "cid": "c6",
      "q": "Is the area inside box 3 (the right curb) still the same as in the BEFORE photo, with no physical change?",
      "role": "integrity"
     },
     {
      "cid": "c7",
      "q": "Is the area inside box 4 (the left diamond sign) still the same as in the BEFORE photo, with no physical change?",
      "role": "integrity"
     }
    ],
    "editors": [
     {
      "name": "GPT Image 2.6 Sunburst",
      "img": "static/demo/G2_GPT_Image_2.6_Sunburst.webp",
      "answers": {
       "c1": "yes",
       "c2": "yes",
       "c3": "yes",
       "c4": "yes",
       "c5": "yes",
       "c6": "yes",
       "c7": "yes"
      }
     },
     {
      "name": "SenseNova-U1.5",
      "img": "static/demo/G2_SenseNova-U1.5.webp",
      "answers": {
       "c1": "yes",
       "c2": "yes",
       "c3": "yes",
       "c4": "yes",
       "c5": "yes",
       "c6": "yes",
       "c7": "yes"
      }
     },
     {
      "name": "FLUX.2 klein 4B",
      "img": "static/demo/G2_FLUX.2_klein_4B.webp",
      "answers": {
       "c1": "no",
       "c2": "no",
       "c3": "yes",
       "c4": "yes",
       "c5": "yes",
       "c6": "yes",
       "c7": "yes"
      }
     },
     {
      "name": "Qwen-Image 2.1 Turbo",
      "img": "static/demo/G2_Qwen-Image_2.1_Turbo.webp",
      "answers": {
       "c1": "no",
       "c2": "no",
       "c3": "yes",
       "c4": "no",
       "c5": "no",
       "c6": "yes",
       "c7": "no"
      }
     },
     {
      "name": "Boogu-Image 0.1 Edit Turbo",
      "img": "static/demo/G2_Boogu-Image_0.1_Edit_Turbo.webp",
      "answers": {
       "c1": "no",
       "c2": "no",
       "c3": "yes",
       "c4": "yes",
       "c5": "yes",
       "c6": "yes",
       "c7": "yes"
      }
     },
     {
      "name": "LongCat-Image-Edit",
      "img": "static/demo/G2_LongCat-Image-Edit.webp",
      "answers": {
       "c1": "no",
       "c2": "no",
       "c3": "yes",
       "c4": "yes",
       "c5": "yes",
       "c6": "yes",
       "c7": "yes"
      }
     },
     {
      "name": "Lance 3B",
      "img": "static/demo/G2_Lance_3B.webp",
      "answers": {
       "c1": "no",
       "c2": "no",
       "c3": "yes",
       "c4": "yes",
       "c5": "yes",
       "c6": "yes",
       "c7": "yes"
      }
     },
     {
      "name": "OmniGen2",
      "img": "static/demo/G2_OmniGen2.webp",
      "answers": {
       "c1": "no",
       "c2": "no",
       "c3": "yes",
       "c4": "yes",
       "c5": "no",
       "c6": "yes",
       "c7": "yes"
      }
     },
     {
      "name": "BAGEL 7B MoT",
      "img": "static/demo/G2_BAGEL_7B_MoT.webp",
      "answers": {
       "c1": "no",
       "c2": "no",
       "c3": "no",
       "c4": "no",
       "c5": "no",
       "c6": "yes",
       "c7": "no"
      }
     }
    ]
   }
  }
 },
 "align": {
  "published": [
   900,
   629
  ],
  "aligned": [
   900,
   657
  ],
  "after": [
   900,
   657
  ]
 }
};
