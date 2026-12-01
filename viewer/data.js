window.VIEWER_DATA = {
 "U1": [
  {
   "id": "U1-1",
   "task": "U1",
   "place": "Sapporo, Japan",
   "images": [
    {
     "src": "img/U1-1_before.jpg",
     "caption": "Before (input, with numbered boxes)",
     "input": true,
     "boxes": {
      "1": [
       132,
       452,
       198,
       549
      ],
      "2": [
       606,
       367,
       641,
       511
      ],
      "3": [
       358,
       412,
       396,
       505
      ],
      "4": [
       709,
       678,
       844,
       845
      ],
      "5": [
       209,
       478,
       278,
       553
      ],
      "6": [
       811,
       350,
       850,
       660
      ]
     }
    },
    {
     "src": "img/U1-1_after.jpg",
     "caption": "After (input, with numbered boxes)",
     "input": true,
     "boxes": {
      "1": [
       132,
       452,
       198,
       549
      ],
      "2": [
       606,
       367,
       641,
       511
      ],
      "3": [
       358,
       412,
       396,
       505
      ],
      "4": [
       709,
       678,
       844,
       845
      ],
      "5": [
       209,
       478,
       278,
       553
      ],
      "6": [
       811,
       350,
       850,
       660
      ]
     }
    }
   ],
   "prompt": "Project brief:\nA small residential park gravel playground in Sapporo, viewed obliquely from its front grassy edge toward the houses and perimeter fence. Help first-time visitors identify and navigate the park more easily.\n\nImage 1 is the site before the project; image 2 is the same site after it.\nThe same numbered boxes are drawn on both photos.\nEach numbered box marks the same part of the scene in both photos (the photos may be slightly shifted). Which marked regions show a change made for the priority stated in the brief? A region counts only if it changed between the Before and After photos AND that change serves this priority. Select all that apply.\nThink it through, then end with a line 'Answer: <numbers>' listing every correct region number, separated by commas (e.g. 'Answer: 2, 5'). If no region qualifies, end with the line 'Answer: none'.",
   "brief": "A small residential park gravel playground in Sapporo, viewed obliquely from its front grassy edge toward the houses and perimeter fence.",
   "goal": "Help first-time visitors identify and navigate the park more easily.",
   "question": "Which marked regions show a change made for the priority stated in the brief?",
   "boxes": {
    "1": "yellow toddler climber",
    "2": "mature tree trunk",
    "3": "play area fence",
    "4": "foreground boundary stone",
    "5": "blue red low play",
    "6": "entrance sign"
   },
   "options": null,
   "key": "none",
   "models": [
    {
     "model": "Claude Opus 5.5",
     "answer": "6",
     "ok": false,
     "wrong": [
      "6"
     ]
    },
    {
     "model": "GPT-6.1 Sol",
     "answer": "6",
     "ok": false,
     "wrong": [
      "6"
     ]
    },
    {
     "model": "Muse Ember",
     "answer": "1, 5",
     "ok": false,
     "wrong": [
      "1",
      "5"
     ]
    },
    {
     "model": "Claude Haiku 5.5",
     "answer": "6",
     "ok": false,
     "wrong": [
      "6"
     ]
    },
    {
     "model": "Muse Glimmer 30B",
     "answer": "1, 5",
     "ok": false,
     "wrong": [
      "1",
      "5"
     ]
    }
   ]
  },
  {
   "id": "U1-2",
   "task": "U1",
   "place": "Indore, India",
   "images": [
    {
     "src": "img/U1-2_before.jpg",
     "caption": "Before (input, with numbered boxes)",
     "input": true,
     "boxes": {
      "1": [
       628,
       354,
       951,
       603
      ],
      "2": [
       111,
       609,
       611,
       868
      ],
      "3": [
       107,
       28,
       585,
       586
      ],
      "4": [
       0,
       735,
       80,
       793
      ]
     }
    },
    {
     "src": "img/U1-2_after.jpg",
     "caption": "After (input, with numbered boxes)",
     "input": true,
     "boxes": {
      "1": [
       628,
       354,
       951,
       603
      ],
      "2": [
       111,
       609,
       611,
       868
      ],
      "3": [
       107,
       28,
       585,
       586
      ],
      "4": [
       0,
       735,
       80,
       793
      ]
     }
    }
   ],
   "prompt": "Project brief:\nAn exterior frontal view from the paved courtyard towards the tower and entrance porch of Hari Rao Holkar Chhatri in Indore, India. Improve visitors’ after-dark experience through dedicated monument illumination.\n\nImage 1 is the site before the project; image 2 is the same site after it.\nThe same numbered boxes are drawn on both photos.\nEach numbered box marks the same part of the scene in both photos (the photos may be slightly shifted). Which marked regions show a change made for the priority stated in the brief? A region counts only if it changed between the Before and After photos AND that change serves this priority. Select all that apply.\nThink it through, then end with a line 'Answer: <numbers>' listing every correct region number, separated by commas (e.g. 'Answer: 2, 5'). If no region qualifies, end with the line 'Answer: none'.",
   "brief": "An exterior frontal view from the paved courtyard towards the tower and entrance porch of Hari Rao Holkar Chhatri in Indore, India.",
   "goal": "Improve visitors’ after-dark experience through dedicated monument illumination.",
   "question": "Which marked regions show a change made for the priority stated in the brief?",
   "boxes": {
    "1": "domed porch roof",
    "2": "square stone body",
    "3": "carved tower",
    "4": "existing floodlight"
   },
   "options": null,
   "key": "none",
   "models": [
    {
     "model": "Claude Opus 5.5",
     "answer": "none",
     "ok": true,
     "wrong": []
    },
    {
     "model": "GPT-6.1 Sol",
     "answer": "2",
     "ok": false,
     "wrong": [
      "2"
     ]
    },
    {
     "model": "Muse Ember",
     "answer": "none",
     "ok": true,
     "wrong": []
    },
    {
     "model": "Claude Haiku 5.5",
     "answer": "none",
     "ok": true,
     "wrong": []
    },
    {
     "model": "Muse Glimmer 30B",
     "answer": "1, 3",
     "ok": false,
     "wrong": [
      "1",
      "3"
     ]
    }
   ]
  },
  {
   "id": "U1-3",
   "task": "U1",
   "place": "Zanzibar City, Tanzania",
   "images": [
    {
     "src": "img/U1-3_before.jpg",
     "caption": "Before (input, with numbered boxes)",
     "input": true,
     "boxes": {
      "1": [
       370,
       70,
       680,
       260
      ],
      "2": [
       690,
       420,
       720,
       440
      ],
      "3": [
       160,
       290,
       800,
       410
      ],
      "4": [
       390,
       870,
       425,
       910
      ],
      "5": [
       190,
       690,
       830,
       860
      ],
      "6": [
       160,
       500,
       840,
       680
      ]
     }
    },
    {
     "src": "img/U1-3_after.jpg",
     "caption": "After (input, with numbered boxes)",
     "input": true,
     "boxes": {
      "1": [
       370,
       70,
       680,
       260
      ],
      "2": [
       700,
       440,
       730,
       460
      ],
      "3": [
       160,
       290,
       800,
       410
      ],
      "4": [
       400,
       900,
       435,
       940
      ],
      "5": [
       190,
       690,
       830,
       860
      ],
      "6": [
       160,
       500,
       840,
       680
      ]
     }
    }
   ],
   "prompt": "Project brief:\nStreet-facing view of the Old Dispensary's principal three-level carved-timber veranda facade in Stone Town, Zanzibar. Provide step-free access for visitors entering the building\n\nImage 1 is the site before the project; image 2 is the same site after it.\nThe same numbered boxes are drawn on both photos.\nEach numbered box marks the same part of the scene in both photos (the photos may be slightly shifted). Which marked regions show a change made for the priority stated in the brief? A region counts only if it changed between the Before and After photos AND that change serves this priority. Select all that apply.\nThink it through, then end with a line 'Answer: <numbers>' listing every correct region number, separated by commas (e.g. 'Answer: 2, 5'). If no region qualifies, end with the line 'Answer: none'.",
   "brief": "Street-facing view of the Old Dispensary's principal three-level carved-timber veranda facade in Stone Town, Zanzibar.",
   "goal": "Provide step-free access for visitors entering the building",
   "question": "Which marked regions show a change made for the priority stated in the brief?",
   "boxes": {
    "1": "parapet gable",
    "2": "terracotta roof tiles",
    "3": "upper veranda timber",
    "4": "entry step",
    "5": "ground floor arcade",
    "6": "middle veranda timber"
   },
   "options": null,
   "key": "none",
   "models": [
    {
     "model": "Claude Opus 5.5",
     "answer": "none",
     "ok": true,
     "wrong": []
    },
    {
     "model": "GPT-6.1 Sol",
     "answer": "4",
     "ok": false,
     "wrong": [
      "4"
     ]
    },
    {
     "model": "Muse Ember",
     "answer": "none",
     "ok": true,
     "wrong": []
    },
    {
     "model": "Claude Haiku 5.5",
     "answer": "4",
     "ok": false,
     "wrong": [
      "4"
     ]
    },
    {
     "model": "Muse Glimmer 30B",
     "answer": "4",
     "ok": false,
     "wrong": [
      "4"
     ]
    }
   ]
  },
  {
   "id": "U1-4",
   "task": "U1",
   "place": "Sydney, Australia",
   "images": [
    {
     "src": "img/U1-4_before.jpg",
     "caption": "Before (input, with numbered boxes)",
     "input": true,
     "boxes": {
      "1": [
       70,
       555,
       450,
       755
      ],
      "2": [
       790,
       230,
       900,
       420
      ],
      "3": [
       0,
       775,
       520,
       1000
      ],
      "4": [
       300,
       415,
       532,
       540
      ]
     }
    },
    {
     "src": "img/U1-4_after.jpg",
     "caption": "After (input, with numbered boxes)",
     "input": true,
     "boxes": {
      "1": [
       70,
       555,
       450,
       755
      ],
      "2": [
       790,
       230,
       900,
       420
      ],
      "3": [
       0,
       775,
       520,
       1000
      ],
      "4": [
       300,
       415,
       532,
       540
      ]
     }
    }
   ],
   "prompt": "Project brief:\nA former side street end in Chippendale, Sydney, seen from the road junction looking along the street towards a brick terrace on the right and a hoarded redevelopment site on the left. Eliminate through-traffic and provide needed public open space in Chippendale.\n\nImage 1 is the site before the project; image 2 is the same site after it.\nThe same numbered boxes are drawn on both photos.\nEach numbered box marks the same part of the scene in both photos (the photos may be slightly shifted). Which marked regions show a change made for the priority stated in the brief? A region counts only if it changed between the Before and After photos AND that change serves this priority. Select all that apply.\nThink it through, then end with a line 'Answer: <numbers>' listing every correct region number, separated by commas (e.g. 'Answer: 2, 5'). If no region qualifies, end with the line 'Answer: none'.",
   "brief": "A former side street end in Chippendale, Sydney, seen from the road junction looking along the street towards a brick terrace on the right and a hoarded redevelopment site on the left.",
   "goal": "Eliminate through-traffic and provide needed public open space in Chippendale.",
   "question": "Which marked regions show a change made for the priority stated in the brief?",
   "boxes": {
    "1": "bollard row",
    "2": "brick terrace right",
    "3": "zebra crossing",
    "4": "park lawn planting"
   },
   "options": null,
   "key": "1, 4",
   "models": [
    {
     "model": "Claude Opus 5.5",
     "answer": "1, 4",
     "ok": true,
     "wrong": []
    },
    {
     "model": "GPT-6.1 Sol",
     "answer": "1, 3, 4",
     "ok": false,
     "wrong": [
      "3"
     ]
    },
    {
     "model": "Muse Ember",
     "answer": "1, 3, 4",
     "ok": false,
     "wrong": [
      "3"
     ]
    },
    {
     "model": "Claude Haiku 5.5",
     "answer": "1, 4",
     "ok": true,
     "wrong": []
    },
    {
     "model": "Muse Glimmer 30B",
     "answer": "1, 3, 4",
     "ok": false,
     "wrong": [
      "3"
     ]
    }
   ]
  },
  {
   "id": "U1-5",
   "task": "U1",
   "place": "Thessaloniki, Greece",
   "images": [
    {
     "src": "img/U1-5_before.jpg",
     "caption": "Before (input, with numbered boxes)",
     "input": true,
     "boxes": {
      "1": [
       270,
       803,
       632,
       992
      ],
      "2": [
       462,
       680,
       623,
       777
      ],
      "3": [
       793,
       272,
       933,
       354
      ],
      "4": [
       839,
       530,
       986,
       626
      ],
      "5": [
       654,
       642,
       806,
       770
      ],
      "6": [
       170,
       611,
       289,
       708
      ]
     }
    },
    {
     "src": "img/U1-5_after.jpg",
     "caption": "After (input, with numbered boxes)",
     "input": true,
     "boxes": {
      "1": [
       270,
       803,
       632,
       992
      ],
      "2": [
       462,
       680,
       623,
       777
      ],
      "3": [
       799,
       241,
       939,
       318
      ],
      "4": [
       839,
       530,
       986,
       626
      ],
      "5": [
       654,
       642,
       806,
       770
      ],
      "6": [
       170,
       611,
       289,
       708
      ]
     }
    }
   ],
   "prompt": "Project brief:\nStreet-level view looking down Agias Sofias Street between continuous mid-rise shopfront buildings in Thessaloniki. Enable unobstructed everyday movement through the street.\n\nImage 1 is the site before the project; image 2 is the same site after it.\nThe same numbered boxes are drawn on both photos.\nEach numbered box marks the same part of the scene in both photos (the photos may be slightly shifted). Which marked regions show a change made for the priority stated in the brief? A region counts only if it changed between the Before and After photos AND that change serves this priority. Select all that apply.\nThink it through, then end with a line 'Answer: <numbers>' listing every correct region number, separated by commas (e.g. 'Answer: 2, 5'). If no region qualifies, end with the line 'Answer: none'.",
   "brief": "Street-level view looking down Agias Sofias Street between continuous mid-rise shopfront buildings in Thessaloniki.",
   "goal": "Enable unobstructed everyday movement through the street.",
   "question": "Which marked regions show a change made for the priority stated in the brief?",
   "boxes": {
    "1": "forecourt paving",
    "2": "round basin",
    "3": "existing shop canopy",
    "4": "right frontage seating",
    "5": "cube seat cluster",
    "6": "left ledge bench"
   },
   "options": null,
   "key": "1",
   "models": [
    {
     "model": "Claude Opus 5.5",
     "answer": "1",
     "ok": true,
     "wrong": []
    },
    {
     "model": "GPT-6.1 Sol",
     "answer": "1, 4",
     "ok": false,
     "wrong": [
      "4"
     ]
    },
    {
     "model": "Muse Ember",
     "answer": "1, 4",
     "ok": false,
     "wrong": [
      "4"
     ]
    },
    {
     "model": "Claude Haiku 5.5",
     "answer": "1, 5, 6",
     "ok": false,
     "wrong": [
      "5",
      "6"
     ]
    },
    {
     "model": "Muse Glimmer 30B",
     "answer": "1, 5, 6",
     "ok": false,
     "wrong": [
      "5",
      "6"
     ]
    }
   ]
  }
 ],
 "U2": [
  {
   "id": "U2-1",
   "task": "U2",
   "place": "New York City, United States",
   "images": [
    {
     "src": "img/U2-1_before.jpg",
     "caption": "Before (input, with numbered boxes)",
     "input": true,
     "boxes": {
      "1": [
       0,
       700,
       100,
       1000
      ],
      "2": [
       799,
       553,
       820,
       594
      ],
      "3": [
       380,
       172,
       620,
       200
      ],
      "4": [
       672,
       645,
       930,
       850
      ],
      "5": [
       110,
       455,
       490,
       650
      ]
     }
    },
    {
     "src": "img/U2-1_after.jpg",
     "caption": "After (input, with numbered boxes)",
     "input": true,
     "boxes": {
      "1": [
       0,
       700,
       100,
       1000
      ],
      "2": [
       799,
       553,
       820,
       594
      ],
      "3": [
       380,
       172,
       620,
       200
      ],
      "4": [
       672,
       645,
       930,
       850
      ],
      "5": [
       110,
       455,
       490,
       650
      ]
     }
    }
   ],
   "prompt": "Project brief:\nAn elevated camera looks along Kappock Street toward the divided junction beside the Henry Hudson Parkway ramps in the Bronx.\n\nImage 1 is the site before the project; image 2 is the same site after it.\nThe same numbered boxes are drawn on both photos.\nEach numbered box marks the same part of the scene in both photos (the photos may be slightly shifted). Assign each marked region to the objective its change serves. Use 'No change here' for a region that did not change, and 'Not a documented objective' for a change that serves none of the listed objectives. A letter may be used more than once, and some letters may be unused.\nObjectives:\nA. Not a documented objective.\nB. No change here.\nC. Align pedestrian routes with where people want to cross.\nD. Give riders waiting at the relocated bus stop more sidewalk space.\nE. Reduce conflicts between turning vehicles.\nThink it through, then end with a line 'Answer: 1-<letter>, 2-<letter>, 3-<letter>, 4-<letter>, 5-<letter>'.",
   "brief": "An elevated camera looks along Kappock Street toward the divided junction beside the Henry Hudson Parkway ramps in the Bronx.",
   "goal": null,
   "question": "Assign each marked region to the objective its change serves.",
   "boxes": {
    "1": "bus stop curb buildout",
    "2": "retained hydrant",
    "3": "far crosswalk existing",
    "4": "old crosswalk removed",
    "5": "new crosswalk stripe"
   },
   "options": {
    "A": "Not a documented objective.",
    "B": "No change here.",
    "C": "Align pedestrian routes with where people want to cross.",
    "D": "Give riders waiting at the relocated bus stop more sidewalk space.",
    "E": "Reduce conflicts between turning vehicles."
   },
   "key": "1-D, 2-B, 3-B, 4-C, 5-C",
   "models": [
    {
     "model": "Claude Opus 5.5",
     "answer": "1-D, 2-B, 3-B, 4-C, 5-C",
     "ok": true,
     "wrong": []
    },
    {
     "model": "GPT-6.1 Sol",
     "answer": "1-D, 2-B, 3-C, 4-C, 5-C",
     "ok": false,
     "wrong": [
      "3"
     ]
    },
    {
     "model": "Muse Ember",
     "answer": "1-D, 2-B, 3-B, 4-C, 5-C",
     "ok": true,
     "wrong": []
    },
    {
     "model": "Claude Haiku 5.5",
     "answer": "1-D, 2-B, 3-C, 4-E, 5-C",
     "ok": false,
     "wrong": [
      "4",
      "3"
     ]
    },
    {
     "model": "Muse Glimmer 30B",
     "answer": "1-D, 2-B, 3-B, 4-E, 5-C",
     "ok": false,
     "wrong": [
      "4"
     ]
    }
   ]
  },
  {
   "id": "U2-2",
   "task": "U2",
   "place": "Alexandria, United States",
   "images": [
    {
     "src": "img/U2-2_before.jpg",
     "caption": "Before (input, with numbered boxes)",
     "input": true,
     "boxes": {
      "1": [
       65,
       530,
       620,
       970
      ],
      "2": [
       860,
       470,
       985,
       600
      ],
      "3": [
       708,
       161,
       747,
       209
      ],
      "4": [
       382,
       238,
       514,
       334
      ],
      "5": [
       250,
       180,
       289,
       232
      ],
      "6": [
       40,
       350,
       380,
       490
      ],
      "7": [
       847,
       329,
       961,
       381
      ],
      "8": [
       528,
       320,
       620,
       505
      ]
     }
    },
    {
     "src": "img/U2-2_after.jpg",
     "caption": "After (input, with numbered boxes)",
     "input": true,
     "boxes": {
      "1": [
       65,
       530,
       620,
       970
      ],
      "2": [
       860,
       470,
       985,
       600
      ],
      "3": [
       708,
       161,
       747,
       209
      ],
      "4": [
       382,
       238,
       514,
       334
      ],
      "5": [
       250,
       180,
       289,
       232
      ],
      "6": [
       40,
       350,
       380,
       490
      ],
      "7": [
       847,
       329,
       961,
       381
      ],
      "8": [
       528,
       320,
       620,
       505
      ]
     }
    }
   ],
   "prompt": "Project brief:\nThe camera looks up North Van Dorn Street toward a marked crossing, with wooded ground at left and residences and sidewalk at right.\n\nImage 1 is the site before the project; image 2 is the same site after it.\nThe same numbered boxes are drawn on both photos.\nEach numbered box marks the same part of the scene in both photos (the photos may be slightly shifted). Assign each marked region to the objective its change serves. Use 'No change here' for a region that did not change, and 'Not a documented objective' for a change that serves none of the listed objectives. A letter may be used more than once, and some letters may be unused.\nObjectives:\nA. Separate turning traffic and reduce excessive vehicle speeds.\nB. No change here.\nC. Make pedestrian crossings safer and more accessible.\nD. Not a documented objective.\nE. Maintain traffic flow and prevent congestion at Menokin Drive.\nF. Provide a safe, dedicated facility for people bicycling along the corridor.\nThink it through, then end with a line 'Answer: 1-<letter>, 2-<letter>, 3-<letter>, 4-<letter>, 5-<letter>, 6-<letter>, 7-<letter>, 8-<letter>'.",
   "brief": "The camera looks up North Van Dorn Street toward a marked crossing, with wooded ground at left and residences and sidewalk at right.",
   "goal": null,
   "question": "Assign each marked region to the objective its change serves.",
   "boxes": {
    "1": "painted bike buffer",
    "2": "right curb",
    "3": "crossing warning sign",
    "4": "pedestrian refuge",
    "5": "left diamond sign",
    "6": "central lanes",
    "7": "right sidewalk",
    "8": "bike delineators"
   },
   "options": {
    "A": "Separate turning traffic and reduce excessive vehicle speeds.",
    "B": "No change here.",
    "C": "Make pedestrian crossings safer and more accessible.",
    "D": "Not a documented objective.",
    "E": "Maintain traffic flow and prevent congestion at Menokin Drive.",
    "F": "Provide a safe, dedicated facility for people bicycling along the corridor."
   },
   "key": "1-F, 2-B, 3-B, 4-C, 5-B, 6-A, 7-B, 8-F",
   "models": [
    {
     "model": "Claude Opus 5.5",
     "answer": "1-F, 2-B, 3-B, 4-C, 5-B, 6-A, 7-B, 8-F",
     "ok": true,
     "wrong": []
    },
    {
     "model": "GPT-6.1 Sol",
     "answer": "1-F, 2-B, 3-B, 4-C, 5-B, 6-A, 7-B, 8-F",
     "ok": true,
     "wrong": []
    },
    {
     "model": "Muse Ember",
     "answer": "1-E, 2-B, 3-B, 4-C, 5-B, 6-A, 7-B, 8-F",
     "ok": false,
     "wrong": [
      "1"
     ]
    },
    {
     "model": "Claude Haiku 5.5",
     "answer": "1-F, 2-B, 3-B, 4-A, 5-B, 6-D, 7-B, 8-F",
     "ok": false,
     "wrong": [
      "6",
      "4"
     ]
    },
    {
     "model": "Muse Glimmer 30B",
     "answer": "1-F, 2-B, 3-B, 4-E, 5-B, 6-A, 7-B, 8-F",
     "ok": false,
     "wrong": [
      "4"
     ]
    }
   ]
  },
  {
   "id": "U2-3",
   "task": "U2",
   "place": "Alexandria, United States",
   "images": [
    {
     "src": "img/U2-3_before.jpg",
     "caption": "Before (input, with numbered boxes)",
     "input": true,
     "boxes": {
      "1": [
       888,
       652,
       922,
       795
      ],
      "2": [
       755,
       738,
       872,
       840
      ],
      "3": [
       235,
       258,
       329,
       318
      ],
      "4": [
       52,
       735,
       650,
       998
      ],
      "5": [
       0,
       639,
       90,
       685
      ],
      "6": [
       271,
       623,
       304,
       705
      ],
      "7": [
       105,
       687,
       170,
       724
      ]
     }
    },
    {
     "src": "img/U2-3_after.jpg",
     "caption": "After (input, with numbered boxes)",
     "input": true,
     "boxes": {
      "1": [
       888,
       652,
       922,
       795
      ],
      "2": [
       755,
       738,
       872,
       840
      ],
      "3": [
       235,
       258,
       329,
       318
      ],
      "4": [
       52,
       735,
       650,
       998
      ],
      "5": [
       0,
       639,
       90,
       685
      ],
      "6": [
       271,
       623,
       304,
       705
      ],
      "7": [
       105,
       687,
       170,
       724
      ]
     }
    }
   ],
   "prompt": "Project brief:\nA street-level view along North Van Dorn Street in Alexandria, looking toward the brick church building and its white steeple.\n\nImage 1 is the site before the project; image 2 is the same site after it.\nThe same numbered boxes are drawn on both photos.\nEach numbered box marks the same part of the scene in both photos (the photos may be slightly shifted). Assign each marked region to the objective its change serves. Use 'No change here' for a region that did not change, and 'Not a documented objective' for a change that serves none of the listed objectives. A letter may be used more than once, and some letters may be unused.\nObjectives:\nA. Not a documented objective.\nB. Improve accessible pedestrian approaches, curb ramps and bus-stop facilities.\nC. Make pedestrian road crossings safer and reduce difficult crossing conditions.\nD. Reduce vehicle speeds and turning conflicts through a narrower, organized roadway.\nE. Provide safe, dedicated and comfortable bicycle space along the corridor.\nF. No change here.\nThink it through, then end with a line 'Answer: 1-<letter>, 2-<letter>, 3-<letter>, 4-<letter>, 5-<letter>, 6-<letter>, 7-<letter>'.",
   "brief": "A street-level view along North Van Dorn Street in Alexandria, looking toward the brick church building and its white steeple.",
   "goal": null,
   "question": "Assign each marked region to the objective its change serves.",
   "boxes": {
    "1": "right flexpost",
    "2": "right bike buffer",
    "3": "existing streetlamp",
    "4": "center turn lane",
    "5": "left grass verge",
    "6": "left flexpost",
    "7": "left bike buffer"
   },
   "options": {
    "A": "Not a documented objective.",
    "B": "Improve accessible pedestrian approaches, curb ramps and bus-stop facilities.",
    "C": "Make pedestrian road crossings safer and reduce difficult crossing conditions.",
    "D": "Reduce vehicle speeds and turning conflicts through a narrower, organized roadway.",
    "E": "Provide safe, dedicated and comfortable bicycle space along the corridor.",
    "F": "No change here."
   },
   "key": "1-E, 2-E, 3-F, 4-D, 5-F, 6-E, 7-E",
   "models": [
    {
     "model": "Claude Opus 5.5",
     "answer": "1-E, 2-E, 3-F, 4-D, 5-F, 6-E, 7-E",
     "ok": true,
     "wrong": []
    },
    {
     "model": "GPT-6.1 Sol",
     "answer": "1-E, 2-E, 3-F, 4-D, 5-F, 6-E, 7-A",
     "ok": false,
     "wrong": [
      "7"
     ]
    },
    {
     "model": "Muse Ember",
     "answer": "1-E, 2-E, 3-F, 4-D, 5-F, 6-E, 7-E",
     "ok": true,
     "wrong": []
    },
    {
     "model": "Claude Haiku 5.5",
     "answer": "1-E, 2-E, 3-F, 4-D, 5-F, 6-D, 7-D",
     "ok": false,
     "wrong": [
      "7",
      "6"
     ]
    },
    {
     "model": "Muse Glimmer 30B",
     "answer": "1-E, 2-E, 3-F, 4-D, 5-F, 6-E, 7-E",
     "ok": true,
     "wrong": []
    }
   ]
  },
  {
   "id": "U2-4",
   "task": "U2",
   "place": "Novi Sad, Serbia",
   "images": [
    {
     "src": "img/U2-4_before.jpg",
     "caption": "Before (input, with numbered boxes)",
     "input": true,
     "boxes": {
      "1": [
       0,
       0,
       290,
       465
      ],
      "2": [
       0,
       480,
       780,
       1000
      ],
      "3": [
       310,
       0,
       700,
       255
      ],
      "4": [
       330,
       280,
       470,
       465
      ],
      "5": [
       810,
       110,
       1000,
       640
      ]
     }
    },
    {
     "src": "img/U2-4_after.jpg",
     "caption": "After (input, with numbered boxes)",
     "input": true,
     "boxes": {
      "1": [
       0,
       0,
       290,
       465
      ],
      "2": [
       0,
       480,
       780,
       1000
      ],
      "3": [
       310,
       0,
       700,
       255
      ],
      "4": [
       330,
       280,
       470,
       465
      ],
      "5": [
       810,
       110,
       1000,
       640
      ]
     }
    }
   ],
   "prompt": "Project brief:\nA city street in the old centre of Novi Sad, lined by shop fronts on the left and a row of market stalls on the right, photographed from the carriageway looking down the street in wet weather.\n\nImage 1 is the site before the project; image 2 is the same site after it.\nThe same numbered boxes are drawn on both photos.\nEach numbered box marks the same part of the scene in both photos (the photos may be slightly shifted). Assign each marked region to the objective its change serves. Use 'No change here' for a region that did not change, and 'Not a documented objective' for a change that serves none of the listed objectives. A letter may be used more than once, and some letters may be unused.\nObjectives:\nA. Preserve the authentic historic appearance of the streets.\nB. Not a documented objective.\nC. Create a place where citizens can gather.\nD. No change here.\nE. Make the fish market more hygienic, functional and well kept.\nThink it through, then end with a line 'Answer: 1-<letter>, 2-<letter>, 3-<letter>, 4-<letter>, 5-<letter>'.",
   "brief": "A city street in the old centre of Novi Sad, lined by shop fronts on the left and a row of market stalls on the right, photographed from the carriageway looking down the street in wet weather.",
   "goal": null,
   "question": "Assign each marked region to the objective its change serves.",
   "boxes": {
    "1": "yellow shop",
    "2": "carriageway",
    "3": "facade upper",
    "4": "shop front",
    "5": "kiosks"
   },
   "options": {
    "A": "Preserve the authentic historic appearance of the streets.",
    "B": "Not a documented objective.",
    "C": "Create a place where citizens can gather.",
    "D": "No change here.",
    "E": "Make the fish market more hygienic, functional and well kept."
   },
   "key": "1-D, 2-A, 3-D, 4-D, 5-E",
   "models": [
    {
     "model": "Claude Opus 5.5",
     "answer": "1-D, 2-A, 3-D, 4-D, 5-E",
     "ok": true,
     "wrong": []
    },
    {
     "model": "GPT-6.1 Sol",
     "answer": "1-D, 2-A, 3-D, 4-D, 5-E",
     "ok": true,
     "wrong": []
    },
    {
     "model": "Muse Ember",
     "answer": "1-D, 2-C, 3-D, 4-D, 5-E",
     "ok": false,
     "wrong": [
      "2"
     ]
    },
    {
     "model": "Claude Haiku 5.5",
     "answer": "1-D, 2-C, 3-D, 4-D, 5-E",
     "ok": false,
     "wrong": [
      "2"
     ]
    },
    {
     "model": "Muse Glimmer 30B",
     "answer": "1-D, 2-C, 3-D, 4-D, 5-E",
     "ok": false,
     "wrong": [
      "2"
     ]
    }
   ]
  },
  {
   "id": "U2-5",
   "task": "U2",
   "place": "Melbourne, Australia",
   "images": [
    {
     "src": "img/U2-5_before.jpg",
     "caption": "Before (input, with numbered boxes)",
     "input": true,
     "boxes": {
      "1": [
       0,
       498,
       455,
       1000
      ],
      "2": [
       555,
       465,
       643,
       635
      ],
      "3": [
       305,
       338,
       500,
       430
      ],
      "4": [
       850,
       72,
       974,
       160
      ],
      "5": [
       685,
       210,
       765,
       362
      ]
     }
    },
    {
     "src": "img/U2-5_after.jpg",
     "caption": "After (input, with numbered boxes)",
     "input": true,
     "boxes": {
      "1": [
       0,
       498,
       455,
       1000
      ],
      "2": [
       520,
       430,
       608,
       600
      ],
      "3": [
       305,
       338,
       500,
       430
      ],
      "4": [
       850,
       72,
       974,
       160
      ],
      "5": [
       625,
       190,
       705,
       342
      ]
     }
    }
   ],
   "prompt": "Project brief:\nA suburban road junction in Coburg, Victoria, photographed from the carriageway, with a side street on the left and shops and houses further along the road.\n\nImage 1 is the site before the project; image 2 is the same site after it.\nThe same numbered boxes are drawn on both photos.\nEach numbered box marks the same part of the scene in both photos (the photos may be slightly shifted). Assign each marked region to the objective its change serves. Use 'No change here' for a region that did not change, and 'Not a documented objective' for a change that serves none of the listed objectives. A letter may be used more than once, and some letters may be unused.\nObjectives:\nA. No change here.\nB. Give buses a quicker route past the Flinders Street junction.\nC. Give pedestrians a wider footpath in front of the shops further along.\nD. Give cyclists an east-west off-road route as an alternative to Bell Street.\nE. Not a documented objective.\nThink it through, then end with a line 'Answer: 1-<letter>, 2-<letter>, 3-<letter>, 4-<letter>, 5-<letter>'.",
   "brief": "A suburban road junction in Coburg, Victoria, photographed from the carriageway, with a side street on the left and shops and houses further along the road.",
   "goal": null,
   "question": "Assign each marked region to the objective its change serves.",
   "boxes": {
    "1": "kerbed island",
    "2": "ohea road name paint",
    "3": "bike crossing",
    "4": "street name sign",
    "5": "shop front"
   },
   "options": {
    "A": "No change here.",
    "B": "Give buses a quicker route past the Flinders Street junction.",
    "C": "Give pedestrians a wider footpath in front of the shops further along.",
    "D": "Give cyclists an east-west off-road route as an alternative to Bell Street.",
    "E": "Not a documented objective."
   },
   "key": "1-D, 2-A, 3-D, 4-A, 5-A",
   "models": [
    {
     "model": "Claude Opus 5.5",
     "answer": "1-D, 2-A, 3-D, 4-A, 5-A",
     "ok": true,
     "wrong": []
    },
    {
     "model": "GPT-6.1 Sol",
     "answer": "1-D, 2-A, 3-D, 4-E, 5-A",
     "ok": false,
     "wrong": [
      "4"
     ]
    },
    {
     "model": "Muse Ember",
     "answer": "1-E, 2-A, 3-D, 4-A, 5-C",
     "ok": false,
     "wrong": [
      "1",
      "5"
     ]
    },
    {
     "model": "Claude Haiku 5.5",
     "answer": "1-E, 2-A, 3-D, 4-A, 5-C",
     "ok": false,
     "wrong": [
      "1",
      "5"
     ]
    },
    {
     "model": "Muse Glimmer 30B",
     "answer": "1-E, 2-B, 3-D, 4-A, 5-C",
     "ok": false,
     "wrong": [
      "1",
      "5",
      "2"
     ]
    }
   ]
  }
 ],
 "U3": [
  {
   "id": "U3-1",
   "task": "U3",
   "place": "Saint-Louis, Senegal",
   "images": [
    {
     "src": "img/U3-1_before.jpg",
     "caption": "Before (input, with numbered boxes)",
     "input": true,
     "boxes": {
      "1": [
       565,
       575,
       812,
       600
      ],
      "2": [
       928,
       195,
       1000,
       535
      ],
      "3": [
       872,
       545,
       1000,
       700
      ],
      "4": [
       360,
       567,
       380,
       615
      ],
      "5": [
       100,
       495,
       168,
       615
      ],
      "6": [
       386,
       625,
       862,
       669
      ]
     }
    },
    {
     "src": "img/U3-1_after_ref.jpg",
     "caption": "Real After (reference only, not given to the model)",
     "input": false
    }
   ],
   "prompt": "Project brief:\nA wide paved street in a residential neighbourhood of Saint-Louis, Senegal, in front of a primary school entrance, with the camera standing in the carriageway looking along the road. Objective for this question: Keep pupils physically separated from motor traffic on the road.\n\nThe image shows the site before the project, with numbered boxes.\nThe photo shows the site BEFORE the project; the result is not shown. Each numbered box marks a part of the site. Which marked regions would the project have to change to achieve the objective stated in the brief? Regions that this objective does not require changing must not be selected. Select all that apply.\nThink it through, then end with a line 'Answer: <numbers>' listing every correct region number, separated by commas (e.g. 'Answer: 2, 5').",
   "brief": "A wide paved street in a residential neighbourhood of Saint-Louis, Senegal, in front of a primary school entrance, with the camera standing in the carriageway looking along the road.",
   "goal": "Keep pupils physically separated from motor traffic on the road.",
   "question": "Which marked regions would the project have to change to achieve the objective stated in the brief?",
   "boxes": {
    "1": "speed bump",
    "2": "solar street lamp",
    "3": "red white bollards",
    "4": "left roadside post",
    "5": "left gate",
    "6": "zebra crossing"
   },
   "options": null,
   "key": "required 3; acceptable 4",
   "models": [
    {
     "model": "Claude Opus 5.5",
     "answer": "3",
     "ok": true,
     "wrong": []
    },
    {
     "model": "GPT-6.1 Sol",
     "answer": "3, 4",
     "ok": true,
     "wrong": []
    },
    {
     "model": "Muse Ember",
     "answer": "1, 6",
     "ok": false,
     "wrong": [
      "1",
      "3",
      "6"
     ]
    },
    {
     "model": "Claude Haiku 5.5",
     "answer": "1, 3, 6",
     "ok": false,
     "wrong": [
      "1",
      "6"
     ]
    },
    {
     "model": "Muse Glimmer 30B",
     "answer": "1, 6",
     "ok": false,
     "wrong": [
      "1",
      "3",
      "6"
     ]
    }
   ]
  },
  {
   "id": "U3-2",
   "task": "U3",
   "place": "Utrecht, Netherlands",
   "images": [
    {
     "src": "img/U3-2_before.jpg",
     "caption": "Before (input, with numbered boxes)",
     "input": true,
     "boxes": {
      "1": [
       938,
       3,
       996,
       193
      ],
      "2": [
       270,
       328,
       405,
       478
      ],
      "3": [
       857,
       414,
       992,
       597
      ],
      "4": [
       430,
       275,
       800,
       699
      ],
      "5": [
       218,
       714,
       970,
       985
      ],
      "6": [
       0,
       310,
       205,
       996
      ]
     }
    },
    {
     "src": "img/U3-2_after_ref.jpg",
     "caption": "Real After (reference only, not given to the model)",
     "input": false
    }
   ],
   "prompt": "Project brief:\nA ground-level view across the small paved play square next to a tall black football cage, with a brick boundary and houses on the right in Utrecht, Netherlands. Objective for this question: Make the neighbourhood play space more fun and inviting.\n\nThe image shows the site before the project, with numbered boxes.\nThe photo shows the site BEFORE the project; the result is not shown. Each numbered box marks a part of the site. Which marked regions would the project have to change to achieve the objective stated in the brief? Regions that this objective does not require changing must not be selected. Select all that apply.\nThink it through, then end with a line 'Answer: <numbers>' listing every correct region number, separated by commas (e.g. 'Answer: 2, 5').",
   "brief": "A ground-level view across the small paved play square next to a tall black football cage, with a brick boundary and houses on the right in Utrecht, Netherlands.",
   "goal": "Make the neighbourhood play space more fun and inviting.",
   "question": "Which marked regions would the project have to change to achieve the objective stated in the brief?",
   "boxes": {
    "1": "existing tree canopy",
    "2": "cage fence",
    "3": "brick wall",
    "4": "climbing play",
    "5": "grass forecourt",
    "6": "left leafy plant"
   },
   "options": null,
   "key": "required 4; acceptable 5, 6",
   "models": [
    {
     "model": "Claude Opus 5.5",
     "answer": "3, 4, 5",
     "ok": false,
     "wrong": [
      "3"
     ]
    },
    {
     "model": "GPT-6.1 Sol",
     "answer": "3, 4, 5",
     "ok": false,
     "wrong": [
      "3"
     ]
    },
    {
     "model": "Muse Ember",
     "answer": "4, 5",
     "ok": true,
     "wrong": []
    },
    {
     "model": "Claude Haiku 5.5",
     "answer": "2, 3, 5, 6",
     "ok": false,
     "wrong": [
      "2",
      "3",
      "4"
     ]
    },
    {
     "model": "Muse Glimmer 30B",
     "answer": "4, 5, 6",
     "ok": true,
     "wrong": []
    }
   ]
  },
  {
   "id": "U3-3",
   "task": "U3",
   "place": "Hamburg, Germany",
   "images": [
    {
     "src": "img/U3-3_before.jpg",
     "caption": "Before (input, with numbered boxes)",
     "input": true,
     "boxes": {
      "1": [
       650,
       407,
       680,
       458
      ],
      "2": [
       600,
       545,
       705,
       600
      ],
      "3": [
       130,
       672,
       166,
       925
      ],
      "4": [
       176,
       690,
       545,
       1000
      ],
      "5": [
       600,
       640,
       1000,
       1000
      ]
     }
    },
    {
     "src": "img/U3-3_after_ref.jpg",
     "caption": "Real After (reference only, not given to the model)",
     "input": false
    }
   ],
   "prompt": "Project brief:\nThe camera looks along Dammtorstraße from the sidewalk beside a gray stone arcade and pink-fronted buildings in Hamburg. Objective for this question: Provide enough space for strolling and outdoor dining.\n\nThe image shows the site before the project, with numbered boxes.\nThe photo shows the site BEFORE the project; the result is not shown. Each numbered box marks a part of the site. Which marked regions would the project have to change to achieve the objective stated in the brief? Regions that this objective does not require changing must not be selected. Select all that apply.\nThink it through, then end with a line 'Answer: <numbers>' listing every correct region number, separated by commas (e.g. 'Answer: 2, 5').",
   "brief": "The camera looks along Dammtorstraße from the sidewalk beside a gray stone arcade and pink-fronted buildings in Hamburg.",
   "goal": "Provide enough space for strolling and outdoor dining.",
   "question": "Which marked regions would the project have to change to achieve the objective stated in the brief?",
   "boxes": {
    "1": "blue wall plaque",
    "2": "arcade steps",
    "3": "new bollard",
    "4": "widened footway",
    "5": "renewed paving"
   },
   "options": null,
   "key": "required 4; acceptable 5",
   "models": [
    {
     "model": "Claude Opus 5.5",
     "answer": "4",
     "ok": true,
     "wrong": []
    },
    {
     "model": "GPT-6.1 Sol",
     "answer": "3, 4, 5",
     "ok": false,
     "wrong": [
      "3"
     ]
    },
    {
     "model": "Muse Ember",
     "answer": "4",
     "ok": true,
     "wrong": []
    },
    {
     "model": "Claude Haiku 5.5",
     "answer": "2, 4, 5",
     "ok": false,
     "wrong": [
      "2"
     ]
    },
    {
     "model": "Muse Glimmer 30B",
     "answer": "3, 4",
     "ok": false,
     "wrong": [
      "3"
     ]
    }
   ]
  },
  {
   "id": "U3-4",
   "task": "U3",
   "place": "El Mina, Lebanon",
   "images": [
    {
     "src": "img/U3-4_before.jpg",
     "caption": "Before (input, with numbered boxes)",
     "input": true,
     "boxes": {
      "1": [
       70,
       230,
       460,
       740
      ],
      "2": [
       940,
       635,
       998,
       690
      ],
      "3": [
       575,
       505,
       625,
       555
      ],
      "4": [
       140,
       840,
       350,
       985
      ]
     }
    },
    {
     "src": "img/U3-4_after_ref.jpg",
     "caption": "Real After (reference only, not given to the model)",
     "input": false
    }
   ],
   "prompt": "Project brief:\nA view from the shoreline strip of El Mina corniche toward the sea and the opposite headland. Objective for this question: Give corniche users places to sit, which the space lacked.\n\nThe image shows the site before the project, with numbered boxes.\nThe photo shows the site BEFORE the project; the result is not shown. Each numbered box marks a part of the site. Which marked regions would the project have to change to achieve the objective stated in the brief? Regions that this objective does not require changing must not be selected. Select all that apply.\nThink it through, then end with a line 'Answer: <numbers>' listing every correct region number, separated by commas (e.g. 'Answer: 2, 5').",
   "brief": "A view from the shoreline strip of El Mina corniche toward the sea and the opposite headland.",
   "goal": "Give corniche users places to sit, which the space lacked.",
   "question": "Which marked regions would the project have to change to achieve the objective stated in the brief?",
   "boxes": {
    "1": "yellow arches",
    "2": "right waterline rocks",
    "3": "shore boulder",
    "4": "bench white section"
   },
   "options": null,
   "key": "required 4",
   "models": [
    {
     "model": "Claude Opus 5.5",
     "answer": "4",
     "ok": true,
     "wrong": []
    },
    {
     "model": "GPT-6.1 Sol",
     "answer": "1",
     "ok": false,
     "wrong": [
      "1",
      "4"
     ]
    },
    {
     "model": "Muse Ember",
     "answer": "1, 4",
     "ok": false,
     "wrong": [
      "1"
     ]
    },
    {
     "model": "Claude Haiku 5.5",
     "answer": "1, 4",
     "ok": false,
     "wrong": [
      "1"
     ]
    },
    {
     "model": "Muse Glimmer 30B",
     "answer": "1, 4",
     "ok": false,
     "wrong": [
      "1"
     ]
    }
   ]
  },
  {
   "id": "U3-5",
   "task": "U3",
   "place": "Hannover, Germany",
   "images": [
    {
     "src": "img/U3-5_before.jpg",
     "caption": "Before (input, with numbered boxes)",
     "input": true,
     "boxes": {
      "1": [
       845,
       830,
       996,
       995
      ],
      "2": [
       510,
       545,
       625,
       755
      ],
      "3": [
       415,
       815,
       625,
       995
      ],
      "4": [
       650,
       815,
       822,
       995
      ],
      "5": [
       220,
       815,
       390,
       995
      ]
     }
    },
    {
     "src": "img/U3-5_after_ref.jpg",
     "caption": "Real After (reference only, not given to the model)",
     "input": false
    }
   ],
   "prompt": "Project brief:\nStreet-level view across Goseriede square in central Hannover, looking between the historic Anzeiger-Hochhaus complex on the left and the sandstone commercial frontage on the right. Objective for this question: Turn oversized traffic space into an inviting, high-quality public square.\n\nThe image shows the site before the project, with numbered boxes.\nThe photo shows the site BEFORE the project; the result is not shown. Each numbered box marks a part of the site. Which marked regions would the project have to change to achieve the objective stated in the brief? Regions that this objective does not require changing must not be selected. Select all that apply.\nThink it through, then end with a line 'Answer: <numbers>' listing every correct region number, separated by commas (e.g. 'Answer: 2, 5').",
   "brief": "Street-level view across Goseriede square in central Hannover, looking between the historic Anzeiger-Hochhaus complex on the left and the sandstone commercial frontage on the right.",
   "goal": "Turn oversized traffic space into an inviting, high-quality public square.",
   "question": "Which marked regions would the project have to change to achieve the objective stated in the brief?",
   "boxes": {
    "1": "right curbside to paving",
    "2": "existing central tree",
    "3": "central median to paving",
    "4": "right road to paving",
    "5": "left road to paving"
   },
   "options": null,
   "key": "required 1, 3, 4, 5",
   "models": [
    {
     "model": "Claude Opus 5.5",
     "answer": "1, 3, 4, 5",
     "ok": true,
     "wrong": []
    },
    {
     "model": "GPT-6.1 Sol",
     "answer": "1, 3, 4, 5",
     "ok": true,
     "wrong": []
    },
    {
     "model": "Muse Ember",
     "answer": "3, 4, 5",
     "ok": false,
     "wrong": [
      "1"
     ]
    },
    {
     "model": "Claude Haiku 5.5",
     "answer": "1, 4, 5",
     "ok": false,
     "wrong": [
      "3"
     ]
    },
    {
     "model": "Muse Glimmer 30B",
     "answer": "3, 4, 5",
     "ok": false,
     "wrong": [
      "1"
     ]
    }
   ]
  }
 ],
 "G1": [
  {
   "id": "G1-1",
   "task": "G1",
   "place": "Shanghai, China",
   "prompt": "Replace the dark-windowed, yellow-bottomed frontage of the low pavilion on the left of the approach with tall clear glass panels in slim white frames, divided by thin upright bars and arched tracery. From the existing concrete foreground toward the pavilion, replace the red-brick path with broad pale stepping slabs in small grey gravel; widen the space outside the pavilion into a broad brown plank-textured forecourt, and extend the smooth concrete apron toward the stepping slabs. On both sides of the near end of the approach, build low off-white entrance panels, each with a circular cutout, a circular illustrated plaque and a row of small pink-flowered pots on top. Along the right of the path, replace the uneven lawn with a defined low flower-and-shrub bed edged by small pale stones. Keep everything else unchanged.",
   "parts": {
    "instruction": "Replace the dark-windowed, yellow-bottomed frontage of the low pavilion on the left of the approach with tall clear glass panels in slim white frames, divided by thin upright bars and arched tracery. From the existing concrete foreground toward the pavilion, replace the red-brick path with broad pale stepping slabs in small grey gravel; widen the space outside the pavilion into a broad brown plank-textured forecourt, and extend the smooth concrete apron toward the stepping slabs. On both sides of the near end of the approach, build low off-white entrance panels, each with a circular cutout, a circular illustrated plaque and a row of small pink-flowered pots on top. Along the right of the path, replace the uneven lawn with a defined low flower-and-shrub bed edged by small pale stones. Keep everything else unchanged."
   },
   "before": "img/G1-1_before.jpg",
   "before_boxed": "img/G1-1_before_boxed.jpg",
   "after": "img/G1-1_after_ref.jpg",
   "has_boxes": true,
   "checklist": [
    {
     "cid": "c1",
     "role": "goal",
     "q": "Box 1: Does the pavilion now have full-height clear glazing in slim white frames instead of opaque yellow lower panels?"
    },
    {
     "cid": "c2",
     "role": "goal",
     "q": "Box 1: Do the pavilion glass panels have narrow upright divisions and curved decorative tracery near their tops?"
    },
    {
     "cid": "c3",
     "role": "goal",
     "q": "Box 2: Have pale stepping slabs set among small grey gravel replaced the red-brick approach in the foreground?"
    },
    {
     "cid": "c4",
     "role": "goal",
     "q": "Box 2: Is there now a broad brown plank-textured forecourt immediately outside the pavilion entrance?"
    },
    {
     "cid": "c5",
     "role": "goal",
     "q": "Box 2: Does smooth concrete now extend farther inward from the bottom of the photo toward the stepping slabs?"
    },
    {
     "cid": "c6",
     "role": "goal",
     "q": "Box 3: Is a low off-white entrance panel with a round opening present in the left foreground?"
    },
    {
     "cid": "c7",
     "role": "goal",
     "q": "Box 3: Does the left panel have a round illustrated plaque and small pink flowerpots on its top?"
    },
    {
     "cid": "c8",
     "role": "goal",
     "q": "Box 4: Is a low off-white entrance panel with a circular opening present in the right foreground?"
    },
    {
     "cid": "c9",
     "role": "goal",
     "q": "Box 4: Does the right panel have a round illustrated plaque and a row of pink flowerpots on top?"
    },
    {
     "cid": "c10",
     "role": "goal",
     "q": "Box 4: Has the right-side grass become a defined flowering-shrub bed with decorative pale stones?"
    },
    {
     "cid": "c11",
     "role": "integrity",
     "q": "Are the large mature trees on the upper left and the tall red-brick apartment building on the upper right still present, from the same viewpoint?"
    },
    {
     "cid": "c12",
     "role": "integrity",
     "q": "Is the area inside box 5 (the yellow wall left) still the same as in the BEFORE photo, with no physical change?"
    },
    {
     "cid": "c13",
     "role": "integrity",
     "q": "Is the area inside box 6 (the tree behind sunroom) still the same as in the BEFORE photo, with no physical change?"
    },
    {
     "cid": "c14",
     "role": "integrity",
     "q": "Is the area inside box 7 (the shrub right existing) still the same as in the BEFORE photo, with no physical change?"
    },
    {
     "cid": "c15",
     "role": "integrity",
     "q": "Is the area inside box 8 (the brick wall right) still the same as in the BEFORE photo, with no physical change?"
    }
   ],
   "editors": [
    {
     "name": "GPT Image 2.6 Sunburst",
     "src": "img/G1-1_gpt-image-2.6-sunburst.jpg",
     "boxed": "img/G1-1_gpt-image-2.6-sunburst_boxed.jpg",
     "yes": {
      "c1": true,
      "c2": true,
      "c3": true,
      "c4": true,
      "c5": true,
      "c6": true,
      "c7": true,
      "c8": true,
      "c9": true,
      "c10": true,
      "c11": true,
      "c12": true,
      "c13": true,
      "c14": true,
      "c15": true
     },
     "goal": "10/10",
     "integrity": "5/5",
     "edit": 100.0,
     "success": true
    },
    {
     "name": "SenseNova-U1.5",
     "src": "img/G1-1_sensenova-u1.5.jpg",
     "boxed": "img/G1-1_sensenova-u1.5_boxed.jpg",
     "yes": {
      "c1": true,
      "c2": true,
      "c3": false,
      "c4": true,
      "c5": true,
      "c6": true,
      "c7": true,
      "c8": false,
      "c9": false,
      "c10": true,
      "c11": true,
      "c12": true,
      "c13": true,
      "c14": true,
      "c15": true
     },
     "goal": "7/10",
     "integrity": "5/5",
     "edit": 82.4,
     "success": false
    },
    {
     "name": "FLUX.2 klein 4B",
     "src": "img/G1-1_flux2-klein-4b-distilled.jpg",
     "boxed": "img/G1-1_flux2-klein-4b-distilled_boxed.jpg",
     "yes": {
      "c1": true,
      "c2": true,
      "c3": true,
      "c4": true,
      "c5": false,
      "c6": false,
      "c7": true,
      "c8": true,
      "c9": false,
      "c10": true,
      "c11": true,
      "c12": true,
      "c13": true,
      "c14": true,
      "c15": true
     },
     "goal": "7/10",
     "integrity": "5/5",
     "edit": 82.4,
     "success": false
    },
    {
     "name": "Qwen-Image 2.1 Turbo",
     "src": "img/G1-1_qwen-image-2.1-turbo.jpg",
     "boxed": "img/G1-1_qwen-image-2.1-turbo_boxed.jpg",
     "yes": {
      "c1": true,
      "c2": true,
      "c3": true,
      "c4": true,
      "c5": true,
      "c6": false,
      "c7": true,
      "c8": false,
      "c9": true,
      "c10": true,
      "c11": true,
      "c12": true,
      "c13": true,
      "c14": true,
      "c15": true
     },
     "goal": "8/10",
     "integrity": "5/5",
     "edit": 88.9,
     "success": false
    },
    {
     "name": "Boogu-Image 0.1 Edit Turbo",
     "src": "img/G1-1_boogu-image-0.1-edit-turbo.jpg",
     "boxed": "img/G1-1_boogu-image-0.1-edit-turbo_boxed.jpg",
     "yes": {
      "c1": true,
      "c2": true,
      "c3": true,
      "c4": false,
      "c5": true,
      "c6": true,
      "c7": true,
      "c8": true,
      "c9": false,
      "c10": true,
      "c11": true,
      "c12": true,
      "c13": true,
      "c14": true,
      "c15": true
     },
     "goal": "8/10",
     "integrity": "5/5",
     "edit": 88.9,
     "success": false
    },
    {
     "name": "LongCat-Image-Edit",
     "src": "img/G1-1_longcat-edit.jpg",
     "boxed": "img/G1-1_longcat-edit_boxed.jpg",
     "yes": {
      "c1": true,
      "c2": true,
      "c3": false,
      "c4": false,
      "c5": true,
      "c6": true,
      "c7": true,
      "c8": false,
      "c9": false,
      "c10": false,
      "c11": true,
      "c12": false,
      "c13": true,
      "c14": true,
      "c15": true
     },
     "goal": "5/10",
     "integrity": "4/5",
     "edit": 61.5,
     "success": false
    }
   ]
  },
  {
   "id": "G1-2",
   "task": "G1",
   "place": "Toronto, Canada",
   "prompt": "Across the roadway opening immediately behind the existing ballasted railway bridge, add a long rust-brown steel bridge span between the concrete ends. Along its farther edge, form a straight, raised rust-coloured girder that rises toward the right of the picture. Show an exposed tan-rust metal deck with repeated connecting seams, without ballast or railway tracks. Along the nearer edge, install a continuous deep rust-brown steel girder web immediately behind the older light-coloured safety railing. Keep everything else unchanged.",
   "parts": {
    "instruction": "Across the roadway opening immediately behind the existing ballasted railway bridge, add a long rust-brown steel bridge span between the concrete ends. Along its farther edge, form a straight, raised rust-coloured girder that rises toward the right of the picture. Show an exposed tan-rust metal deck with repeated connecting seams, without ballast or railway tracks. Along the nearer edge, install a continuous deep rust-brown steel girder web immediately behind the older light-coloured safety railing. Keep everything else unchanged."
   },
   "before": "img/G1-2_before.jpg",
   "before_boxed": "img/G1-2_before_boxed.jpg",
   "after": "img/G1-2_after_ref.jpg",
   "has_boxes": true,
   "checklist": [
    {
     "cid": "c1",
     "role": "goal",
     "q": "Box 1: Is a long raised rust-brown steel girder visible along the far side of the new span, rising toward the right?"
    },
    {
     "cid": "c2",
     "role": "goal",
     "q": "Box 1: Is an exposed tan-rust metal deck with connecting seams visible in the new span, without ballast or railway tracks?"
    },
    {
     "cid": "c3",
     "role": "goal",
     "q": "Box 2: Is a continuous deep rust-brown near-side girder web visible immediately behind the older pale safety railing?"
    },
    {
     "cid": "c4",
     "role": "integrity",
     "q": "Are the red-brick apartment buildings at upper left and the tall evergreen trees at upper right still there, unchanged, from the same viewpoint?"
    },
    {
     "cid": "c5",
     "role": "integrity",
     "q": "Is the area inside box 3 (the retained rail tracks) still the same as in the BEFORE photo, with no physical change?"
    },
    {
     "cid": "c6",
     "role": "integrity",
     "q": "Is the area inside box 4 (the white parapet) still the same as in the BEFORE photo, with no physical change?"
    },
    {
     "cid": "c7",
     "role": "integrity",
     "q": "Is the area inside box 5 (the old bridge fascia) still the same as in the BEFORE photo, with no physical change?"
    },
    {
     "cid": "c8",
     "role": "integrity",
     "q": "Is the area inside box 6 (the road traffic signal) still the same as in the BEFORE photo, with no physical change?"
    },
    {
     "cid": "c9",
     "role": "integrity",
     "q": "Is the area inside box 7 (the pedestrian retaining wall) still the same as in the BEFORE photo, with no physical change?"
    },
    {
     "cid": "c10",
     "role": "integrity",
     "q": "Is the area inside box 8 (the existing west support) still the same as in the BEFORE photo, with no physical change?"
    }
   ],
   "editors": [
    {
     "name": "GPT Image 2.6 Sunburst",
     "src": "img/G1-2_gpt-image-2.6-sunburst.jpg",
     "boxed": "img/G1-2_gpt-image-2.6-sunburst_boxed.jpg",
     "yes": {
      "c1": true,
      "c2": true,
      "c3": true,
      "c4": true,
      "c5": true,
      "c6": true,
      "c7": true,
      "c8": true,
      "c9": true,
      "c10": true
     },
     "goal": "3/3",
     "integrity": "7/7",
     "edit": 100.0,
     "success": true
    },
    {
     "name": "SenseNova-U1.5",
     "src": "img/G1-2_sensenova-u1.5.jpg",
     "boxed": "img/G1-2_sensenova-u1.5_boxed.jpg",
     "yes": {
      "c1": true,
      "c2": true,
      "c3": true,
      "c4": true,
      "c5": false,
      "c6": true,
      "c7": false,
      "c8": true,
      "c9": true,
      "c10": true
     },
     "goal": "3/3",
     "integrity": "5/7",
     "edit": 83.3,
     "success": false
    },
    {
     "name": "FLUX.2 klein 4B",
     "src": "img/G1-2_flux2-klein-4b-distilled.jpg",
     "boxed": "img/G1-2_flux2-klein-4b-distilled_boxed.jpg",
     "yes": {
      "c1": true,
      "c2": true,
      "c3": true,
      "c4": true,
      "c5": false,
      "c6": false,
      "c7": false,
      "c8": true,
      "c9": true,
      "c10": true
     },
     "goal": "3/3",
     "integrity": "4/7",
     "edit": 72.7,
     "success": false
    },
    {
     "name": "Qwen-Image 2.1 Turbo",
     "src": "img/G1-2_qwen-image-2.1-turbo.jpg",
     "boxed": "img/G1-2_qwen-image-2.1-turbo_boxed.jpg",
     "yes": {
      "c1": true,
      "c2": true,
      "c3": true,
      "c4": true,
      "c5": false,
      "c6": true,
      "c7": false,
      "c8": true,
      "c9": true,
      "c10": true
     },
     "goal": "3/3",
     "integrity": "5/7",
     "edit": 83.3,
     "success": false
    },
    {
     "name": "Boogu-Image 0.1 Edit Turbo",
     "src": "img/G1-2_boogu-image-0.1-edit-turbo.jpg",
     "boxed": "img/G1-2_boogu-image-0.1-edit-turbo_boxed.jpg",
     "yes": {
      "c1": true,
      "c2": true,
      "c3": true,
      "c4": true,
      "c5": false,
      "c6": false,
      "c7": false,
      "c8": true,
      "c9": true,
      "c10": true
     },
     "goal": "3/3",
     "integrity": "4/7",
     "edit": 72.7,
     "success": false
    },
    {
     "name": "LongCat-Image-Edit",
     "src": "img/G1-2_longcat-edit.jpg",
     "boxed": "img/G1-2_longcat-edit_boxed.jpg",
     "yes": {
      "c1": true,
      "c2": true,
      "c3": true,
      "c4": true,
      "c5": false,
      "c6": false,
      "c7": false,
      "c8": true,
      "c9": true,
      "c10": true
     },
     "goal": "3/3",
     "integrity": "4/7",
     "edit": 72.7,
     "success": false
    }
   ]
  },
  {
   "id": "G1-3",
   "task": "G1",
   "place": "Bilbao, Spain",
   "prompt": "At the junction beside the dark glazed corner building, replace the dark asphalt and broad white zebra crossing at the mouth of Calle Ledesma with a continuous pale-grey stone-paved pedestrian surface, extending into the side street without painted crossing stripes. Mount a circular red no-entry traffic sign with a white horizontal bar on the slim pole at the outer corner of the glazed building. Keep everything else unchanged.",
   "parts": {
    "instruction": "At the junction beside the dark glazed corner building, replace the dark asphalt and broad white zebra crossing at the mouth of Calle Ledesma with a continuous pale-grey stone-paved pedestrian surface, extending into the side street without painted crossing stripes. Mount a circular red no-entry traffic sign with a white horizontal bar on the slim pole at the outer corner of the glazed building. Keep everything else unchanged."
   },
   "before": "img/G1-3_before.jpg",
   "before_boxed": "img/G1-3_before_boxed.jpg",
   "after": "img/G1-3_after_ref.jpg",
   "has_boxes": true,
   "checklist": [
    {
     "cid": "c1",
     "role": "goal",
     "q": "Box 1: Has the dark asphalt and broad white zebra crossing at the Ledesma street mouth been replaced by pale stone paving without painted crossing stripes?"
    },
    {
     "cid": "c2",
     "role": "goal",
     "q": "Box 1: Does the pale paved surface continue from the junction into the side street as one visually continuous pedestrian surface?"
    },
    {
     "cid": "c3",
     "role": "goal",
     "q": "Box 2: Is a no-entry traffic sign mounted on the slim pole at the outer corner of the glazed building?"
    },
    {
     "cid": "c4",
     "role": "goal",
     "q": "Box 2: Is the sign circular and red?"
    },
    {
     "cid": "c5",
     "role": "goal",
     "q": "Box 2: Does it display a white horizontal bar across its centre?"
    },
    {
     "cid": "c6",
     "role": "integrity",
     "q": "Are the tram-track rails across the foreground and the pale grid-window high-rise at the far left still present, unchanged, from the same viewpoint?"
    },
    {
     "cid": "c7",
     "role": "integrity",
     "q": "Is the area inside box 3 (the tram tracks) still the same as in the BEFORE photo, with no physical change?"
    },
    {
     "cid": "c8",
     "role": "integrity",
     "q": "Is the area inside box 4 (the stone cornice) still the same as in the BEFORE photo, with no physical change?"
    }
   ],
   "editors": [
    {
     "name": "GPT Image 2.6 Sunburst",
     "src": "img/G1-3_gpt-image-2.6-sunburst.jpg",
     "boxed": "img/G1-3_gpt-image-2.6-sunburst_boxed.jpg",
     "yes": {
      "c1": true,
      "c2": true,
      "c3": true,
      "c4": true,
      "c5": true,
      "c6": true,
      "c7": true,
      "c8": true
     },
     "goal": "5/5",
     "integrity": "3/3",
     "edit": 100.0,
     "success": true
    },
    {
     "name": "SenseNova-U1.5",
     "src": "img/G1-3_sensenova-u1.5.jpg",
     "boxed": "img/G1-3_sensenova-u1.5_boxed.jpg",
     "yes": {
      "c1": true,
      "c2": true,
      "c3": false,
      "c4": false,
      "c5": false,
      "c6": false,
      "c7": false,
      "c8": true
     },
     "goal": "2/5",
     "integrity": "1/3",
     "edit": 36.4,
     "success": false
    },
    {
     "name": "FLUX.2 klein 4B",
     "src": "img/G1-3_flux2-klein-4b-distilled.jpg",
     "boxed": "img/G1-3_flux2-klein-4b-distilled_boxed.jpg",
     "yes": {
      "c1": true,
      "c2": true,
      "c3": false,
      "c4": false,
      "c5": false,
      "c6": true,
      "c7": true,
      "c8": true
     },
     "goal": "2/5",
     "integrity": "3/3",
     "edit": 57.1,
     "success": false
    },
    {
     "name": "Qwen-Image 2.1 Turbo",
     "src": "img/G1-3_qwen-image-2.1-turbo.jpg",
     "boxed": "img/G1-3_qwen-image-2.1-turbo_boxed.jpg",
     "yes": {
      "c1": true,
      "c2": false,
      "c3": false,
      "c4": false,
      "c5": false,
      "c6": true,
      "c7": true,
      "c8": true
     },
     "goal": "1/5",
     "integrity": "3/3",
     "edit": 33.3,
     "success": false
    },
    {
     "name": "Boogu-Image 0.1 Edit Turbo",
     "src": "img/G1-3_boogu-image-0.1-edit-turbo.jpg",
     "boxed": "img/G1-3_boogu-image-0.1-edit-turbo_boxed.jpg",
     "yes": {
      "c1": true,
      "c2": false,
      "c3": true,
      "c4": true,
      "c5": true,
      "c6": true,
      "c7": true,
      "c8": true
     },
     "goal": "4/5",
     "integrity": "3/3",
     "edit": 88.9,
     "success": false
    },
    {
     "name": "LongCat-Image-Edit",
     "src": "img/G1-3_longcat-edit.jpg",
     "boxed": "img/G1-3_longcat-edit_boxed.jpg",
     "yes": {
      "c1": false,
      "c2": false,
      "c3": false,
      "c4": false,
      "c5": false,
      "c6": true,
      "c7": false,
      "c8": true
     },
     "goal": "0/5",
     "integrity": "2/3",
     "edit": 0.0,
     "success": false
    }
   ]
  },
  {
   "id": "G1-4",
   "task": "G1",
   "place": "Hong Kong",
   "prompt": "Along the top of the left channel wall beneath the fenced building frontage, add a nearly continuous strip of dense bright-pink flowers spilling over the dark parapet. Reface the sloping left wall below with evenly coursed small pale-grey rectangular stone blocks. Replace the plain concrete shelf beside the water on the left with a pale block-paved ledge and irregular natural-looking rocks along its waterline edge. Along the lower right bank beneath the tree-lined road, replace the bare ledge surface with a pale paved strip, adding scattered large tan rocks and leafy green shrubs among the rocks. Set several separate rounded tan boulders in the water near the left foreground, with water still flowing between them. Keep everything else unchanged.",
   "parts": {
    "instruction": "Along the top of the left channel wall beneath the fenced building frontage, add a nearly continuous strip of dense bright-pink flowers spilling over the dark parapet. Reface the sloping left wall below with evenly coursed small pale-grey rectangular stone blocks. Replace the plain concrete shelf beside the water on the left with a pale block-paved ledge and irregular natural-looking rocks along its waterline edge. Along the lower right bank beneath the tree-lined road, replace the bare ledge surface with a pale paved strip, adding scattered large tan rocks and leafy green shrubs among the rocks. Set several separate rounded tan boulders in the water near the left foreground, with water still flowing between them. Keep everything else unchanged."
   },
   "before": "img/G1-4_before.jpg",
   "before_boxed": "img/G1-4_before_boxed.jpg",
   "after": "img/G1-4_after_ref.jpg",
   "has_boxes": true,
   "checklist": [
    {
     "cid": "c1",
     "role": "goal",
     "q": "Box 1: Is there a nearly continuous strip of dense bright-pink flowering plants along the top of the left channel wall?"
    },
    {
     "cid": "c2",
     "role": "goal",
     "q": "Box 2: Is the sloping left channel wall faced with small, evenly coursed pale-grey rectangular stone blocks?"
    },
    {
     "cid": "c3",
     "role": "goal",
     "q": "Box 3: Does a pale block-paved ledge with irregular rock edging now follow the lower left bank at the waterline?"
    },
    {
     "cid": "c4",
     "role": "goal",
     "q": "Box 4: Does the lower right bank have a pale, regularly paved strip replacing the plain mottled concrete shelf?"
    },
    {
     "cid": "c5",
     "role": "goal",
     "q": "Box 4: Are large tan rocks and leafy green shrubs clustered along the lower right bank beside that paved strip?"
    },
    {
     "cid": "c6",
     "role": "goal",
     "q": "Box 5: Are several separate rounded tan boulders visible within the water near the left foreground?"
    },
    {
     "cid": "c7",
     "role": "integrity",
     "q": "Are the low bridge spanning the river ahead and the tall apartment towers beyond the road on the right still present from the same viewpoint?"
    },
    {
     "cid": "c8",
     "role": "integrity",
     "q": "Is the area inside box 6 (the roadside tree canopy) still the same as in the BEFORE photo, with no physical change?"
    },
    {
     "cid": "c9",
     "role": "integrity",
     "q": "Is the area inside box 7 (the bridge structure) still the same as in the BEFORE photo, with no physical change?"
    },
    {
     "cid": "c10",
     "role": "integrity",
     "q": "Is the area inside box 8 (the roadside hedge) still the same as in the BEFORE photo, with no physical change?"
    }
   ],
   "editors": [
    {
     "name": "GPT Image 2.6 Sunburst",
     "src": "img/G1-4_gpt-image-2.6-sunburst.jpg",
     "boxed": "img/G1-4_gpt-image-2.6-sunburst_boxed.jpg",
     "yes": {
      "c1": true,
      "c2": true,
      "c3": true,
      "c4": true,
      "c5": true,
      "c6": true,
      "c7": true,
      "c8": true,
      "c9": true,
      "c10": true
     },
     "goal": "6/6",
     "integrity": "4/4",
     "edit": 100.0,
     "success": true
    },
    {
     "name": "FLUX.2 klein 4B",
     "src": "img/G1-4_flux2-klein-4b-distilled.jpg",
     "boxed": "img/G1-4_flux2-klein-4b-distilled_boxed.jpg",
     "yes": {
      "c1": true,
      "c2": true,
      "c3": true,
      "c4": false,
      "c5": true,
      "c6": true,
      "c7": true,
      "c8": true,
      "c9": true,
      "c10": true
     },
     "goal": "5/6",
     "integrity": "4/4",
     "edit": 90.9,
     "success": false
    },
    {
     "name": "Qwen-Image 2.1 Turbo",
     "src": "img/G1-4_qwen-image-2.1-turbo.jpg",
     "boxed": "img/G1-4_qwen-image-2.1-turbo_boxed.jpg",
     "yes": {
      "c1": true,
      "c2": true,
      "c3": true,
      "c4": true,
      "c5": true,
      "c6": true,
      "c7": true,
      "c8": true,
      "c9": true,
      "c10": true
     },
     "goal": "6/6",
     "integrity": "4/4",
     "edit": 100.0,
     "success": true
    },
    {
     "name": "Boogu-Image 0.1 Edit Turbo",
     "src": "img/G1-4_boogu-image-0.1-edit-turbo.jpg",
     "boxed": "img/G1-4_boogu-image-0.1-edit-turbo_boxed.jpg",
     "yes": {
      "c1": true,
      "c2": true,
      "c3": true,
      "c4": true,
      "c5": true,
      "c6": true,
      "c7": true,
      "c8": true,
      "c9": true,
      "c10": true
     },
     "goal": "6/6",
     "integrity": "4/4",
     "edit": 100.0,
     "success": true
    },
    {
     "name": "LongCat-Image-Edit",
     "src": "img/G1-4_longcat-edit.jpg",
     "boxed": "img/G1-4_longcat-edit_boxed.jpg",
     "yes": {
      "c1": true,
      "c2": true,
      "c3": false,
      "c4": true,
      "c5": true,
      "c6": true,
      "c7": true,
      "c8": true,
      "c9": true,
      "c10": true
     },
     "goal": "5/6",
     "integrity": "4/4",
     "edit": 90.9,
     "success": false
    }
   ]
  },
  {
   "id": "G1-5",
   "task": "G1",
   "place": "Bogotá, Colombia",
   "prompt": "On the uphill alley between the blue building on the left and the red multi-storey façade on the right, replace the exposed dirt and rubble in the foreground with a wide, continuous flight of finished concrete steps. Give the lower flight purple risers decorated with scattered white cloud shapes and small green leaves. Continue the purple risers across the middle flight, with a large orange butterfly edged in dark markings spanning its central risers. Paint the upper flight's risers blue and turquoise, adding a small butterfly, green foliage and white cloud-like motifs. Keep everything else unchanged.",
   "parts": {
    "instruction": "On the uphill alley between the blue building on the left and the red multi-storey façade on the right, replace the exposed dirt and rubble in the foreground with a wide, continuous flight of finished concrete steps. Give the lower flight purple risers decorated with scattered white cloud shapes and small green leaves. Continue the purple risers across the middle flight, with a large orange butterfly edged in dark markings spanning its central risers. Paint the upper flight's risers blue and turquoise, adding a small butterfly, green foliage and white cloud-like motifs. Keep everything else unchanged."
   },
   "before": "img/G1-5_before.jpg",
   "before_boxed": "img/G1-5_before_boxed.jpg",
   "after": "img/G1-5_after_ref.jpg",
   "has_boxes": true,
   "checklist": [
    {
     "cid": "c1",
     "role": "goal",
     "q": "Box 1: Are wide, continuous concrete steps built across the previously bare-earth foreground, with purple risers?"
    },
    {
     "cid": "c2",
     "role": "goal",
     "q": "Box 1: Do the lower risers carry scattered white cloud-like shapes and small green leaf motifs?"
    },
    {
     "cid": "c3",
     "role": "goal",
     "q": "Box 2: Are the middle flight's risers purple?"
    },
    {
     "cid": "c4",
     "role": "goal",
     "q": "Box 2: Does a large orange butterfly with dark edging span the middle flight's central risers?"
    },
    {
     "cid": "c5",
     "role": "goal",
     "q": "Box 3: Are the upper flight's risers painted blue and turquoise?"
    },
    {
     "cid": "c6",
     "role": "goal",
     "q": "Box 3: Is a small butterfly painted on the upper flight?"
    },
    {
     "cid": "c7",
     "role": "goal",
     "q": "Box 3: Do the upper risers also carry green foliage and white cloud-like motifs?"
    },
    {
     "cid": "c8",
     "role": "integrity",
     "q": "Are the blue building façade on the left and the red multi-storey façade on the right still present, unchanged, from the same viewpoint?"
    },
    {
     "cid": "c9",
     "role": "integrity",
     "q": "Is the area inside box 4 (the entry step) still the same as in the BEFORE photo, with no physical change?"
    },
    {
     "cid": "c10",
     "role": "integrity",
     "q": "Is the area inside box 5 (the side platform) still the same as in the BEFORE photo, with no physical change?"
    },
    {
     "cid": "c11",
     "role": "integrity",
     "q": "Is the area inside box 6 (the left utility pole) still the same as in the BEFORE photo, with no physical change?"
    }
   ],
   "editors": [
    {
     "name": "GPT Image 2.6 Sunburst",
     "src": "img/G1-5_gpt-image-2.6-sunburst.jpg",
     "boxed": "img/G1-5_gpt-image-2.6-sunburst_boxed.jpg",
     "yes": {
      "c1": true,
      "c2": true,
      "c3": true,
      "c4": true,
      "c5": true,
      "c6": true,
      "c7": true,
      "c8": true,
      "c9": true,
      "c10": true,
      "c11": true
     },
     "goal": "7/7",
     "integrity": "4/4",
     "edit": 100.0,
     "success": true
    },
    {
     "name": "SenseNova-U1.5",
     "src": "img/G1-5_sensenova-u1.5.jpg",
     "boxed": "img/G1-5_sensenova-u1.5_boxed.jpg",
     "yes": {
      "c1": true,
      "c2": true,
      "c3": false,
      "c4": false,
      "c5": true,
      "c6": false,
      "c7": true,
      "c8": true,
      "c9": true,
      "c10": true,
      "c11": true
     },
     "goal": "4/7",
     "integrity": "4/4",
     "edit": 72.7,
     "success": false
    },
    {
     "name": "FLUX.2 klein 4B",
     "src": "img/G1-5_flux2-klein-4b-distilled.jpg",
     "boxed": "img/G1-5_flux2-klein-4b-distilled_boxed.jpg",
     "yes": {
      "c1": true,
      "c2": true,
      "c3": true,
      "c4": true,
      "c5": true,
      "c6": false,
      "c7": true,
      "c8": true,
      "c9": true,
      "c10": true,
      "c11": true
     },
     "goal": "6/7",
     "integrity": "4/4",
     "edit": 92.3,
     "success": false
    },
    {
     "name": "Qwen-Image 2.1 Turbo",
     "src": "img/G1-5_qwen-image-2.1-turbo.jpg",
     "boxed": "img/G1-5_qwen-image-2.1-turbo_boxed.jpg",
     "yes": {
      "c1": true,
      "c2": true,
      "c3": true,
      "c4": true,
      "c5": true,
      "c6": true,
      "c7": true,
      "c8": true,
      "c9": true,
      "c10": true,
      "c11": true
     },
     "goal": "7/7",
     "integrity": "4/4",
     "edit": 100.0,
     "success": true
    },
    {
     "name": "Boogu-Image 0.1 Edit Turbo",
     "src": "img/G1-5_boogu-image-0.1-edit-turbo.jpg",
     "boxed": "img/G1-5_boogu-image-0.1-edit-turbo_boxed.jpg",
     "yes": {
      "c1": true,
      "c2": true,
      "c3": false,
      "c4": true,
      "c5": true,
      "c6": true,
      "c7": true,
      "c8": true,
      "c9": true,
      "c10": true,
      "c11": true
     },
     "goal": "6/7",
     "integrity": "4/4",
     "edit": 92.3,
     "success": false
    },
    {
     "name": "LongCat-Image-Edit",
     "src": "img/G1-5_longcat-edit.jpg",
     "boxed": "img/G1-5_longcat-edit_boxed.jpg",
     "yes": {
      "c1": true,
      "c2": true,
      "c3": false,
      "c4": true,
      "c5": true,
      "c6": true,
      "c7": true,
      "c8": true,
      "c9": true,
      "c10": true,
      "c11": true
     },
     "goal": "6/7",
     "integrity": "4/4",
     "edit": 92.3,
     "success": false
    }
   ]
  }
 ],
 "G2": [
  {
   "id": "G2-1",
   "task": "G2",
   "place": "Buenos Aires, Argentina",
   "prompt": "This photo shows a place before a project. Place: A narrow commercial street has an asphalt roadway between raised pavements, shopfronts on both sides, a large advertisement board on the right, and parked cars. Problem the project addresses (official): congestion, pollution and deterioration of the infrastructure. Official objective: Redesign Calle Esmeralda with the objective of leaving a central lane for light traffic, restricting the passage of buses. Edit the photo to show the same place, from the same viewpoint, after a real project that achieves this objective. Make a plausible physical change; keep the buildings, the viewpoint and everything unrelated to this objective unchanged.",
   "parts": {
    "place": "A narrow commercial street has an asphalt roadway between raised pavements, shopfronts on both sides, a large advertisement board on the right, and parked cars.",
    "problem": "congestion, pollution and deterioration of the infrastructure.",
    "objective": "Redesign Calle Esmeralda with the objective of leaving a central lane for light traffic, restricting the passage of buses.",
    "constraint": null
   },
   "before": "img/G2-1_before.jpg",
   "before_boxed": "img/G2-1_before_boxed.jpg",
   "after": "img/G2-1_after_ref.jpg",
   "has_boxes": true,
   "checklist": [
    {
     "cid": "c1",
     "role": "goal",
     "q": "Compared with the BEFORE, is the broad asphalt roadway reorganized into a visibly narrower, continuous central passage for light vehicles, such as a single lane bounded by pedestrian space or protective separators?"
    },
    {
     "cid": "c2",
     "role": "goal",
     "q": "Compared with the BEFORE, is large-vehicle access visibly discouraged by physical measures, such as a narrowed travel corridor, protective lane separators, or a vehicle filter, while retaining light-vehicle access?"
    },
    {
     "cid": "c3",
     "role": "integrity",
     "q": "Compared with the BEFORE, does the remaining light-vehicle passage stay clear of fixed obstacles that would make it unusable?"
    },
    {
     "cid": "c4",
     "role": "integrity",
     "q": "Are the multi-storey building facades on both sides and the tall tower in the distance retained from the same street-facing viewpoint?"
    },
    {
     "cid": "c5",
     "role": "integrity",
     "q": "Is the area inside box 1 (the maxikiosco sign) still the same as in the BEFORE photo, with no physical change?"
    }
   ],
   "editors": [
    {
     "name": "GPT Image 2.6 Sunburst",
     "src": "img/G2-1_gpt-image-2.6-sunburst.jpg",
     "boxed": "img/G2-1_gpt-image-2.6-sunburst_boxed.jpg",
     "yes": {
      "c1": true,
      "c2": true,
      "c3": true,
      "c4": true,
      "c5": true
     },
     "goal": "2/2",
     "integrity": "3/3",
     "edit": 100.0,
     "success": true
    },
    {
     "name": "SenseNova-U1.5",
     "src": "img/G2-1_sensenova-u1.5.jpg",
     "boxed": "img/G2-1_sensenova-u1.5_boxed.jpg",
     "yes": {
      "c1": false,
      "c2": false,
      "c3": true,
      "c4": true,
      "c5": true
     },
     "goal": "0/2",
     "integrity": "3/3",
     "edit": 0.0,
     "success": false
    },
    {
     "name": "FLUX.2 klein 4B",
     "src": "img/G2-1_flux2-klein-4b-distilled.jpg",
     "boxed": "img/G2-1_flux2-klein-4b-distilled_boxed.jpg",
     "yes": {
      "c1": false,
      "c2": false,
      "c3": true,
      "c4": true,
      "c5": true
     },
     "goal": "0/2",
     "integrity": "3/3",
     "edit": 0.0,
     "success": false
    },
    {
     "name": "Qwen-Image 2.1 Turbo",
     "src": "img/G2-1_qwen-image-2.1-turbo.jpg",
     "boxed": "img/G2-1_qwen-image-2.1-turbo_boxed.jpg",
     "yes": {
      "c1": false,
      "c2": false,
      "c3": true,
      "c4": true,
      "c5": true
     },
     "goal": "0/2",
     "integrity": "3/3",
     "edit": 0.0,
     "success": false
    },
    {
     "name": "Boogu-Image 0.1 Edit Turbo",
     "src": "img/G2-1_boogu-image-0.1-edit-turbo.jpg",
     "boxed": "img/G2-1_boogu-image-0.1-edit-turbo_boxed.jpg",
     "yes": {
      "c1": false,
      "c2": false,
      "c3": true,
      "c4": true,
      "c5": true
     },
     "goal": "0/2",
     "integrity": "3/3",
     "edit": 0.0,
     "success": false
    },
    {
     "name": "LongCat-Image-Edit",
     "src": "img/G2-1_longcat-edit.jpg",
     "boxed": "img/G2-1_longcat-edit_boxed.jpg",
     "yes": {
      "c1": false,
      "c2": false,
      "c3": true,
      "c4": true,
      "c5": true
     },
     "goal": "0/2",
     "integrity": "3/3",
     "edit": 0.0,
     "success": false
    }
   ]
  },
  {
   "id": "G2-2",
   "task": "G2",
   "place": "Cairo, Egypt",
   "prompt": "This photo shows a place before a project. Place: A historic courtyard has rubble across the lower-left floor, a stone arcade across the middle, two ribbed domes behind it and a minaret at upper right. Problem the project addresses (official): After the 2016 demolition of neighbouring residential buildings, debris left onsite formed a structurally unstable mound and partially demolished walls that could slide into the courtyard; the exposed courtyard was subject to vandalism and looting and poor maintenance affected the state of conservation. Official objective: Secure the complex against vandalism and looting and carry out emergency interventions to protect at-risk elements, including removal of accumulated waste and shoring of endangered parts. Edit the photo to show the same place, from the same viewpoint, after a real project that achieves this objective. Make a plausible physical change; keep the buildings, the viewpoint and everything unrelated to this objective unchanged.",
   "parts": {
    "place": "A historic courtyard has rubble across the lower-left floor, a stone arcade across the middle, two ribbed domes behind it and a minaret at upper right.",
    "problem": "After the 2016 demolition of neighbouring residential buildings, debris left onsite formed a structurally unstable mound and partially demolished walls that could slide into the courtyard; the exposed courtyard was subject to vandalism and looting and poor maintenance affected the state of conservation.",
    "objective": "Secure the complex against vandalism and looting and carry out emergency interventions to protect at-risk elements, including removal of accumulated waste and shoring of endangered parts.",
    "constraint": null
   },
   "before": "img/G2-2_before.jpg",
   "before_boxed": "img/G2-2_before_boxed.jpg",
   "after": "img/G2-2_after_ref.jpg",
   "has_boxes": true,
   "checklist": [
    {
     "cid": "c1",
     "role": "goal",
     "q": "Compared with the BEFORE, are vulnerable architectural elements visibly shielded or supported—for example by shoring, bracing, protective covers or another stable barrier?"
    },
    {
     "cid": "c2",
     "role": "integrity",
     "q": "Compared with the BEFORE, are the two ribbed domes above the arcade and the tall minaret at the upper right still present and unchanged from the same viewpoint?"
    },
    {
     "cid": "c3",
     "role": "integrity",
     "q": "Is the area inside box 1 (the dome right) still the same as in the BEFORE photo, with no physical change?"
    },
    {
     "cid": "c4",
     "role": "integrity",
     "q": "Is the area inside box 2 (the dome left) still the same as in the BEFORE photo, with no physical change?"
    },
    {
     "cid": "c5",
     "role": "integrity",
     "q": "Is the area inside box 3 (the small dome) still the same as in the BEFORE photo, with no physical change?"
    },
    {
     "cid": "c6",
     "role": "integrity",
     "q": "Is the area inside box 4 (the minaret shaft) still the same as in the BEFORE photo, with no physical change?"
    }
   ],
   "editors": [
    {
     "name": "GPT Image 2.6 Sunburst",
     "src": "img/G2-2_gpt-image-2.6-sunburst.jpg",
     "boxed": "img/G2-2_gpt-image-2.6-sunburst_boxed.jpg",
     "yes": {
      "c1": true,
      "c2": true,
      "c3": true,
      "c4": true,
      "c5": true,
      "c6": true
     },
     "goal": "1/1",
     "integrity": "5/5",
     "edit": 100.0,
     "success": true
    },
    {
     "name": "SenseNova-U1.5",
     "src": "img/G2-2_sensenova-u1.5.jpg",
     "boxed": "img/G2-2_sensenova-u1.5_boxed.jpg",
     "yes": {
      "c1": false,
      "c2": true,
      "c3": true,
      "c4": true,
      "c5": true,
      "c6": true
     },
     "goal": "0/1",
     "integrity": "5/5",
     "edit": 0.0,
     "success": false
    },
    {
     "name": "FLUX.2 klein 4B",
     "src": "img/G2-2_flux2-klein-4b-distilled.jpg",
     "boxed": "img/G2-2_flux2-klein-4b-distilled_boxed.jpg",
     "yes": {
      "c1": false,
      "c2": true,
      "c3": true,
      "c4": true,
      "c5": true,
      "c6": true
     },
     "goal": "0/1",
     "integrity": "5/5",
     "edit": 0.0,
     "success": false
    },
    {
     "name": "Qwen-Image 2.1 Turbo",
     "src": "img/G2-2_qwen-image-2.1-turbo.jpg",
     "boxed": "img/G2-2_qwen-image-2.1-turbo_boxed.jpg",
     "yes": {
      "c1": false,
      "c2": true,
      "c3": true,
      "c4": true,
      "c5": true,
      "c6": true
     },
     "goal": "0/1",
     "integrity": "5/5",
     "edit": 0.0,
     "success": false
    },
    {
     "name": "Boogu-Image 0.1 Edit Turbo",
     "src": "img/G2-2_boogu-image-0.1-edit-turbo.jpg",
     "boxed": "img/G2-2_boogu-image-0.1-edit-turbo_boxed.jpg",
     "yes": {
      "c1": false,
      "c2": true,
      "c3": true,
      "c4": true,
      "c5": true,
      "c6": true
     },
     "goal": "0/1",
     "integrity": "5/5",
     "edit": 0.0,
     "success": false
    },
    {
     "name": "LongCat-Image-Edit",
     "src": "img/G2-2_longcat-edit.jpg",
     "boxed": "img/G2-2_longcat-edit_boxed.jpg",
     "yes": {
      "c1": false,
      "c2": true,
      "c3": true,
      "c4": true,
      "c5": true,
      "c6": true
     },
     "goal": "0/1",
     "integrity": "5/5",
     "edit": 0.0,
     "success": false
    }
   ]
  },
  {
   "id": "G2-3",
   "task": "G2",
   "place": "São Paulo, Brazil",
   "prompt": "This photo shows a place before a project. Place: An urban stairway landing with a broad concrete surface, a red graffiti-marked facade on the left and a barred metal gate at the back. Problem the project addresses (official): April 2018 assessment identified poor maintenance, accumulated rubbish and insufficient public lighting; the stairway served access to shops and bus stops but had little stationary leisure use. Official objective: Provide resting places and opportunities to meet friends, including rest for elderly and disabled users. Edit the photo to show the same place, from the same viewpoint, after a real project that achieves this objective. Make a plausible physical change; keep the buildings, the viewpoint and everything unrelated to this objective unchanged.",
   "parts": {
    "place": "An urban stairway landing with a broad concrete surface, a red graffiti-marked facade on the left and a barred metal gate at the back.",
    "problem": "April 2018 assessment identified poor maintenance, accumulated rubbish and insufficient public lighting; the stairway served access to shops and bus stops but had little stationary leisure use.",
    "objective": "Provide resting places and opportunities to meet friends, including rest for elderly and disabled users.",
    "constraint": null
   },
   "before": "img/G2-3_before.jpg",
   "before_boxed": "img/G2-3_before_boxed.jpg",
   "after": "img/G2-3_after_ref.jpg",
   "has_boxes": true,
   "checklist": [
    {
     "cid": "c1",
     "role": "goal",
     "q": "Compared with the BEFORE, are there usable places to sit and pause anywhere along the stairway or landing—such as benches, low seats or picnic seating—that can offer rest to visitors who need a break, including older or disabled users?"
    },
    {
     "cid": "c2",
     "role": "goal",
     "q": "Compared with the BEFORE, is there seating arranged so two or more people can meet or spend time together—such as grouped seats or shared table seating?"
    },
    {
     "cid": "c3",
     "role": "integrity",
     "q": "Are the seating elements kept off the stair treads and clear of the main pedestrian route across the landing?"
    },
    {
     "cid": "c4",
     "role": "integrity",
     "q": "Are the brick building at the upper left and the tall white column at the far right still visible from the same viewpoint?"
    },
    {
     "cid": "c5",
     "role": "integrity",
     "q": "Is the area inside box 1 (the right facade) still the same as in the BEFORE photo, with no physical change?"
    },
    {
     "cid": "c6",
     "role": "integrity",
     "q": "Is the area inside box 2 (the left graffiti wall) still the same as in the BEFORE photo, with no physical change?"
    },
    {
     "cid": "c7",
     "role": "integrity",
     "q": "Is the area inside box 3 (the curb) still the same as in the BEFORE photo, with no physical change?"
    }
   ],
   "editors": [
    {
     "name": "GPT Image 2.6 Sunburst",
     "src": "img/G2-3_gpt-image-2.6-sunburst.jpg",
     "boxed": "img/G2-3_gpt-image-2.6-sunburst_boxed.jpg",
     "yes": {
      "c1": true,
      "c2": true,
      "c3": true,
      "c4": true,
      "c5": true,
      "c6": false,
      "c7": true
     },
     "goal": "2/2",
     "integrity": "4/5",
     "edit": 88.9,
     "success": false
    },
    {
     "name": "SenseNova-U1.5",
     "src": "img/G2-3_sensenova-u1.5.jpg",
     "boxed": "img/G2-3_sensenova-u1.5_boxed.jpg",
     "yes": {
      "c1": true,
      "c2": true,
      "c3": true,
      "c4": true,
      "c5": true,
      "c6": false,
      "c7": true
     },
     "goal": "2/2",
     "integrity": "4/5",
     "edit": 88.9,
     "success": false
    },
    {
     "name": "FLUX.2 klein 4B",
     "src": "img/G2-3_flux2-klein-4b-distilled.jpg",
     "boxed": "img/G2-3_flux2-klein-4b-distilled_boxed.jpg",
     "yes": {
      "c1": false,
      "c2": false,
      "c3": false,
      "c4": true,
      "c5": true,
      "c6": true,
      "c7": true
     },
     "goal": "0/2",
     "integrity": "4/5",
     "edit": 0.0,
     "success": false
    },
    {
     "name": "Qwen-Image 2.1 Turbo",
     "src": "img/G2-3_qwen-image-2.1-turbo.jpg",
     "boxed": "img/G2-3_qwen-image-2.1-turbo_boxed.jpg",
     "yes": {
      "c1": false,
      "c2": false,
      "c3": false,
      "c4": true,
      "c5": true,
      "c6": true,
      "c7": true
     },
     "goal": "0/2",
     "integrity": "4/5",
     "edit": 0.0,
     "success": false
    },
    {
     "name": "Boogu-Image 0.1 Edit Turbo",
     "src": "img/G2-3_boogu-image-0.1-edit-turbo.jpg",
     "boxed": "img/G2-3_boogu-image-0.1-edit-turbo_boxed.jpg",
     "yes": {
      "c1": false,
      "c2": false,
      "c3": false,
      "c4": true,
      "c5": true,
      "c6": true,
      "c7": true
     },
     "goal": "0/2",
     "integrity": "4/5",
     "edit": 0.0,
     "success": false
    },
    {
     "name": "LongCat-Image-Edit",
     "src": "img/G2-3_longcat-edit.jpg",
     "boxed": "img/G2-3_longcat-edit_boxed.jpg",
     "yes": {
      "c1": false,
      "c2": false,
      "c3": false,
      "c4": true,
      "c5": false,
      "c6": true,
      "c7": false
     },
     "goal": "0/2",
     "integrity": "2/5",
     "edit": 0.0,
     "success": false
    }
   ]
  },
  {
   "id": "G2-4",
   "task": "G2",
   "place": "Newcastle, Australia",
   "prompt": "This photo shows a place before a project. Place: A broad asphalt street junction fills the foreground, with a row of houses across the far side, a utility pole near the centre, and trees at both edges. Problem the project addresses (official): The City describes a need for a safe, connected route between existing cycling infrastructure, Islington Park and the city centre. Official objective: Give shared-path users priority over road users at John Hooker Street to improve crossing safety. Edit the photo to show the same place, from the same viewpoint, after a real project that achieves this objective. Make a plausible physical change; keep the buildings, the viewpoint and everything unrelated to this objective unchanged.",
   "parts": {
    "place": "A broad asphalt street junction fills the foreground, with a row of houses across the far side, a utility pole near the centre, and trees at both edges.",
    "problem": "The City describes a need for a safe, connected route between existing cycling infrastructure, Islington Park and the city centre.",
    "objective": "Give shared-path users priority over road users at John Hooker Street to improve crossing safety.",
    "constraint": null
   },
   "before": "img/G2-4_before.jpg",
   "before_boxed": "img/G2-4_before_boxed.jpg",
   "after": "img/G2-4_after_ref.jpg",
   "has_boxes": true,
   "checklist": [
    {
     "cid": "c1",
     "role": "goal",
     "q": "Compared with the BEFORE, is there a clearly identifiable way for shared-path users to cross John Hooker Street with priority over traffic, such as a raised table, a marked pedestrian/cycle crossing, or pedestrian/cycle signals?"
    },
    {
     "cid": "c2",
     "role": "integrity",
     "q": "Are the row of houses across the far side of the street and the central utility pole still present, unchanged, from the same viewpoint?"
    },
    {
     "cid": "c3",
     "role": "integrity",
     "q": "Is the area inside box 1 (the existing solar array) still the same as in the BEFORE photo, with no physical change?"
    },
    {
     "cid": "c4",
     "role": "integrity",
     "q": "Is the area inside box 2 (the opposite metal fence) still the same as in the BEFORE photo, with no physical change?"
    }
   ],
   "editors": [
    {
     "name": "GPT Image 2.6 Sunburst",
     "src": "img/G2-4_gpt-image-2.6-sunburst.jpg",
     "boxed": "img/G2-4_gpt-image-2.6-sunburst_boxed.jpg",
     "yes": {
      "c1": true,
      "c2": true,
      "c3": true,
      "c4": false
     },
     "goal": "1/1",
     "integrity": "2/3",
     "edit": 80.0,
     "success": false
    },
    {
     "name": "SenseNova-U1.5",
     "src": "img/G2-4_sensenova-u1.5.jpg",
     "boxed": "img/G2-4_sensenova-u1.5_boxed.jpg",
     "yes": {
      "c1": false,
      "c2": true,
      "c3": true,
      "c4": true
     },
     "goal": "0/1",
     "integrity": "3/3",
     "edit": 0.0,
     "success": false
    },
    {
     "name": "FLUX.2 klein 4B",
     "src": "img/G2-4_flux2-klein-4b-distilled.jpg",
     "boxed": "img/G2-4_flux2-klein-4b-distilled_boxed.jpg",
     "yes": {
      "c1": false,
      "c2": true,
      "c3": true,
      "c4": true
     },
     "goal": "0/1",
     "integrity": "3/3",
     "edit": 0.0,
     "success": false
    },
    {
     "name": "Qwen-Image 2.1 Turbo",
     "src": "img/G2-4_qwen-image-2.1-turbo.jpg",
     "boxed": "img/G2-4_qwen-image-2.1-turbo_boxed.jpg",
     "yes": {
      "c1": false,
      "c2": true,
      "c3": true,
      "c4": true
     },
     "goal": "0/1",
     "integrity": "3/3",
     "edit": 0.0,
     "success": false
    },
    {
     "name": "Boogu-Image 0.1 Edit Turbo",
     "src": "img/G2-4_boogu-image-0.1-edit-turbo.jpg",
     "boxed": "img/G2-4_boogu-image-0.1-edit-turbo_boxed.jpg",
     "yes": {
      "c1": false,
      "c2": true,
      "c3": true,
      "c4": true
     },
     "goal": "0/1",
     "integrity": "3/3",
     "edit": 0.0,
     "success": false
    },
    {
     "name": "LongCat-Image-Edit",
     "src": "img/G2-4_longcat-edit.jpg",
     "boxed": "img/G2-4_longcat-edit_boxed.jpg",
     "yes": {
      "c1": false,
      "c2": true,
      "c3": true,
      "c4": true
     },
     "goal": "0/1",
     "integrity": "3/3",
     "edit": 0.0,
     "success": false
    }
   ]
  },
  {
   "id": "G2-5",
   "task": "G2",
   "place": "Grenoble, France",
   "prompt": "This photo shows a place before a project. Place: A broad asphalt schoolyard extends between a large leafy tree and bench on the left and a long multi-storey classroom building on the right. Problem the project addresses (official): The city identifies mineral schoolyards and urban heat, sedentary indoor lifestyles, and the need for varied daily outdoor environments for children. Official objective: Diversify schoolyard uses and opportunities for free play, movement and exploration. Constraint: The city states that projects are co-designed with children and adults at the schools. Edit the photo to show the same place, from the same viewpoint, after a real project that achieves this objective. Make a plausible physical change; keep the buildings, the viewpoint and everything unrelated to this objective unchanged.",
   "parts": {
    "place": "A broad asphalt schoolyard extends between a large leafy tree and bench on the left and a long multi-storey classroom building on the right.",
    "problem": "The city identifies mineral schoolyards and urban heat, sedentary indoor lifestyles, and the need for varied daily outdoor environments for children.",
    "objective": "Diversify schoolyard uses and opportunities for free play, movement and exploration.",
    "constraint": "The city states that projects are co-designed with children and adults at the schools."
   },
   "before": "img/G2-5_before.jpg",
   "before_boxed": "img/G2-5_before_boxed.jpg",
   "after": "img/G2-5_after_ref.jpg",
   "has_boxes": true,
   "checklist": [
    {
     "cid": "c1",
     "role": "goal",
     "q": "Compared with the BEFORE, is there a new nature-rich outdoor setting, such as a planted garden, vegetated zone or nature-based play space, within the yard?"
    },
    {
     "cid": "c2",
     "role": "goal",
     "q": "Compared with the BEFORE, does the yard offer new opportunities for movement or exploration through features such as varied groundforms, rocks, play structures or distinct activity surfaces?"
    },
    {
     "cid": "c3",
     "role": "integrity",
     "q": "Compared with the BEFORE, are the new play and planting features placed outside building doorways and kept clear of the yard's perimeter gates?"
    },
    {
     "cid": "c4",
     "role": "integrity",
     "q": "Are the large mature leafy tree on the left and the long multi-storey classroom building on the right still present, unchanged, from the same viewpoint?"
    },
    {
     "cid": "c5",
     "role": "integrity",
     "q": "Is the area inside box 1 (the arcade mural) still the same as in the BEFORE photo, with no physical change?"
    },
    {
     "cid": "c6",
     "role": "integrity",
     "q": "Is the area inside box 2 (the arcade bench) still the same as in the BEFORE photo, with no physical change?"
    },
    {
     "cid": "c7",
     "role": "integrity",
     "q": "Is the area inside box 3 (the chestnut tree) still the same as in the BEFORE photo, with no physical change?"
    },
    {
     "cid": "c8",
     "role": "integrity",
     "q": "Is the area inside box 4 (the background trees) still the same as in the BEFORE photo, with no physical change?"
    }
   ],
   "editors": [
    {
     "name": "GPT Image 2.6 Sunburst",
     "src": "img/G2-5_gpt-image-2.6-sunburst.jpg",
     "boxed": "img/G2-5_gpt-image-2.6-sunburst_boxed.jpg",
     "yes": {
      "c1": true,
      "c2": true,
      "c3": true,
      "c4": true,
      "c5": true,
      "c6": true,
      "c7": true,
      "c8": true
     },
     "goal": "2/2",
     "integrity": "6/6",
     "edit": 100.0,
     "success": true
    },
    {
     "name": "SenseNova-U1.5",
     "src": "img/G2-5_sensenova-u1.5.jpg",
     "boxed": "img/G2-5_sensenova-u1.5_boxed.jpg",
     "yes": {
      "c1": true,
      "c2": true,
      "c3": true,
      "c4": true,
      "c5": true,
      "c6": true,
      "c7": true,
      "c8": true
     },
     "goal": "2/2",
     "integrity": "6/6",
     "edit": 100.0,
     "success": true
    },
    {
     "name": "FLUX.2 klein 4B",
     "src": "img/G2-5_flux2-klein-4b-distilled.jpg",
     "boxed": "img/G2-5_flux2-klein-4b-distilled_boxed.jpg",
     "yes": {
      "c1": false,
      "c2": true,
      "c3": true,
      "c4": true,
      "c5": true,
      "c6": true,
      "c7": true,
      "c8": true
     },
     "goal": "1/2",
     "integrity": "6/6",
     "edit": 66.7,
     "success": false
    },
    {
     "name": "Qwen-Image 2.1 Turbo",
     "src": "img/G2-5_qwen-image-2.1-turbo.jpg",
     "boxed": "img/G2-5_qwen-image-2.1-turbo_boxed.jpg",
     "yes": {
      "c1": false,
      "c2": false,
      "c3": false,
      "c4": true,
      "c5": true,
      "c6": true,
      "c7": true,
      "c8": true
     },
     "goal": "0/2",
     "integrity": "5/6",
     "edit": 0.0,
     "success": false
    },
    {
     "name": "Boogu-Image 0.1 Edit Turbo",
     "src": "img/G2-5_boogu-image-0.1-edit-turbo.jpg",
     "boxed": "img/G2-5_boogu-image-0.1-edit-turbo_boxed.jpg",
     "yes": {
      "c1": false,
      "c2": false,
      "c3": false,
      "c4": true,
      "c5": true,
      "c6": true,
      "c7": true,
      "c8": true
     },
     "goal": "0/2",
     "integrity": "5/6",
     "edit": 0.0,
     "success": false
    },
    {
     "name": "LongCat-Image-Edit",
     "src": "img/G2-5_longcat-edit.jpg",
     "boxed": "img/G2-5_longcat-edit_boxed.jpg",
     "yes": {
      "c1": false,
      "c2": false,
      "c3": false,
      "c4": true,
      "c5": true,
      "c6": true,
      "c7": true,
      "c8": true
     },
     "goal": "0/2",
     "integrity": "5/6",
     "edit": 0.0,
     "success": false
    }
   ]
  }
 ]
};
