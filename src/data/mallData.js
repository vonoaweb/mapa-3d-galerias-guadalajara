// Official v11 Exact SVG Floorplan + INEGI DENUE 2026/11 + OSM + FUNO 202-store 3-LEVEL dataset
export const MALL_DATA = {
  "mallInfo": {
    "name": "Plaza Galerías Guadalajara",
    "address": "Av. Rafael Sanzio #150, Col. Camichines Vallarta, Zapopan, Jal.",
    "hours": "Lun – Dom · 11:00 a 21:00 hrs",
    "totalStores": 202,
    "verifiedStores": 173,
    "dataSources": "Plano Vectorial Oficial SVG (galeriasgdl.mx) · INEGI DENUE 2026/11 · OpenStreetMap · FUNO Comercial",
    "levels": [
      {
        "id": "ALL",
        "short": "3D",
        "name": "Vista 3D"
      },
      {
        "id": "N3",
        "short": "2N",
        "name": "3er Piso"
      },
      {
        "id": "N2",
        "short": "1N",
        "name": "2do Piso"
      },
      {
        "id": "PB",
        "short": "PB",
        "name": "Planta Baja"
      }
    ]
  },
  "architecture": {
    "storyHeight": 6.2,
    "elevations": {
      "PB": 0.0,
      "N2": 6.2,
      "N3": 12.4
    },
    "explodedElevations": {
      "PB": 0.0,
      "N2": 18.0,
      "N3": 36.0
    },
    "topography": {
      "hasFullBasement": false,
      "slopeNote": "Desnivel natural real: en PB la zona comercial cubre Oriente, Domo Central y Sur-Poniente; el Ala Norponiente abre en 1N y Cinépolis ocupa el ala Poniente en 2N. Estacionamiento parcial en desnivel en costado Sur-Oriente.",
      "partialUnderdeckZMin": 31.2
    },
    "fountain": null,
    "atriumVoids": [
      {
        "id": "domo_central",
        "cx": -17.3,
        "cz": 12.7,
        "rx": 5.8,
        "rz": 5.8,
        "floors": [
          "N2",
          "N3"
        ]
      },
      {
        "id": "plaza_oriente",
        "cx": 28.5,
        "cz": 13.5,
        "rx": 5.0,
        "rz": 2.2,
        "floors": [
          "N2",
          "N3"
        ]
      },
      {
        "id": "atrio_poniente",
        "cx": -83.8,
        "cz": 4.2,
        "rx": 5.8,
        "rz": 3.0,
        "floors": [
          "N2",
          "N3"
        ]
      },
      {
        "id": "atrio_sw",
        "cx": -56.9,
        "cz": 22.8,
        "rx": 2.0,
        "rz": 7.0,
        "floors": [
          "N3"
        ]
      }
    ],
    "escalators": [
      {
        "id": "esc_liv",
        "x": 40.0,
        "z": 12.8,
        "w": 6.0,
        "d": 2.4,
        "floors": [
          "PB",
          "N2",
          "N3"
        ],
        "label": "Escaleras Liverpool"
      },
      {
        "id": "esc_ne",
        "x": 27.2,
        "z": -6.5,
        "w": 5.4,
        "d": 2.4,
        "floors": [
          "PB",
          "N2",
          "N3"
        ],
        "label": "Escaleras Plaza Fuente / Chili's"
      },
      {
        "id": "esc_domo",
        "x": -8.5,
        "z": 12.8,
        "w": 5.4,
        "d": 2.4,
        "floors": [
          "PB",
          "N2",
          "N3"
        ],
        "label": "Escaleras Domo Central"
      },
      {
        "id": "esc_sw",
        "x": -56.8,
        "z": 14.0,
        "w": 5.4,
        "d": 2.4,
        "floors": [
          "PB",
          "N2",
          "N3"
        ],
        "label": "Escaleras Sur-Poniente"
      },
      {
        "id": "esc_cine",
        "x": -91.4,
        "z": 4.2,
        "w": 5.4,
        "d": 2.4,
        "floors": [
          "N2",
          "N3"
        ],
        "label": "Escaleras Cinépolis / Poniente"
      }
    ],
    "elevators": [
      {
        "id": "elev_domo",
        "x": -24.0,
        "z": 17.5,
        "size": 2.2,
        "floors": [
          "PB",
          "N2",
          "N3"
        ],
        "label": "Elevador Panorámico Domo Central"
      },
      {
        "id": "elev_nw",
        "x": -56.8,
        "z": 4.8,
        "size": 2.2,
        "floors": [
          "N2",
          "N3"
        ],
        "label": "Elevador Ala Poniente"
      },
      {
        "id": "elev_e",
        "x": 36.0,
        "z": 12.8,
        "size": 2.0,
        "floors": [
          "PB",
          "N2",
          "N3"
        ],
        "label": "Elevador Liverpool"
      }
    ],
    "diningTerrace": {
      "x": 18.4,
      "z": 26.8,
      "w": 13.5,
      "d": 14.0,
      "floor": "N3"
    },
    "northAnnexBridge": {
      "x": -41.5,
      "z": -38.0,
      "w": 6.6,
      "d": 11.0
    },
    "skybridges": [
      {
        "id": "sw",
        "x": -54.0,
        "zFrom": 48.4,
        "zTo": 41.2
      },
      {
        "id": "se",
        "x": 22.0,
        "zFrom": 48.0,
        "zTo": 41.8
      },
      {
        "id": "north",
        "x": -14.0,
        "zFrom": -43.2,
        "zTo": -40.5
      }
    ]
  },
  "categories": {
    "Departamentales": {
      "color": "#b0415c",
      "tint": "#f5e8ec",
      "accent": "#cf6f87",
      "icon": "store"
    },
    "Moda": {
      "color": "#48629e",
      "tint": "#e9eef7",
      "accent": "#768ec7",
      "icon": "shirt"
    },
    "Restaurantes": {
      "color": "#bf7338",
      "tint": "#f7eee5",
      "accent": "#db9963",
      "icon": "utensils"
    },
    "Deportes": {
      "color": "#2b7f73",
      "tint": "#e5f1ef",
      "accent": "#58a69a",
      "icon": "dumbbell"
    },
    "Zapaterías": {
      "color": "#6e579c",
      "tint": "#eeeaf6",
      "accent": "#9884c2",
      "icon": "footprints"
    },
    "Salud y Belleza": {
      "color": "#ad557d",
      "tint": "#f5e8ef",
      "accent": "#cc82a4",
      "icon": "sparkles"
    },
    "Tecnología": {
      "color": "#2f75ab",
      "tint": "#e6f0f7",
      "accent": "#619fcf",
      "icon": "smartphone"
    },
    "Entretenimiento": {
      "color": "#4c439e",
      "tint": "#eae9f6",
      "accent": "#7970c4",
      "icon": "film"
    },
    "Joyería y Óptica": {
      "color": "#a88231",
      "tint": "#f5f0e2",
      "accent": "#c9a85d",
      "icon": "gem"
    },
    "Hogar y Lifestyle": {
      "color": "#7d6252",
      "tint": "#f2ece8",
      "accent": "#a68a79",
      "icon": "home"
    },
    "Bancos y Servicios": {
      "color": "#447a5c",
      "tint": "#e8f1ec",
      "accent": "#6ea385",
      "icon": "landmark"
    }
  },
  "footprint": [
    [
      -76.58,
      41.82
    ],
    [
      -38.61,
      41.82
    ],
    [
      -38.42,
      26.85
    ],
    [
      -34.94,
      29.4
    ],
    [
      -30.13,
      32.17
    ],
    [
      -26.14,
      33.71
    ],
    [
      -20.71,
      34.83
    ],
    [
      -13.59,
      35.19
    ],
    [
      -7.06,
      33.97
    ],
    [
      0.47,
      30.76
    ],
    [
      5.94,
      27.05
    ],
    [
      5.67,
      42.77
    ],
    [
      54.03,
      41.81
    ],
    [
      55.92,
      43.59
    ],
    [
      60.93,
      45.06
    ],
    [
      66.15,
      45.26
    ],
    [
      70.61,
      44.28
    ],
    [
      73.66,
      41.69
    ],
    [
      81.66,
      41.38
    ],
    [
      81.99,
      26.06
    ],
    [
      84.97,
      22.26
    ],
    [
      86.33,
      18.18
    ],
    [
      86.67,
      13.97
    ],
    [
      86.05,
      9.24
    ],
    [
      84.6,
      5.7
    ],
    [
      81.46,
      1.53
    ],
    [
      81.38,
      -14.78
    ],
    [
      70.39,
      -14.8
    ],
    [
      67.7,
      -15.89
    ],
    [
      61.1,
      -16.62
    ],
    [
      55.98,
      -16.13
    ],
    [
      50.86,
      -14.61
    ],
    [
      45.62,
      -14.58
    ],
    [
      45.55,
      -13.48
    ],
    [
      42.22,
      -13.63
    ],
    [
      42.14,
      -16.09
    ],
    [
      35.17,
      -16.27
    ],
    [
      35.0,
      -18.67
    ],
    [
      32.23,
      -19.45
    ],
    [
      27.29,
      -20.15
    ],
    [
      21.74,
      -20.88
    ],
    [
      15.97,
      -20.7
    ],
    [
      9.72,
      -19.66
    ],
    [
      5.49,
      -18.41
    ],
    [
      5.19,
      -40.94
    ],
    [
      -35.56,
      -40.67
    ],
    [
      -35.49,
      -40.08
    ],
    [
      -38.36,
      -39.94
    ],
    [
      -38.49,
      -36.51
    ],
    [
      -36.54,
      -36.55
    ],
    [
      -36.35,
      -29.08
    ],
    [
      -47.65,
      -29.2
    ],
    [
      -47.73,
      -33.17
    ],
    [
      -51.7,
      -33.59
    ],
    [
      -58.89,
      -32.86
    ],
    [
      -65.91,
      -31.17
    ],
    [
      -70.72,
      -29.35
    ],
    [
      -75.6,
      -27.08
    ],
    [
      -82.56,
      -22.64
    ],
    [
      -97.12,
      -22.5
    ],
    [
      -97.1,
      -21.79
    ],
    [
      -98.67,
      -21.75
    ],
    [
      -98.73,
      -25.35
    ],
    [
      -132.87,
      -25.25
    ],
    [
      -132.48,
      36.02
    ],
    [
      -76.57,
      36.08
    ]
  ],
  "floorFootprints": {
    "PB": [
      [
        -38.61,
        41.82
      ],
      [
        -38.42,
        26.85
      ],
      [
        -34.94,
        29.4
      ],
      [
        -30.13,
        32.17
      ],
      [
        -26.14,
        33.71
      ],
      [
        -20.71,
        34.83
      ],
      [
        -13.59,
        35.19
      ],
      [
        -7.06,
        33.97
      ],
      [
        0.47,
        30.76
      ],
      [
        5.94,
        27.05
      ],
      [
        5.87,
        31.2
      ],
      [
        34.99,
        31.2
      ],
      [
        34.7,
        32.0
      ],
      [
        34.81,
        40.62
      ],
      [
        35.45,
        41.66
      ],
      [
        42.2,
        42.04
      ],
      [
        54.03,
        41.81
      ],
      [
        55.92,
        43.59
      ],
      [
        60.93,
        45.06
      ],
      [
        66.15,
        45.26
      ],
      [
        70.61,
        44.28
      ],
      [
        73.66,
        41.69
      ],
      [
        81.66,
        41.38
      ],
      [
        81.99,
        26.06
      ],
      [
        84.97,
        22.26
      ],
      [
        86.33,
        18.18
      ],
      [
        86.67,
        13.97
      ],
      [
        86.05,
        9.24
      ],
      [
        84.6,
        5.7
      ],
      [
        81.46,
        1.53
      ],
      [
        81.38,
        -14.78
      ],
      [
        70.39,
        -14.8
      ],
      [
        67.7,
        -15.89
      ],
      [
        61.1,
        -16.62
      ],
      [
        55.98,
        -16.13
      ],
      [
        50.86,
        -14.61
      ],
      [
        45.62,
        -14.58
      ],
      [
        45.55,
        -13.48
      ],
      [
        42.22,
        -13.63
      ],
      [
        42.14,
        -16.09
      ],
      [
        35.17,
        -16.27
      ],
      [
        35.0,
        -18.67
      ],
      [
        32.23,
        -19.45
      ],
      [
        21.74,
        -20.88
      ],
      [
        15.97,
        -20.7
      ],
      [
        9.72,
        -19.66
      ],
      [
        5.49,
        -18.41
      ],
      [
        5.19,
        -40.94
      ],
      [
        -35.56,
        -40.67
      ],
      [
        -35.49,
        -40.08
      ],
      [
        -38.36,
        -39.94
      ],
      [
        -38.49,
        -36.51
      ],
      [
        -36.54,
        -36.55
      ],
      [
        -36.35,
        -29.08
      ],
      [
        -39.2,
        -29.11
      ],
      [
        -39.2,
        -1.5
      ],
      [
        -82.5,
        -1.5
      ],
      [
        -82.5,
        36.07
      ],
      [
        -76.57,
        36.08
      ],
      [
        -76.58,
        41.82
      ]
    ],
    "N2": [
      [
        -38.61,
        41.82
      ],
      [
        -38.42,
        26.85
      ],
      [
        -34.94,
        29.4
      ],
      [
        -30.13,
        32.17
      ],
      [
        -26.14,
        33.71
      ],
      [
        -20.71,
        34.83
      ],
      [
        -13.59,
        35.19
      ],
      [
        -7.06,
        33.97
      ],
      [
        0.47,
        30.76
      ],
      [
        5.94,
        27.05
      ],
      [
        5.67,
        42.77
      ],
      [
        54.03,
        41.81
      ],
      [
        55.92,
        43.59
      ],
      [
        60.93,
        45.06
      ],
      [
        66.15,
        45.26
      ],
      [
        70.61,
        44.28
      ],
      [
        73.66,
        41.69
      ],
      [
        81.66,
        41.38
      ],
      [
        81.99,
        26.06
      ],
      [
        84.97,
        22.26
      ],
      [
        86.33,
        18.18
      ],
      [
        86.67,
        13.97
      ],
      [
        86.05,
        9.24
      ],
      [
        84.6,
        5.7
      ],
      [
        81.46,
        1.53
      ],
      [
        81.38,
        -14.78
      ],
      [
        70.39,
        -14.8
      ],
      [
        67.7,
        -15.89
      ],
      [
        61.1,
        -16.62
      ],
      [
        55.98,
        -16.13
      ],
      [
        50.86,
        -14.61
      ],
      [
        45.62,
        -14.58
      ],
      [
        45.55,
        -13.48
      ],
      [
        42.22,
        -13.63
      ],
      [
        42.14,
        -16.09
      ],
      [
        35.17,
        -16.27
      ],
      [
        35.0,
        -18.67
      ],
      [
        32.23,
        -19.45
      ],
      [
        21.74,
        -20.88
      ],
      [
        15.97,
        -20.7
      ],
      [
        9.72,
        -19.66
      ],
      [
        5.49,
        -18.41
      ],
      [
        5.19,
        -40.94
      ],
      [
        -35.56,
        -40.67
      ],
      [
        -35.49,
        -40.08
      ],
      [
        -38.36,
        -39.94
      ],
      [
        -38.49,
        -36.51
      ],
      [
        -36.54,
        -36.55
      ],
      [
        -36.35,
        -29.08
      ],
      [
        -47.65,
        -29.2
      ],
      [
        -47.73,
        -33.17
      ],
      [
        -51.7,
        -33.59
      ],
      [
        -58.89,
        -32.86
      ],
      [
        -65.91,
        -31.17
      ],
      [
        -70.72,
        -29.35
      ],
      [
        -75.6,
        -27.08
      ],
      [
        -82.56,
        -22.64
      ],
      [
        -94.8,
        -22.52
      ],
      [
        -94.8,
        -21.96
      ],
      [
        -95.77,
        -21.73
      ],
      [
        -96.14,
        -20.95
      ],
      [
        -95.87,
        1.05
      ],
      [
        -95.56,
        1.75
      ],
      [
        -94.8,
        2.03
      ],
      [
        -94.8,
        8.39
      ],
      [
        -95.48,
        8.7
      ],
      [
        -95.75,
        9.4
      ],
      [
        -95.2,
        35.91
      ],
      [
        -76.57,
        36.08
      ],
      [
        -76.58,
        41.82
      ]
    ],
    "N3": [
      [
        -76.58,
        41.82
      ],
      [
        -38.61,
        41.82
      ],
      [
        -38.42,
        26.85
      ],
      [
        -34.94,
        29.4
      ],
      [
        -30.13,
        32.17
      ],
      [
        -26.14,
        33.71
      ],
      [
        -20.71,
        34.83
      ],
      [
        -13.59,
        35.19
      ],
      [
        -7.06,
        33.97
      ],
      [
        0.47,
        30.76
      ],
      [
        5.94,
        27.05
      ],
      [
        5.67,
        42.77
      ],
      [
        54.03,
        41.81
      ],
      [
        55.92,
        43.59
      ],
      [
        60.93,
        45.06
      ],
      [
        66.15,
        45.26
      ],
      [
        70.61,
        44.28
      ],
      [
        73.66,
        41.69
      ],
      [
        81.66,
        41.38
      ],
      [
        81.99,
        26.06
      ],
      [
        84.97,
        22.26
      ],
      [
        86.33,
        18.18
      ],
      [
        86.67,
        13.97
      ],
      [
        86.05,
        9.24
      ],
      [
        84.6,
        5.7
      ],
      [
        81.46,
        1.53
      ],
      [
        81.38,
        -14.78
      ],
      [
        70.39,
        -14.8
      ],
      [
        67.7,
        -15.89
      ],
      [
        61.1,
        -16.62
      ],
      [
        55.98,
        -16.13
      ],
      [
        50.86,
        -14.61
      ],
      [
        45.62,
        -14.58
      ],
      [
        45.55,
        -13.48
      ],
      [
        42.22,
        -13.63
      ],
      [
        42.14,
        -16.09
      ],
      [
        35.17,
        -16.27
      ],
      [
        35.0,
        -18.67
      ],
      [
        32.23,
        -19.45
      ],
      [
        27.29,
        -20.15
      ],
      [
        21.74,
        -20.88
      ],
      [
        15.97,
        -20.7
      ],
      [
        9.72,
        -19.66
      ],
      [
        5.49,
        -18.41
      ],
      [
        5.19,
        -40.94
      ],
      [
        -35.56,
        -40.67
      ],
      [
        -35.49,
        -40.08
      ],
      [
        -38.36,
        -39.94
      ],
      [
        -38.49,
        -36.51
      ],
      [
        -36.54,
        -36.55
      ],
      [
        -36.35,
        -29.08
      ],
      [
        -47.65,
        -29.2
      ],
      [
        -47.73,
        -33.17
      ],
      [
        -51.7,
        -33.59
      ],
      [
        -58.89,
        -32.86
      ],
      [
        -65.91,
        -31.17
      ],
      [
        -70.72,
        -29.35
      ],
      [
        -75.6,
        -27.08
      ],
      [
        -82.56,
        -22.64
      ],
      [
        -97.12,
        -22.5
      ],
      [
        -97.1,
        -21.79
      ],
      [
        -98.67,
        -21.75
      ],
      [
        -98.73,
        -25.35
      ],
      [
        -132.87,
        -25.25
      ],
      [
        -132.48,
        36.02
      ],
      [
        -76.57,
        36.08
      ]
    ]
  },
  "companionPolys": {
    "garage_south_east": [
      [
        -6.85,
        48.74
      ],
      [
        76.6,
        47.87
      ],
      [
        76.89,
        76.23
      ],
      [
        54.24,
        76.47
      ],
      [
        -6.56,
        77.11
      ]
    ],
    "garage_south_west": [
      [
        -122.49,
        48.6
      ],
      [
        -23.81,
        48.25
      ],
      [
        -23.71,
        76.91
      ],
      [
        -73.61,
        77.08
      ],
      [
        -100.13,
        77.17
      ],
      [
        -122.39,
        77.25
      ]
    ],
    "garage_north": [
      [
        6.69,
        -42.83
      ],
      [
        6.69,
        -44.23
      ],
      [
        5.02,
        -86.39
      ],
      [
        -15.7,
        -85.76
      ],
      [
        -18.96,
        -85.66
      ],
      [
        -36.34,
        -68.7
      ],
      [
        -36.26,
        -63.83
      ],
      [
        -35.9,
        -43.02
      ]
    ],
    "gourmet_pavilion": [
      [
        5.02,
        -86.39
      ],
      [
        18.63,
        -86.04
      ],
      [
        18.02,
        -44.15
      ],
      [
        6.69,
        -44.23
      ]
    ],
    "north_annex": [
      [
        -47.13,
        -42.64
      ],
      [
        -47.39,
        -56.97
      ],
      [
        -41.08,
        -63.09
      ],
      [
        -36.26,
        -63.83
      ],
      [
        -35.9,
        -43.02
      ]
    ],
    "suburbia_walmart": [
      [
        -78.74,
        -58.95
      ],
      [
        -70.75,
        -59.03
      ],
      [
        -71.5,
        -134.1
      ],
      [
        -79.39,
        -134.02
      ],
      [
        -79.56,
        -150.22
      ],
      [
        -82.52,
        -150.19
      ],
      [
        -128.59,
        -149.73
      ],
      [
        -147.67,
        -149.54
      ],
      [
        -147.46,
        -129.25
      ],
      [
        -135.14,
        -129.37
      ],
      [
        -134.69,
        -84.55
      ],
      [
        -143.96,
        -84.46
      ],
      [
        -143.64,
        -52.27
      ],
      [
        -78.68,
        -52.92
      ]
    ],
    "sams_club": [
      [
        -154.18,
        -206.62
      ],
      [
        -83.1,
        -207.33
      ],
      [
        -82.52,
        -150.19
      ],
      [
        -128.59,
        -149.73
      ],
      [
        -129.02,
        -192.89
      ],
      [
        -154.05,
        -192.64
      ]
    ],
    "carls_jr": [
      [
        -5.97,
        -93.66
      ],
      [
        8.76,
        -93.77
      ],
      [
        8.64,
        -100.62
      ],
      [
        -6.31,
        -100.1
      ]
    ],
    "vips": [
      [
        83.74,
        -122.02
      ],
      [
        85.97,
        -121.9
      ],
      [
        85.95,
        -115.8
      ],
      [
        73.56,
        -115.76
      ],
      [
        73.38,
        -128.71
      ],
      [
        83.69,
        -128.8
      ]
    ],
    "costco": [
      [
        155.26,
        -118.07
      ],
      [
        150.57,
        -118.07
      ],
      [
        150.68,
        -113.19
      ],
      [
        136.46,
        -113.59
      ],
      [
        136.22,
        -115.27
      ],
      [
        115.62,
        -115.26
      ],
      [
        108.82,
        -122.34
      ],
      [
        108.65,
        -133.06
      ],
      [
        111.76,
        -136.38
      ],
      [
        112.31,
        -188.55
      ],
      [
        154.78,
        -188.23
      ]
    ],
    "mega_soriana": [
      [
        114.09,
        16.75
      ],
      [
        161.66,
        16.65
      ],
      [
        161.87,
        93.17
      ],
      [
        159.94,
        95.95
      ],
      [
        120.14,
        88.6
      ],
      [
        120.2,
        77.23
      ],
      [
        114.78,
        76.87
      ],
      [
        114.45,
        27.28
      ],
      [
        112.2,
        27.6
      ],
      [
        111.94,
        19.47
      ],
      [
        114.26,
        19.36
      ]
    ],
    "mercedes_benz": [
      [
        77.93,
        -202.12
      ],
      [
        84.47,
        -202.16
      ],
      [
        84.61,
        -183.53
      ],
      [
        73.29,
        -183.44
      ],
      [
        73.22,
        -192.7
      ],
      [
        70.61,
        -192.67
      ],
      [
        70.5,
        -206.31
      ],
      [
        77.9,
        -206.36
      ]
    ],
    "el_porton": [
      [
        62.91,
        -207.44
      ],
      [
        63.42,
        -195.61
      ],
      [
        49.55,
        -195.26
      ],
      [
        49.38,
        -207.21
      ]
    ],
    "fountain_plaza": [
      [
        31.87,
        -50.41
      ],
      [
        33.86,
        -50.01
      ],
      [
        35.81,
        -48.84
      ],
      [
        37.15,
        -47.35
      ],
      [
        38.31,
        -44.95
      ],
      [
        38.96,
        -41.65
      ],
      [
        38.95,
        -38.67
      ],
      [
        38.04,
        -36.13
      ],
      [
        37.12,
        -34.35
      ],
      [
        35.49,
        -32.42
      ],
      [
        32.98,
        -31.45
      ],
      [
        30.59,
        -31.79
      ],
      [
        28.9,
        -32.67
      ],
      [
        27.19,
        -34.73
      ],
      [
        25.96,
        -37.55
      ],
      [
        25.35,
        -40.54
      ],
      [
        25.59,
        -43.19
      ],
      [
        26.43,
        -45.64
      ],
      [
        27.71,
        -47.75
      ],
      [
        29.45,
        -49.75
      ]
    ]
  },
  "navNodes": [
    {
      "id": "ent_sanzio",
      "floor": "PB",
      "x": 44.5,
      "z": 13.2,
      "type": "entrance",
      "label": "Ingreso Liverpool (Av. Sanzio)"
    },
    {
      "id": "ent_sur",
      "floor": "PB",
      "x": -16.8,
      "z": 35.2,
      "type": "entrance",
      "label": "Ingreso Principal Sur"
    },
    {
      "id": "ent_fuente",
      "floor": "PB",
      "x": 27.5,
      "z": -20.5,
      "type": "entrance",
      "label": "Ingreso Plaza Fuente / Gourmet"
    },
    {
      "id": "ent_sw",
      "floor": "PB",
      "x": -56.8,
      "z": 37.2,
      "type": "entrance",
      "label": "Ingreso Sur-Poniente"
    },
    {
      "id": "pb_e1",
      "floor": "PB",
      "x": 40.0,
      "z": 12.8,
      "type": "escalator",
      "label": "Escaleras Liverpool"
    },
    {
      "id": "pb_e2",
      "floor": "PB",
      "x": 29.5,
      "z": 12.8,
      "type": "corridor"
    },
    {
      "id": "pb_e3",
      "floor": "PB",
      "x": 15.0,
      "z": 12.8,
      "type": "corridor"
    },
    {
      "id": "pb_e4",
      "floor": "PB",
      "x": 2.0,
      "z": 12.8,
      "type": "corridor"
    },
    {
      "id": "pb_ne1",
      "floor": "PB",
      "x": 29.5,
      "z": 3.5,
      "type": "corridor"
    },
    {
      "id": "pb_ne2",
      "floor": "PB",
      "x": 27.2,
      "z": -6.5,
      "type": "escalator",
      "label": "Escaleras Plaza Fuente / Chili's"
    },
    {
      "id": "pb_ne3",
      "floor": "PB",
      "x": 27.2,
      "z": -14.0,
      "type": "corridor"
    },
    {
      "id": "pb_gourmet_st",
      "floor": "PB",
      "x": 20.6,
      "z": -45.5,
      "type": "escalator",
      "label": "Escaleras Zona Gourmet (1N)"
    },
    {
      "id": "pb_gourmet_s",
      "floor": "PB",
      "x": 21.0,
      "z": -50.0,
      "type": "corridor"
    },
    {
      "id": "pb_gourmet_m",
      "floor": "PB",
      "x": 21.0,
      "z": -63.5,
      "type": "corridor"
    },
    {
      "id": "pb_gourmet_n",
      "floor": "PB",
      "x": 21.0,
      "z": -77.0,
      "type": "corridor"
    },
    {
      "id": "pb_n_walk_e",
      "floor": "PB",
      "x": 12.0,
      "z": -43.0,
      "type": "corridor"
    },
    {
      "id": "pb_n_walk_w",
      "floor": "PB",
      "x": -34.0,
      "z": -43.0,
      "type": "corridor"
    },
    {
      "id": "pb_laeu_link",
      "floor": "PB",
      "x": -34.0,
      "z": -53.0,
      "type": "corridor"
    },
    {
      "id": "pb_domo_e",
      "floor": "PB",
      "x": -8.5,
      "z": 12.8,
      "type": "escalator",
      "label": "Escaleras Domo Central"
    },
    {
      "id": "pb_domo_ne",
      "floor": "PB",
      "x": -11.5,
      "z": 5.0,
      "type": "corridor"
    },
    {
      "id": "pb_domo_n",
      "floor": "PB",
      "x": -17.3,
      "z": 2.5,
      "type": "corridor"
    },
    {
      "id": "pb_domo_nw",
      "floor": "PB",
      "x": -24.5,
      "z": 5.8,
      "type": "corridor"
    },
    {
      "id": "pb_domo_w",
      "floor": "PB",
      "x": -25.4,
      "z": 11.3,
      "type": "corridor"
    },
    {
      "id": "pb_domo_sw",
      "floor": "PB",
      "x": -23.0,
      "z": 19.8,
      "type": "corridor"
    },
    {
      "id": "pb_domo_s",
      "floor": "PB",
      "x": -16.8,
      "z": 23.2,
      "type": "corridor"
    },
    {
      "id": "pb_domo_se",
      "floor": "PB",
      "x": -9.5,
      "z": 19.8,
      "type": "corridor"
    },
    {
      "id": "pb_sw_link",
      "floor": "PB",
      "x": -31.5,
      "z": 11.3,
      "type": "corridor"
    },
    {
      "id": "pb_sw_mid",
      "floor": "PB",
      "x": -46.0,
      "z": 11.3,
      "type": "corridor"
    },
    {
      "id": "pb_sw_hub",
      "floor": "PB",
      "x": -57.2,
      "z": 11.3,
      "type": "corridor"
    },
    {
      "id": "pb_sw_esc",
      "floor": "PB",
      "x": -57.2,
      "z": 14.2,
      "type": "escalator",
      "label": "Escaleras Sur-Poniente"
    },
    {
      "id": "pb_sw_s",
      "floor": "PB",
      "x": -57.2,
      "z": 29.5,
      "type": "corridor"
    },
    {
      "id": "pb_sw_w",
      "floor": "PB",
      "x": -65.0,
      "z": 11.3,
      "type": "corridor"
    },
    {
      "id": "n2_e1",
      "floor": "N2",
      "x": 40.0,
      "z": 12.8,
      "type": "escalator",
      "label": "Escaleras Liverpool"
    },
    {
      "id": "n2_e2n",
      "floor": "N2",
      "x": 28.5,
      "z": 9.6,
      "type": "corridor"
    },
    {
      "id": "n2_e2s",
      "floor": "N2",
      "x": 28.5,
      "z": 17.2,
      "type": "corridor"
    },
    {
      "id": "n2_e2w",
      "floor": "N2",
      "x": 20.5,
      "z": 13.2,
      "type": "corridor"
    },
    {
      "id": "n2_e3",
      "floor": "N2",
      "x": 12.0,
      "z": 13.2,
      "type": "corridor"
    },
    {
      "id": "n2_e4",
      "floor": "N2",
      "x": 2.0,
      "z": 13.2,
      "type": "corridor"
    },
    {
      "id": "n2_ne0",
      "floor": "N2",
      "x": 34.2,
      "z": 9.6,
      "type": "corridor"
    },
    {
      "id": "n2_ne1",
      "floor": "N2",
      "x": 33.0,
      "z": 3.2,
      "type": "corridor"
    },
    {
      "id": "n2_ne2",
      "floor": "N2",
      "x": 27.2,
      "z": -6.5,
      "type": "escalator",
      "label": "Escaleras Plaza Fuente / Chili's"
    },
    {
      "id": "n2_gourmet_st",
      "floor": "N2",
      "x": 20.6,
      "z": -45.5,
      "type": "escalator",
      "label": "Escaleras Zona Gourmet (1N)"
    },
    {
      "id": "n2_gourmet_s",
      "floor": "N2",
      "x": 21.0,
      "z": -53.0,
      "type": "corridor"
    },
    {
      "id": "n2_gourmet_n",
      "floor": "N2",
      "x": 21.0,
      "z": -74.0,
      "type": "corridor"
    },
    {
      "id": "n2_domo_e",
      "floor": "N2",
      "x": -8.5,
      "z": 12.8,
      "type": "escalator",
      "label": "Escaleras Domo Central"
    },
    {
      "id": "n2_domo_ne",
      "floor": "N2",
      "x": -10.8,
      "z": 6.4,
      "type": "corridor"
    },
    {
      "id": "n2_domo_n",
      "floor": "N2",
      "x": -17.3,
      "z": 4.8,
      "type": "corridor"
    },
    {
      "id": "n2_domo_nw",
      "floor": "N2",
      "x": -25.2,
      "z": 7.4,
      "type": "corridor"
    },
    {
      "id": "n2_domo_w",
      "floor": "N2",
      "x": -26.2,
      "z": 12.8,
      "type": "corridor"
    },
    {
      "id": "n2_domo_sw",
      "floor": "N2",
      "x": -23.5,
      "z": 19.0,
      "type": "corridor"
    },
    {
      "id": "n2_domo_s",
      "floor": "N2",
      "x": -17.3,
      "z": 21.2,
      "type": "corridor"
    },
    {
      "id": "n2_domo_se",
      "floor": "N2",
      "x": -10.5,
      "z": 19.2,
      "type": "corridor"
    },
    {
      "id": "n2_w_spine0",
      "floor": "N2",
      "x": -30.5,
      "z": 6.4,
      "type": "corridor"
    },
    {
      "id": "n2_w_spine1",
      "floor": "N2",
      "x": -35.5,
      "z": 5.0,
      "type": "corridor"
    },
    {
      "id": "n2_w_spine2",
      "floor": "N2",
      "x": -46.5,
      "z": 5.0,
      "type": "corridor"
    },
    {
      "id": "n2_sw_hub",
      "floor": "N2",
      "x": -56.8,
      "z": 5.0,
      "type": "corridor"
    },
    {
      "id": "n2_sw_esc",
      "floor": "N2",
      "x": -56.8,
      "z": 14.0,
      "type": "escalator",
      "label": "Escaleras Sur-Poniente"
    },
    {
      "id": "n2_sw_s",
      "floor": "N2",
      "x": -56.8,
      "z": 31.5,
      "type": "corridor"
    },
    {
      "id": "n2_nw_0",
      "floor": "N2",
      "x": -57.2,
      "z": -2.0,
      "type": "corridor"
    },
    {
      "id": "n2_nw_1",
      "floor": "N2",
      "x": -58.2,
      "z": -10.5,
      "type": "corridor"
    },
    {
      "id": "n2_nw_2",
      "floor": "N2",
      "x": -58.4,
      "z": -19.5,
      "type": "corridor"
    },
    {
      "id": "n2_nw_top",
      "floor": "N2",
      "x": -58.5,
      "z": -27.5,
      "type": "corridor"
    },
    {
      "id": "n2_w_mid",
      "floor": "N2",
      "x": -70.0,
      "z": 5.0,
      "type": "corridor"
    },
    {
      "id": "n2_w_e",
      "floor": "N2",
      "x": -75.8,
      "z": 4.4,
      "type": "corridor"
    },
    {
      "id": "n2_w_n",
      "floor": "N2",
      "x": -82.8,
      "z": 0.8,
      "type": "corridor"
    },
    {
      "id": "n2_w_nw",
      "floor": "N2",
      "x": -90.4,
      "z": 0.4,
      "type": "corridor"
    },
    {
      "id": "n2_w_s",
      "floor": "N2",
      "x": -83.8,
      "z": 8.6,
      "type": "corridor"
    },
    {
      "id": "n2_w_sw",
      "floor": "N2",
      "x": -90.4,
      "z": 8.0,
      "type": "corridor"
    },
    {
      "id": "n2_cine_esc",
      "floor": "N2",
      "x": -91.4,
      "z": 4.2,
      "type": "escalator",
      "label": "Escaleras Cinépolis / Poniente"
    },
    {
      "id": "n3_e1",
      "floor": "N3",
      "x": 40.0,
      "z": 12.8,
      "type": "escalator",
      "label": "Escaleras Liverpool"
    },
    {
      "id": "n3_e2n",
      "floor": "N3",
      "x": 28.5,
      "z": 9.6,
      "type": "corridor"
    },
    {
      "id": "n3_e2s",
      "floor": "N3",
      "x": 28.5,
      "z": 17.2,
      "type": "corridor"
    },
    {
      "id": "n3_e2w",
      "floor": "N3",
      "x": 20.5,
      "z": 13.2,
      "type": "corridor"
    },
    {
      "id": "n3_e3",
      "floor": "N3",
      "x": 14.2,
      "z": 13.2,
      "type": "corridor"
    },
    {
      "id": "n3_e4",
      "floor": "N3",
      "x": 2.0,
      "z": 13.2,
      "type": "corridor"
    },
    {
      "id": "n3_ne0",
      "floor": "N3",
      "x": 34.2,
      "z": 9.6,
      "type": "corridor"
    },
    {
      "id": "n3_ne1",
      "floor": "N3",
      "x": 33.0,
      "z": 3.2,
      "type": "corridor"
    },
    {
      "id": "n3_ne2",
      "floor": "N3",
      "x": 27.2,
      "z": -6.5,
      "type": "escalator",
      "label": "Escaleras Plaza Fuente / Chili's"
    },
    {
      "id": "n3_fc_in",
      "floor": "N3",
      "x": 18.8,
      "z": 13.2,
      "type": "corridor"
    },
    {
      "id": "n3_fc_top",
      "floor": "N3",
      "x": 18.8,
      "z": 20.2,
      "type": "corridor"
    },
    {
      "id": "n3_fc_mid",
      "floor": "N3",
      "x": 18.8,
      "z": 27.2,
      "type": "corridor"
    },
    {
      "id": "n3_fc_bot",
      "floor": "N3",
      "x": 18.8,
      "z": 35.5,
      "type": "corridor"
    },
    {
      "id": "n3_fc_w",
      "floor": "N3",
      "x": 14.2,
      "z": 27.2,
      "type": "corridor"
    },
    {
      "id": "n3_fc_e",
      "floor": "N3",
      "x": 23.4,
      "z": 27.2,
      "type": "corridor"
    },
    {
      "id": "n3_domo_e",
      "floor": "N3",
      "x": -8.5,
      "z": 12.8,
      "type": "escalator",
      "label": "Escaleras Domo Central"
    },
    {
      "id": "n3_domo_ne",
      "floor": "N3",
      "x": -10.8,
      "z": 6.4,
      "type": "corridor"
    },
    {
      "id": "n3_domo_n",
      "floor": "N3",
      "x": -17.3,
      "z": 4.8,
      "type": "corridor"
    },
    {
      "id": "n3_domo_nw",
      "floor": "N3",
      "x": -23.8,
      "z": 6.4,
      "type": "corridor"
    },
    {
      "id": "n3_domo_w",
      "floor": "N3",
      "x": -26.2,
      "z": 12.8,
      "type": "corridor"
    },
    {
      "id": "n3_domo_sw",
      "floor": "N3",
      "x": -23.5,
      "z": 19.0,
      "type": "corridor"
    },
    {
      "id": "n3_domo_s",
      "floor": "N3",
      "x": -17.3,
      "z": 21.2,
      "type": "corridor"
    },
    {
      "id": "n3_domo_se",
      "floor": "N3",
      "x": -10.5,
      "z": 19.2,
      "type": "corridor"
    },
    {
      "id": "n3_w_spine1",
      "floor": "N3",
      "x": -34.0,
      "z": 4.8,
      "type": "corridor"
    },
    {
      "id": "n3_w_spine2",
      "floor": "N3",
      "x": -46.5,
      "z": 4.8,
      "type": "corridor"
    },
    {
      "id": "n3_sw_hub",
      "floor": "N3",
      "x": -56.8,
      "z": 4.8,
      "type": "corridor"
    },
    {
      "id": "n3_sw_esc",
      "floor": "N3",
      "x": -56.8,
      "z": 13.2,
      "type": "escalator",
      "label": "Escaleras Sur-Poniente"
    },
    {
      "id": "n3_sw_wn",
      "floor": "N3",
      "x": -61.0,
      "z": 15.0,
      "type": "corridor"
    },
    {
      "id": "n3_sw_w",
      "floor": "N3",
      "x": -61.0,
      "z": 23.0,
      "type": "corridor"
    },
    {
      "id": "n3_sw_ws",
      "floor": "N3",
      "x": -61.0,
      "z": 31.2,
      "type": "corridor"
    },
    {
      "id": "n3_sw_en",
      "floor": "N3",
      "x": -52.6,
      "z": 15.0,
      "type": "corridor"
    },
    {
      "id": "n3_sw_e",
      "floor": "N3",
      "x": -52.6,
      "z": 23.0,
      "type": "corridor"
    },
    {
      "id": "n3_sw_es",
      "floor": "N3",
      "x": -52.6,
      "z": 31.2,
      "type": "corridor"
    },
    {
      "id": "n3_sw_s",
      "floor": "N3",
      "x": -56.8,
      "z": 33.5,
      "type": "corridor"
    },
    {
      "id": "n3_w_mid",
      "floor": "N3",
      "x": -70.0,
      "z": 4.8,
      "type": "corridor"
    },
    {
      "id": "n3_w_e",
      "floor": "N3",
      "x": -75.8,
      "z": 4.4,
      "type": "corridor"
    },
    {
      "id": "n3_w_n",
      "floor": "N3",
      "x": -83.8,
      "z": -0.2,
      "type": "corridor"
    },
    {
      "id": "n3_w_nw",
      "floor": "N3",
      "x": -90.4,
      "z": 0.4,
      "type": "corridor"
    },
    {
      "id": "n3_w_s",
      "floor": "N3",
      "x": -83.8,
      "z": 8.6,
      "type": "corridor"
    },
    {
      "id": "n3_w_sw",
      "floor": "N3",
      "x": -90.4,
      "z": 8.0,
      "type": "corridor"
    },
    {
      "id": "n3_cine_esc",
      "floor": "N3",
      "x": -91.4,
      "z": 4.2,
      "type": "escalator",
      "label": "Escaleras Cinépolis / Poniente"
    },
    {
      "id": "n3_cine_in",
      "floor": "N3",
      "x": -94.2,
      "z": 4.2,
      "type": "corridor"
    }
  ],
  "navEdges": [
    [
      "ent_sanzio",
      "pb_e1"
    ],
    [
      "pb_e1",
      "pb_e2"
    ],
    [
      "pb_e2",
      "pb_e3"
    ],
    [
      "pb_e3",
      "pb_e4"
    ],
    [
      "pb_e2",
      "pb_ne1"
    ],
    [
      "pb_ne1",
      "pb_ne2"
    ],
    [
      "pb_ne2",
      "pb_ne3"
    ],
    [
      "pb_ne3",
      "ent_fuente"
    ],
    [
      "ent_fuente",
      "pb_gourmet_st"
    ],
    [
      "pb_gourmet_st",
      "pb_gourmet_s"
    ],
    [
      "pb_gourmet_s",
      "pb_gourmet_m"
    ],
    [
      "pb_gourmet_m",
      "pb_gourmet_n"
    ],
    [
      "ent_fuente",
      "pb_n_walk_e"
    ],
    [
      "pb_n_walk_e",
      "pb_n_walk_w"
    ],
    [
      "pb_n_walk_w",
      "pb_laeu_link"
    ],
    [
      "pb_e4",
      "pb_domo_e"
    ],
    [
      "pb_domo_e",
      "pb_domo_ne"
    ],
    [
      "pb_domo_ne",
      "pb_domo_n"
    ],
    [
      "pb_domo_n",
      "pb_domo_nw"
    ],
    [
      "pb_domo_nw",
      "pb_domo_w"
    ],
    [
      "pb_domo_w",
      "pb_domo_sw"
    ],
    [
      "pb_domo_sw",
      "pb_domo_s"
    ],
    [
      "pb_domo_s",
      "pb_domo_se"
    ],
    [
      "pb_domo_se",
      "pb_domo_e"
    ],
    [
      "pb_domo_s",
      "ent_sur"
    ],
    [
      "pb_domo_w",
      "pb_sw_link"
    ],
    [
      "pb_sw_link",
      "pb_sw_mid"
    ],
    [
      "pb_sw_mid",
      "pb_sw_hub"
    ],
    [
      "pb_sw_hub",
      "pb_sw_w"
    ],
    [
      "pb_sw_hub",
      "pb_sw_esc"
    ],
    [
      "pb_sw_esc",
      "pb_sw_s"
    ],
    [
      "pb_sw_s",
      "ent_sw"
    ],
    [
      "n2_e1",
      "n2_ne0"
    ],
    [
      "n2_ne0",
      "n2_e2n"
    ],
    [
      "n2_ne0",
      "n2_ne1"
    ],
    [
      "n2_ne1",
      "n2_ne2"
    ],
    [
      "n2_e1",
      "n2_e2s"
    ],
    [
      "n2_e2n",
      "n2_e2w"
    ],
    [
      "n2_e2s",
      "n2_e2w"
    ],
    [
      "n2_e2w",
      "n2_e3"
    ],
    [
      "n2_e3",
      "n2_e4"
    ],
    [
      "n2_e4",
      "n2_domo_e"
    ],
    [
      "n2_gourmet_st",
      "n2_gourmet_s"
    ],
    [
      "n2_gourmet_s",
      "n2_gourmet_n"
    ],
    [
      "n2_domo_e",
      "n2_domo_ne"
    ],
    [
      "n2_domo_ne",
      "n2_domo_n"
    ],
    [
      "n2_domo_n",
      "n2_domo_nw"
    ],
    [
      "n2_domo_nw",
      "n2_domo_w"
    ],
    [
      "n2_domo_w",
      "n2_domo_sw"
    ],
    [
      "n2_domo_sw",
      "n2_domo_s"
    ],
    [
      "n2_domo_s",
      "n2_domo_se"
    ],
    [
      "n2_domo_se",
      "n2_domo_e"
    ],
    [
      "n2_domo_nw",
      "n2_w_spine0"
    ],
    [
      "n2_w_spine0",
      "n2_w_spine1"
    ],
    [
      "n2_w_spine1",
      "n2_w_spine2"
    ],
    [
      "n2_w_spine2",
      "n2_sw_hub"
    ],
    [
      "n2_sw_hub",
      "n2_sw_esc"
    ],
    [
      "n2_sw_esc",
      "n2_sw_s"
    ],
    [
      "n2_sw_hub",
      "n2_nw_0"
    ],
    [
      "n2_nw_0",
      "n2_nw_1"
    ],
    [
      "n2_nw_1",
      "n2_nw_2"
    ],
    [
      "n2_nw_2",
      "n2_nw_top"
    ],
    [
      "n2_sw_hub",
      "n2_w_mid"
    ],
    [
      "n2_w_mid",
      "n2_w_e"
    ],
    [
      "n2_w_e",
      "n2_w_n"
    ],
    [
      "n2_w_e",
      "n2_w_s"
    ],
    [
      "n2_w_n",
      "n2_w_nw"
    ],
    [
      "n2_w_nw",
      "n2_cine_esc"
    ],
    [
      "n2_w_s",
      "n2_w_sw"
    ],
    [
      "n2_w_sw",
      "n2_cine_esc"
    ],
    [
      "n3_e1",
      "n3_ne0"
    ],
    [
      "n3_ne0",
      "n3_e2n"
    ],
    [
      "n3_ne0",
      "n3_ne1"
    ],
    [
      "n3_ne1",
      "n3_ne2"
    ],
    [
      "n3_e1",
      "n3_e2s"
    ],
    [
      "n3_e2n",
      "n3_e2w"
    ],
    [
      "n3_e2s",
      "n3_e2w"
    ],
    [
      "n3_e2w",
      "n3_fc_in"
    ],
    [
      "n3_fc_in",
      "n3_e3"
    ],
    [
      "n3_e3",
      "n3_e4"
    ],
    [
      "n3_e4",
      "n3_domo_e"
    ],
    [
      "n3_fc_in",
      "n3_fc_top"
    ],
    [
      "n3_fc_top",
      "n3_fc_mid"
    ],
    [
      "n3_fc_mid",
      "n3_fc_bot"
    ],
    [
      "n3_fc_mid",
      "n3_fc_w"
    ],
    [
      "n3_fc_mid",
      "n3_fc_e"
    ],
    [
      "n3_fc_top",
      "n3_fc_w"
    ],
    [
      "n3_fc_top",
      "n3_fc_e"
    ],
    [
      "n3_domo_e",
      "n3_domo_ne"
    ],
    [
      "n3_domo_ne",
      "n3_domo_n"
    ],
    [
      "n3_domo_n",
      "n3_domo_nw"
    ],
    [
      "n3_domo_nw",
      "n3_domo_w"
    ],
    [
      "n3_domo_w",
      "n3_domo_sw"
    ],
    [
      "n3_domo_sw",
      "n3_domo_s"
    ],
    [
      "n3_domo_s",
      "n3_domo_se"
    ],
    [
      "n3_domo_se",
      "n3_domo_e"
    ],
    [
      "n3_domo_nw",
      "n3_w_spine1"
    ],
    [
      "n3_w_spine1",
      "n3_w_spine2"
    ],
    [
      "n3_w_spine2",
      "n3_sw_hub"
    ],
    [
      "n3_sw_hub",
      "n3_sw_esc"
    ],
    [
      "n3_sw_esc",
      "n3_sw_wn"
    ],
    [
      "n3_sw_wn",
      "n3_sw_w"
    ],
    [
      "n3_sw_w",
      "n3_sw_ws"
    ],
    [
      "n3_sw_ws",
      "n3_sw_s"
    ],
    [
      "n3_sw_esc",
      "n3_sw_en"
    ],
    [
      "n3_sw_en",
      "n3_sw_e"
    ],
    [
      "n3_sw_e",
      "n3_sw_es"
    ],
    [
      "n3_sw_es",
      "n3_sw_s"
    ],
    [
      "n3_sw_hub",
      "n3_w_mid"
    ],
    [
      "n3_w_mid",
      "n3_w_e"
    ],
    [
      "n3_w_e",
      "n3_w_n"
    ],
    [
      "n3_w_e",
      "n3_w_s"
    ],
    [
      "n3_w_n",
      "n3_w_nw"
    ],
    [
      "n3_w_nw",
      "n3_cine_esc"
    ],
    [
      "n3_w_s",
      "n3_w_sw"
    ],
    [
      "n3_w_sw",
      "n3_cine_esc"
    ],
    [
      "n3_cine_esc",
      "n3_cine_in"
    ],
    [
      "pb_e1",
      "n2_e1"
    ],
    [
      "n2_e1",
      "n3_e1"
    ],
    [
      "pb_ne2",
      "n2_ne2"
    ],
    [
      "n2_ne2",
      "n3_ne2"
    ],
    [
      "pb_domo_e",
      "n2_domo_e"
    ],
    [
      "n2_domo_e",
      "n3_domo_e"
    ],
    [
      "pb_sw_esc",
      "n2_sw_esc"
    ],
    [
      "n2_sw_esc",
      "n3_sw_esc"
    ],
    [
      "n2_cine_esc",
      "n3_cine_esc"
    ],
    [
      "pb_gourmet_st",
      "n2_gourmet_st"
    ]
  ],
  "amenities": [
    {
      "id": "wc_pb_ne",
      "floor": "PB",
      "type": "wc",
      "x": 27.2,
      "z": -16.5,
      "label": "Sanitarios Plaza Fuente (PB)"
    },
    {
      "id": "wc_pb_domo",
      "floor": "PB",
      "type": "wc",
      "x": -27.5,
      "z": 3.2,
      "label": "Sanitarios Domo Central (PB)"
    },
    {
      "id": "info_pb",
      "floor": "PB",
      "type": "info",
      "x": -17.3,
      "z": 25.8,
      "label": "Módulo de Información · Domo Central"
    },
    {
      "id": "wc_n2_nw",
      "floor": "N2",
      "type": "wc",
      "x": -58.5,
      "z": -28.0,
      "label": "Sanitarios Ala Norponiente (1N)"
    },
    {
      "id": "wc_n2_ne",
      "floor": "N2",
      "type": "wc",
      "x": 27.5,
      "z": -10.5,
      "label": "Sanitarios Chili's / Oriente (1N)"
    },
    {
      "id": "wc_n3_fc",
      "floor": "N3",
      "type": "wc",
      "x": 18.8,
      "z": 38.5,
      "label": "Sanitarios Food Court (2N)"
    },
    {
      "id": "wc_n3_cine",
      "floor": "N3",
      "type": "wc",
      "x": -89.0,
      "z": -2.5,
      "label": "Sanitarios Cinépolis (2N)"
    }
  ],
  "stores": [
    {
      "id": "GDL-001",
      "wpId": 2277,
      "slug": "zolar-eyewear",
      "name": "Zolar Eyewear",
      "category": "Moda",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "I-24",
      "officialSource": "Catálogo FUNO 2026 (plano SVG)",
      "zone": "Ala Norponiente · Bancos y Moda",
      "x": -94.08,
      "z": -3.81,
      "w": 1.83,
      "d": 9.69,
      "h": 3.7,
      "facing": "S",
      "entryX": -92.16,
      "entryZ": 0.96,
      "labelU": 0.5,
      "labelV": 0.475,
      "labelRadius": 0.86,
      "exterior": false,
      "poly": [
        [
          -0.24,
          4.6
        ],
        [
          0.92,
          4.37
        ],
        [
          0.8,
          -4.84
        ],
        [
          -0.91,
          -4.84
        ],
        [
          -0.79,
          4.85
        ]
      ],
      "desc": "Boutique de moda y tendencias en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-002",
      "wpId": 2275,
      "slug": "zingara",
      "name": "Zingara",
      "category": "Moda",
      "floor": "PB",
      "floors": [
        "PB"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "A-06",
      "officialSource": "Sitio Oficial Zingara (Loc. A-6)",
      "zone": "Pasillo Sur-Oriente",
      "x": 9.14,
      "z": 21.25,
      "w": 1.9,
      "d": 8.99,
      "h": 3.7,
      "facing": "N",
      "entryX": 10.96,
      "entryZ": 15.76,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 0.89,
      "exterior": false,
      "poly": [
        [
          -0.84,
          4.49
        ],
        [
          0.95,
          4.49
        ],
        [
          0.83,
          -4.5
        ],
        [
          -0.96,
          -4.5
        ]
      ],
      "desc": "Boutique de moda y tendencias en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-003",
      "wpId": 2273,
      "slug": "zara",
      "name": "Zara",
      "category": "Moda",
      "floor": "PB",
      "floors": [
        "PB",
        "N2"
      ],
      "multiLevel": true,
      "threeLevels": false,
      "priority": 1,
      "officialLocal": "SANC-02 / S-04",
      "officialSource": "Plano Oficial SVG + OSM GPS",
      "zone": "Ala Sur-Poniente · Moda",
      "x": -46.6,
      "z": 30.76,
      "w": 16.55,
      "d": 18.47,
      "h": 4.8,
      "facing": "W",
      "entryX": -55.75,
      "entryZ": 36.72,
      "labelU": 0.561,
      "labelV": 0.586,
      "labelRadius": 5.94,
      "exterior": false,
      "poly": [
        [
          -8.28,
          -4.37
        ],
        [
          -8.15,
          5.56
        ],
        [
          7.22,
          9.24
        ],
        [
          7.41,
          -5.45
        ],
        [
          8.27,
          -4.82
        ],
        [
          8.21,
          -9.21
        ],
        [
          1.73,
          -9.23
        ],
        [
          1.8,
          -4.34
        ]
      ],
      "desc": "Boutique de moda y tendencias en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs",
      "polyByFloor": {
        "PB": {
          "x": -46.6,
          "z": 30.76,
          "w": 16.55,
          "d": 18.47,
          "entryX": -55.75,
          "entryZ": 36.72,
          "facing": "W",
          "labelU": 0.561,
          "labelV": 0.586,
          "labelRadius": 5.94,
          "poly": [
            [
              -8.28,
              -4.37
            ],
            [
              -8.15,
              5.56
            ],
            [
              7.22,
              9.24
            ],
            [
              7.41,
              -5.45
            ],
            [
              8.27,
              -4.82
            ],
            [
              8.21,
              -9.21
            ],
            [
              1.73,
              -9.23
            ],
            [
              1.8,
              -4.34
            ]
          ]
        },
        "N2": {
          "x": -85.4,
          "z": 22.59,
          "w": 18.51,
          "d": 25.4,
          "entryX": -89.78,
          "entryZ": 8.89,
          "facing": "N",
          "labelU": 0.495,
          "labelV": 0.637,
          "labelRadius": 9.05,
          "poly": [
            [
              8.93,
              -12.67
            ],
            [
              -4.14,
              -12.7
            ],
            [
              -4.02,
              -4.78
            ],
            [
              -9.26,
              -4.79
            ],
            [
              -9.03,
              12.68
            ],
            [
              9.26,
              12.7
            ]
          ]
        }
      }
    },
    {
      "id": "GDL-004",
      "wpId": 2271,
      "slug": "yves-rocher",
      "name": "Yves Rocher",
      "category": "Salud y Belleza",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "G-12",
      "officialSource": "Plano Oficial SVG + INEGI 2026",
      "zone": "Domo Central",
      "x": -31.92,
      "z": 16.86,
      "w": 10.44,
      "d": 3.08,
      "h": 3.7,
      "facing": "E",
      "entryX": -27.28,
      "entryZ": 14.34,
      "labelU": 0.18,
      "labelV": 0.447,
      "labelRadius": 1.38,
      "exterior": false,
      "poly": [
        [
          -5.22,
          -1.54
        ],
        [
          -5.17,
          1.54
        ],
        [
          5.22,
          0.25
        ],
        [
          4.19,
          -1.52
        ]
      ],
      "desc": "Cosméticos, cuidado personal y bienestar en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-005",
      "wpId": 2269,
      "slug": "yak",
      "name": "Yak",
      "category": "Entretenimiento",
      "floor": "N3",
      "floors": [
        "N3"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 1,
      "officialLocal": "SAC-03 (Subancla 3)",
      "officialSource": "Plano Oficial SVG + INEGI 2026",
      "zone": "Pasillo Oriente · Liverpool",
      "x": -4.8,
      "z": -15.39,
      "w": 18.74,
      "d": 46.54,
      "h": 4.8,
      "facing": "S",
      "entryX": -9.74,
      "entryZ": 4.97,
      "labelU": 0.495,
      "labelV": 0.255,
      "labelRadius": 9.12,
      "exterior": false,
      "poly": [
        [
          8.86,
          -23.24
        ],
        [
          -9.37,
          -23.27
        ],
        [
          -9.07,
          0.45
        ],
        [
          -1.93,
          0.47
        ],
        [
          -1.71,
          18.16
        ],
        [
          -3.74,
          20.28
        ],
        [
          -2.96,
          21.32
        ],
        [
          -1.82,
          23.25
        ],
        [
          4.86,
          23.27
        ],
        [
          4.78,
          16.56
        ],
        [
          9.37,
          16.56
        ]
      ],
      "desc": "Cine, entretenimiento familiar o librería en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-006",
      "wpId": 2266,
      "slug": "xnikers",
      "name": "Xnickers",
      "category": "Zapaterías",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "F-03",
      "officialSource": "Catálogo FUNO 2026 (plano SVG)",
      "zone": "Domo Central",
      "x": -1.35,
      "z": 23.09,
      "w": 2.44,
      "d": 7.97,
      "h": 3.7,
      "facing": "N",
      "entryX": 0.76,
      "entryZ": 18.11,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 1.17,
      "exterior": false,
      "poly": [
        [
          -1.12,
          3.98
        ],
        [
          1.22,
          3.99
        ],
        [
          1.12,
          -3.98
        ],
        [
          -1.22,
          -3.99
        ]
      ],
      "desc": "Zapatería y marroquinería en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-007",
      "wpId": 2264,
      "slug": "womensecret",
      "name": "Women’secret",
      "category": "Moda",
      "floor": "N3",
      "floors": [
        "N3"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "N-12 / N-13",
      "officialSource": "Plano Oficial SVG (galeriasgdl.mx)",
      "zone": "Domo Central",
      "x": -21.95,
      "z": 27.74,
      "w": 6.48,
      "d": 8.88,
      "h": 3.7,
      "facing": "N",
      "entryX": -18.01,
      "entryZ": 23.36,
      "labelU": 0.564,
      "labelV": 0.641,
      "labelRadius": 2.7,
      "exterior": false,
      "poly": [
        [
          2.0,
          -3.66
        ],
        [
          -0.29,
          -4.44
        ],
        [
          -3.24,
          3.24
        ],
        [
          -1.18,
          3.81
        ],
        [
          3.24,
          4.44
        ],
        [
          3.13,
          -3.49
        ]
      ],
      "desc": "Boutique de moda y tendencias en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-008",
      "wpId": 2262,
      "slug": "vittorio-forti",
      "name": "Vittorio Forti",
      "category": "Moda",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "K-16",
      "officialSource": "Plano Oficial SVG + INEGI 2026",
      "zone": "Pasillo Oriente · Liverpool",
      "x": -4.29,
      "z": 4.6,
      "w": 5.59,
      "d": 12.32,
      "h": 3.7,
      "facing": "W",
      "entryX": -8.16,
      "entryZ": 6.11,
      "labelU": 0.569,
      "labelV": 0.656,
      "labelRadius": 2.25,
      "exterior": false,
      "poly": [
        [
          2.79,
          6.16
        ],
        [
          2.63,
          -6.15
        ],
        [
          -0.61,
          -6.16
        ],
        [
          -0.55,
          -1.05
        ],
        [
          -2.8,
          1.29
        ],
        [
          -1.68,
          2.86
        ],
        [
          -0.76,
          4.5
        ],
        [
          -0.17,
          6.16
        ]
      ],
      "desc": "Boutique de moda y tendencias en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-009",
      "wpId": 2555,
      "slug": "virtuality-world",
      "name": "Virtuality World",
      "category": "Entretenimiento",
      "floor": "N3",
      "floors": [
        "N3"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "U-08",
      "officialSource": "Plano Oficial SVG (Entretenimiento 2N)",
      "zone": "Ala Sur-Poniente · Hogar y Entretenimiento (2N)",
      "x": -69.17,
      "z": 31.14,
      "w": 13.52,
      "d": 1.63,
      "h": 3.7,
      "facing": "E",
      "entryX": -61.43,
      "entryZ": 31.27,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 0.8,
      "exterior": false,
      "poly": [
        [
          -6.74,
          0.79
        ],
        [
          6.75,
          0.82
        ],
        [
          6.73,
          -0.78
        ],
        [
          -6.76,
          -0.81
        ]
      ],
      "desc": "Cine, entretenimiento familiar o librería en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-010",
      "wpId": 2260,
      "slug": "vimar-laser",
      "name": "Vimar Laser",
      "category": "Salud y Belleza",
      "floor": "N3",
      "floors": [
        "N3"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "R-02",
      "officialSource": "Catálogo FUNO 2026 (plano SVG)",
      "zone": "Pasillo Oriente · Liverpool",
      "x": 35.17,
      "z": 2.22,
      "w": 2.08,
      "d": 4.03,
      "h": 3.7,
      "facing": "W",
      "entryX": 33.17,
      "entryZ": 3.22,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 1.01,
      "exterior": false,
      "poly": [
        [
          -0.99,
          2.01
        ],
        [
          1.04,
          2.01
        ],
        [
          0.99,
          -2.01
        ],
        [
          -1.04,
          -2.01
        ]
      ],
      "desc": "Cosméticos, cuidado personal y bienestar en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-011",
      "wpId": 2256,
      "slug": "victorias-secret",
      "name": "Victoria’s Secret",
      "category": "Moda",
      "floor": "PB",
      "floors": [
        "PB"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 2,
      "officialLocal": "B-06",
      "officialSource": "Plano Oficial SVG (Domo Central)",
      "zone": "Domo Central",
      "x": -32.0,
      "z": 13.8,
      "w": 11.47,
      "d": 4.18,
      "h": 4.2,
      "facing": "E",
      "entryX": -26.86,
      "entryZ": 11.31,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 2.08,
      "exterior": false,
      "poly": [
        [
          5.02,
          0.65
        ],
        [
          4.22,
          -2.07
        ],
        [
          -5.73,
          -2.09
        ],
        [
          -5.68,
          2.07
        ],
        [
          5.74,
          2.09
        ]
      ],
      "desc": "Boutique de moda y tendencias en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-012",
      "wpId": 2254,
      "slug": "vans",
      "name": "Vans",
      "category": "Deportes",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 2,
      "officialLocal": "F-0",
      "officialSource": "Plano Oficial SVG + INEGI 2026",
      "zone": "Domo Central",
      "x": -14.66,
      "z": 29.11,
      "w": 4.74,
      "d": 10.57,
      "h": 4.2,
      "facing": "N",
      "entryX": -17.37,
      "entryZ": 22.76,
      "labelU": 0.5,
      "labelV": 0.505,
      "labelRadius": 2.3,
      "exterior": false,
      "poly": [
        [
          -2.24,
          5.12
        ],
        [
          1.02,
          5.29
        ],
        [
          2.36,
          5.03
        ],
        [
          2.24,
          -5.01
        ],
        [
          0.94,
          -4.91
        ],
        [
          -0.63,
          -4.98
        ],
        [
          -2.37,
          -5.28
        ]
      ],
      "desc": "Tienda deportiva, calzado atlético o fitness en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-013",
      "wpId": 2252,
      "slug": "ulta-beauty",
      "name": "Ulta Beauty",
      "category": "Salud y Belleza",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 2,
      "officialLocal": "T-05 (frente H&M)",
      "officialSource": "Players of Life (frente a H&M) + SVG",
      "zone": "Ala Sur-Poniente · Moda",
      "x": -62.83,
      "z": 28.61,
      "w": 5.67,
      "d": 4.01,
      "h": 4.2,
      "facing": "E",
      "entryX": -58.99,
      "entryZ": 31.06,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 2.0,
      "exterior": false,
      "poly": [
        [
          -2.78,
          1.99
        ],
        [
          2.84,
          2.0
        ],
        [
          2.79,
          -2.0
        ],
        [
          -2.84,
          -2.01
        ]
      ],
      "desc": "Cosméticos, cuidado personal y bienestar en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-014",
      "wpId": 2250,
      "slug": "trender",
      "name": "Trender",
      "category": "Zapaterías",
      "floor": "PB",
      "floors": [
        "PB"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "A-10",
      "officialSource": "Plano Oficial SVG + INEGI 2026",
      "zone": "Pasillo Sur-Oriente",
      "x": 19.55,
      "z": 21.27,
      "w": 1.9,
      "d": 8.99,
      "h": 3.7,
      "facing": "N",
      "entryX": 17.68,
      "entryZ": 15.77,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 0.89,
      "exterior": false,
      "poly": [
        [
          -0.84,
          4.49
        ],
        [
          0.95,
          4.5
        ],
        [
          0.84,
          -4.49
        ],
        [
          -0.95,
          -4.5
        ]
      ],
      "desc": "Zapatería y marroquinería en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-015",
      "wpId": 2248,
      "slug": "tous",
      "name": "Tous",
      "category": "Joyería y Óptica",
      "floor": "PB",
      "floors": [
        "PB"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "A-19",
      "officialSource": "Sitio Oficial Tous + INEGI 2026",
      "zone": "Pasillo Sur-Oriente",
      "x": 40.62,
      "z": 21.32,
      "w": 2.58,
      "d": 8.99,
      "h": 3.7,
      "facing": "N",
      "entryX": 39.69,
      "entryZ": 15.82,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 1.23,
      "exterior": false,
      "poly": [
        [
          -1.18,
          4.49
        ],
        [
          1.29,
          4.49
        ],
        [
          1.18,
          -4.5
        ],
        [
          -1.29,
          -4.5
        ]
      ],
      "desc": "Joyería fina, relojería u óptica en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-016",
      "wpId": 2246,
      "slug": "tommy-hilfiger",
      "name": "Tommy Hilfiger",
      "category": "Moda",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 2,
      "officialLocal": "I-20 / I-21",
      "officialSource": "Directorio Público Tommy (Loc. I20-I21)",
      "zone": "Ala Norponiente · Bancos y Moda",
      "x": -85.26,
      "z": -4.05,
      "w": 4.34,
      "d": 9.16,
      "h": 4.2,
      "facing": "S",
      "entryX": -82.08,
      "entryZ": 0.8,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 2.11,
      "exterior": false,
      "poly": [
        [
          -2.05,
          4.56
        ],
        [
          2.17,
          4.57
        ],
        [
          2.06,
          -4.57
        ],
        [
          -2.17,
          -4.58
        ]
      ],
      "desc": "Boutique de moda y tendencias en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-017",
      "wpId": 2244,
      "slug": "todo-moda",
      "name": "Todo Moda",
      "category": "Moda",
      "floor": "N3",
      "floors": [
        "N3"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "M-02",
      "officialSource": "Plano Oficial SVG (galeriasgdl.mx)",
      "zone": "Pasillo Oriente · Liverpool",
      "x": 40.41,
      "z": 25.46,
      "w": 1.95,
      "d": 11.49,
      "h": 3.7,
      "facing": "N",
      "entryX": 39.63,
      "entryZ": 18.72,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 0.9,
      "exterior": false,
      "poly": [
        [
          -0.83,
          5.74
        ],
        [
          0.97,
          5.75
        ],
        [
          0.83,
          -5.74
        ],
        [
          -0.98,
          -5.74
        ]
      ],
      "desc": "Boutique de moda y tendencias en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-018",
      "wpId": 2242,
      "slug": "timberland",
      "name": "Timberland",
      "category": "Zapaterías",
      "floor": "PB",
      "floors": [
        "PB"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 2,
      "officialLocal": "S-01",
      "officialSource": "Plano Oficial SVG + INEGI 2026",
      "zone": "Ala Sur-Poniente · Moda",
      "x": -46.76,
      "z": 13.77,
      "w": 16.61,
      "d": 4.17,
      "h": 4.2,
      "facing": "W",
      "entryX": -56.03,
      "entryZ": 14.34,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 2.07,
      "exterior": false,
      "poly": [
        [
          -8.25,
          2.04
        ],
        [
          8.3,
          2.08
        ],
        [
          8.25,
          -2.05
        ],
        [
          -8.31,
          -2.09
        ]
      ],
      "desc": "Zapatería y marroquinería en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-019",
      "wpId": 2239,
      "slug": "the-italian-coffee",
      "name": "The Italian Coffee",
      "category": "Restaurantes",
      "floor": "N3",
      "floors": [
        "N3"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "Q-01_Q-02",
      "officialSource": "Plano Oficial SVG (galeriasgdl.mx)",
      "zone": "Pasillo Oriente · Liverpool",
      "x": 23.15,
      "z": 5.2,
      "w": 4.53,
      "d": 5.44,
      "h": 3.7,
      "facing": "E",
      "entryX": 25.37,
      "entryZ": 7.12,
      "labelU": 0.538,
      "labelV": 0.406,
      "labelRadius": 1.93,
      "exterior": false,
      "poly": [
        [
          -1.87,
          -2.72
        ],
        [
          -1.84,
          -0.01
        ],
        [
          -2.26,
          -0.01
        ],
        [
          -2.23,
          2.71
        ],
        [
          0.15,
          2.72
        ],
        [
          1.8,
          0.89
        ],
        [
          2.27,
          -0.9
        ],
        [
          2.12,
          -2.26
        ],
        [
          1.97,
          -2.7
        ]
      ],
      "desc": "Restaurante, café o concepto gastronómico en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 12:00 a 23:00 hrs"
    },
    {
      "id": "GDL-020",
      "wpId": 2236,
      "slug": "the-happy-fish-taco",
      "name": "The Happy Fish Taco",
      "category": "Restaurantes",
      "floor": "N3",
      "floors": [
        "N3"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "FF-17",
      "officialSource": "Plano Oficial SVG (Food Court 2N)",
      "zone": "Food Court · 2N (3er Piso)",
      "x": 10.08,
      "z": 26.09,
      "w": 6.69,
      "d": 1.2,
      "h": 3.7,
      "facing": "E",
      "entryX": 13.67,
      "entryZ": 26.91,
      "labelU": 0.471,
      "labelV": 0.501,
      "labelRadius": 0.54,
      "exterior": false,
      "poly": [
        [
          -3.32,
          -0.54
        ],
        [
          -3.34,
          0.53
        ],
        [
          2.54,
          0.55
        ],
        [
          3.35,
          -0.53
        ]
      ],
      "desc": "Restaurante, café o concepto gastronómico en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 12:00 a 23:00 hrs"
    },
    {
      "id": "GDL-021",
      "wpId": 2234,
      "slug": "the-cheescake-factory",
      "name": "The Cheesecake Factory",
      "category": "Restaurantes",
      "floor": "PB",
      "floors": [
        "PB"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 2,
      "officialLocal": "IS3-1 / IS3-2",
      "officialSource": "Sitio Oficial + Plano SVG + INEGI",
      "zone": "Zona Gourmet Exterior (PB)",
      "x": 11.84,
      "z": -77.61,
      "w": 11.99,
      "d": 15.94,
      "h": 4.2,
      "facing": "E",
      "entryX": 18.72,
      "entryZ": -77.51,
      "labelU": 0.509,
      "labelV": 0.51,
      "labelRadius": 5.77,
      "exterior": true,
      "poly": [
        [
          -5.37,
          7.98
        ],
        [
          5.76,
          7.98
        ],
        [
          5.99,
          -7.66
        ],
        [
          -6.0,
          -7.97
        ]
      ],
      "desc": "Restaurante, café o concepto gastronómico en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 12:00 a 23:00 hrs"
    },
    {
      "id": "GDL-022",
      "wpId": 2554,
      "slug": "telcel-distribuidor-n2",
      "name": "Telcel Distribuidor N2",
      "category": "Bancos y Servicios",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "J-08",
      "officialSource": "Catálogo FUNO 2026 (plano SVG)",
      "zone": "Ala Norponiente · Bancos y Moda",
      "x": -52.09,
      "z": -9.78,
      "w": 9.02,
      "d": 1.91,
      "h": 3.7,
      "facing": "W",
      "entryX": -57.6,
      "entryZ": -10.83,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 0.95,
      "exterior": false,
      "poly": [
        [
          -4.48,
          0.93
        ],
        [
          4.52,
          0.95
        ],
        [
          4.49,
          -0.94
        ],
        [
          -4.51,
          -0.96
        ]
      ],
      "desc": "Sucursal bancaria o servicios financieros en Plaza Galerías Guadalajara.",
      "hours": "Lun – Vie · 09:00 a 16:00 hrs"
    },
    {
      "id": "GDL-023",
      "wpId": 2232,
      "slug": "telcel-celaris",
      "name": "Telcel Distribuidor",
      "category": "Bancos y Servicios",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "J-09",
      "officialSource": "Catálogo FUNO 2026 (plano SVG)",
      "zone": "Ala Norponiente · Bancos y Moda",
      "x": -52.1,
      "z": -12.4,
      "w": 9.02,
      "d": 1.91,
      "h": 3.7,
      "facing": "W",
      "entryX": -57.58,
      "entryZ": -10.47,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 0.95,
      "exterior": false,
      "poly": [
        [
          -4.49,
          0.93
        ],
        [
          4.51,
          0.95
        ],
        [
          4.48,
          -0.94
        ],
        [
          -4.52,
          -0.96
        ]
      ],
      "desc": "Sucursal bancaria o servicios financieros en Plaza Galerías Guadalajara.",
      "hours": "Lun – Vie · 09:00 a 16:00 hrs"
    },
    {
      "id": "GDL-024",
      "wpId": 2230,
      "slug": "telcel",
      "name": "Telcel Atención al Cliente",
      "category": "Bancos y Servicios",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "J-13",
      "officialSource": "Catálogo FUNO 2026 (plano SVG)",
      "zone": "Ala Norponiente · Bancos y Moda",
      "x": -54.48,
      "z": -26.15,
      "w": 4.68,
      "d": 9.39,
      "h": 3.7,
      "facing": "W",
      "entryX": -57.78,
      "entryZ": -27.57,
      "labelU": 0.5,
      "labelV": 0.522,
      "labelRadius": 2.28,
      "exterior": false,
      "poly": [
        [
          -2.23,
          4.68
        ],
        [
          2.34,
          4.69
        ],
        [
          2.22,
          -4.7
        ],
        [
          -2.34,
          -4.27
        ]
      ],
      "desc": "Sucursal bancaria o servicios financieros en Plaza Galerías Guadalajara.",
      "hours": "Lun – Vie · 09:00 a 16:00 hrs"
    },
    {
      "id": "GDL-025",
      "wpId": 2227,
      "slug": "taf-kids",
      "name": "Taf Kids",
      "category": "Zapaterías",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "F-08",
      "officialSource": "Catálogo FUNO 2026 (plano SVG)",
      "zone": "Pasillo Sur-Oriente",
      "x": 11.34,
      "z": 23.0,
      "w": 1.79,
      "d": 7.83,
      "h": 3.7,
      "facing": "N",
      "entryX": 11.77,
      "entryZ": 18.08,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 0.84,
      "exterior": false,
      "poly": [
        [
          -0.8,
          3.91
        ],
        [
          0.89,
          3.91
        ],
        [
          0.79,
          -3.92
        ],
        [
          -0.9,
          -3.92
        ]
      ],
      "desc": "Zapatería y marroquinería en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-026",
      "wpId": 2225,
      "slug": "taf",
      "name": "Taf",
      "category": "Zapaterías",
      "floor": "PB",
      "floors": [
        "PB"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "C-09",
      "officialSource": "Plano Oficial SVG + INEGI 2026",
      "zone": "Pasillo Oriente · Liverpool",
      "x": 11.75,
      "z": 7.68,
      "w": 1.78,
      "d": 7.77,
      "h": 3.7,
      "facing": "S",
      "entryX": 13.65,
      "entryZ": 12.22,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 0.84,
      "exterior": false,
      "poly": [
        [
          -0.79,
          3.88
        ],
        [
          0.9,
          3.89
        ],
        [
          0.8,
          -3.88
        ],
        [
          -0.89,
          -3.88
        ]
      ],
      "desc": "Zapatería y marroquinería en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-027",
      "wpId": 2223,
      "slug": "swarovski",
      "name": "Swarovski",
      "category": "Joyería y Óptica",
      "floor": "PB",
      "floors": [
        "PB"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "D-05",
      "officialSource": "Sitio Oficial Swarovski + INEGI 2026",
      "zone": "Pasillo Oriente · Liverpool",
      "x": 43.6,
      "z": 3.44,
      "w": 2.64,
      "d": 7.05,
      "h": 3.7,
      "facing": "S",
      "entryX": 41.38,
      "entryZ": 7.96,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 1.27,
      "exterior": false,
      "poly": [
        [
          -1.23,
          3.52
        ],
        [
          1.32,
          3.53
        ],
        [
          1.23,
          -3.52
        ],
        [
          -1.32,
          -3.52
        ]
      ],
      "desc": "Joyería fina, relojería u óptica en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-028",
      "wpId": 2221,
      "slug": "sushi-factory",
      "name": "Sushi Factory",
      "category": "Restaurantes",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 2,
      "officialLocal": "K-02 / K-03",
      "officialSource": "Plano Oficial SVG (galeriasgdl.mx)",
      "zone": "Pasillo Oriente · Liverpool",
      "x": 21.96,
      "z": -2.99,
      "w": 10.86,
      "d": 5.89,
      "h": 4.2,
      "facing": "E",
      "entryX": 25.65,
      "entryZ": -3.99,
      "labelU": 0.266,
      "labelV": 0.471,
      "labelRadius": 2.77,
      "exterior": false,
      "poly": [
        [
          0.58,
          -1.87
        ],
        [
          -0.24,
          -2.93
        ],
        [
          -5.43,
          -2.94
        ],
        [
          -5.36,
          2.92
        ],
        [
          5.43,
          2.95
        ],
        [
          4.6,
          1.43
        ],
        [
          3.31,
          -0.05
        ]
      ],
      "desc": "Restaurante, café o concepto gastronómico en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 12:00 a 23:00 hrs"
    },
    {
      "id": "GDL-029",
      "wpId": 2219,
      "slug": "super-salads",
      "name": "Super Salads",
      "category": "Restaurantes",
      "floor": "N3",
      "floors": [
        "N3"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "FF-09",
      "officialSource": "Plano Oficial SVG (Food Court 2N)",
      "zone": "Food Court · 2N (3er Piso)",
      "x": 29.03,
      "z": 39.37,
      "w": 6.6,
      "d": 1.49,
      "h": 3.7,
      "facing": "W",
      "entryX": 22.83,
      "entryZ": 40.93,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 0.74,
      "exterior": false,
      "poly": [
        [
          -2.87,
          0.43
        ],
        [
          -3.3,
          0.73
        ],
        [
          3.3,
          0.74
        ],
        [
          3.28,
          -0.74
        ],
        [
          -1.78,
          -0.75
        ]
      ],
      "desc": "Restaurante, café o concepto gastronómico en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 12:00 a 23:00 hrs"
    },
    {
      "id": "GDL-030",
      "wpId": 2553,
      "slug": "sunglass-hut-n2",
      "name": "Sunglass Hut N2",
      "category": "Joyería y Óptica",
      "floor": "PB",
      "floors": [
        "PB"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "A-01",
      "officialSource": "Catálogo FUNO 2026 (plano SVG)",
      "zone": "Domo Central",
      "x": -10.83,
      "z": 31.95,
      "w": 4.77,
      "d": 3.06,
      "h": 3.7,
      "facing": "W",
      "entryX": -14.16,
      "entryZ": 34.59,
      "labelU": 0.344,
      "labelV": 0.451,
      "labelRadius": 1.38,
      "exterior": false,
      "poly": [
        [
          -2.35,
          1.53
        ],
        [
          0.81,
          1.18
        ],
        [
          2.38,
          0.87
        ],
        [
          2.35,
          -1.52
        ],
        [
          -2.38,
          -1.53
        ]
      ],
      "desc": "Joyería fina, relojería u óptica en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-031",
      "wpId": 2217,
      "slug": "sunglass-hut",
      "name": "Sunglass Hut",
      "category": "Joyería y Óptica",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "I-17",
      "officialSource": "Sitio Oficial Sunglass Hut (Loc. I-17)",
      "zone": "Ala Norponiente · Bancos y Moda",
      "x": -77.31,
      "z": -4.04,
      "w": 2.25,
      "d": 9.15,
      "h": 3.7,
      "facing": "S",
      "entryX": -75.48,
      "entryZ": 1.54,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 1.07,
      "exterior": false,
      "poly": [
        [
          -1.01,
          4.57
        ],
        [
          1.13,
          4.58
        ],
        [
          1.01,
          -4.57
        ],
        [
          -1.12,
          -4.57
        ]
      ],
      "desc": "Joyería fina, relojería u óptica en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-032",
      "wpId": 2552,
      "slug": "subway",
      "name": "Subway",
      "category": "Restaurantes",
      "floor": "N3",
      "floors": [
        "N3"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "FF-12",
      "officialSource": "Plano Oficial SVG (Food Court 2N)",
      "zone": "Food Court · 2N (3er Piso)",
      "x": 9.74,
      "z": 35.23,
      "w": 6.19,
      "d": 1.42,
      "h": 3.7,
      "facing": "E",
      "entryX": 14.16,
      "entryZ": 33.98,
      "labelU": 0.476,
      "labelV": 0.5,
      "labelRadius": 0.7,
      "exterior": false,
      "poly": [
        [
          -3.09,
          -0.72
        ],
        [
          -3.08,
          0.7
        ],
        [
          2.48,
          0.71
        ],
        [
          3.09,
          -0.7
        ]
      ],
      "desc": "Restaurante, café o concepto gastronómico en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 12:00 a 23:00 hrs"
    },
    {
      "id": "GDL-033",
      "wpId": 2215,
      "slug": "studio-f",
      "name": "Studio F",
      "category": "Moda",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "I-23",
      "officialSource": "Catálogo FUNO 2026 (plano SVG)",
      "zone": "Ala Norponiente · Bancos y Moda",
      "x": -91.57,
      "z": -4.07,
      "w": 1.86,
      "d": 9.15,
      "h": 3.7,
      "facing": "S",
      "entryX": -89.63,
      "entryZ": 0.78,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 0.87,
      "exterior": false,
      "poly": [
        [
          -0.81,
          4.57
        ],
        [
          0.93,
          4.58
        ],
        [
          0.82,
          -4.57
        ],
        [
          -0.93,
          -4.58
        ]
      ],
      "desc": "Boutique de moda y tendencias en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-034",
      "wpId": 2213,
      "slug": "stradivarius",
      "name": "Stradivarius",
      "category": "Moda",
      "floor": "N3",
      "floors": [
        "N3"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 2,
      "officialLocal": "O-07",
      "officialSource": "Plano Oficial SVG (galeriasgdl.mx)",
      "zone": "Ala Norponiente · Moda y Fitness (2N)",
      "x": -79.14,
      "z": -11.86,
      "w": 9.34,
      "d": 19.37,
      "h": 4.2,
      "facing": "S",
      "entryX": -83.06,
      "entryZ": -2.06,
      "labelU": 0.516,
      "labelV": 0.477,
      "labelRadius": 4.43,
      "exterior": false,
      "poly": [
        [
          -4.45,
          8.8
        ],
        [
          -2.11,
          8.8
        ],
        [
          -0.43,
          8.96
        ],
        [
          0.77,
          9.3
        ],
        [
          1.51,
          9.69
        ],
        [
          1.43,
          3.78
        ],
        [
          4.66,
          3.79
        ],
        [
          4.58,
          -2.62
        ],
        [
          -2.72,
          -9.68
        ],
        [
          -4.67,
          -9.69
        ]
      ],
      "desc": "Boutique de moda y tendencias en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-035",
      "wpId": 2211,
      "slug": "steve-maden",
      "name": "Steve Madden",
      "category": "Zapaterías",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "F-05",
      "officialSource": "Catálogo FUNO 2026 (plano SVG)",
      "zone": "Pasillo Sur-Oriente",
      "x": 3.9,
      "z": 22.08,
      "w": 1.76,
      "d": 5.95,
      "h": 3.7,
      "facing": "N",
      "entryX": 2.21,
      "entryZ": 18.1,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 0.84,
      "exterior": false,
      "poly": [
        [
          -0.8,
          2.97
        ],
        [
          0.88,
          2.97
        ],
        [
          0.81,
          -2.97
        ],
        [
          -0.88,
          -2.98
        ]
      ],
      "desc": "Zapatería y marroquinería en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-036",
      "wpId": 2208,
      "slug": "steren",
      "name": "Steren",
      "category": "Tecnología",
      "floor": "N3",
      "floors": [
        "N3"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "Q-03",
      "officialSource": "Catálogo FUNO 2026 (plano SVG)",
      "zone": "Pasillo Oriente · Liverpool",
      "x": 18.76,
      "z": 5.19,
      "w": 2.77,
      "d": 5.43,
      "h": 3.7,
      "facing": "S",
      "entryX": 20.7,
      "entryZ": 8.91,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 1.35,
      "exterior": false,
      "poly": [
        [
          -1.31,
          2.71
        ],
        [
          1.39,
          2.72
        ],
        [
          1.32,
          -2.7
        ],
        [
          -1.38,
          -2.71
        ]
      ],
      "desc": "Electrónica, telefonía y accesorios en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-037",
      "wpId": 2206,
      "slug": "stax",
      "name": "Stax",
      "category": "Moda",
      "floor": "PB",
      "floors": [
        "PB"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "C-07",
      "officialSource": "Plano Oficial SVG + INEGI 2026",
      "zone": "Pasillo Oriente · Liverpool",
      "x": 14.51,
      "z": 7.67,
      "w": 2.31,
      "d": 7.77,
      "h": 3.7,
      "facing": "S",
      "entryX": 15.26,
      "entryZ": 12.56,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 1.11,
      "exterior": false,
      "poly": [
        [
          -1.05,
          3.89
        ],
        [
          1.16,
          3.89
        ],
        [
          1.06,
          -3.88
        ],
        [
          -1.15,
          -3.88
        ]
      ],
      "desc": "Boutique de moda y tendencias en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-038",
      "wpId": 2551,
      "slug": "starbucks-n2",
      "name": "Starbucks N2",
      "category": "Restaurantes",
      "floor": "N3",
      "floors": [
        "N3"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 2,
      "officialLocal": "O-05",
      "officialSource": "Plano Oficial SVG (galeriasgdl.mx)",
      "zone": "Ala Norponiente · Moda y Fitness (2N)",
      "x": -72.81,
      "z": -3.49,
      "w": 1.72,
      "d": 7.81,
      "h": 4.2,
      "facing": "S",
      "entryX": -74.56,
      "entryZ": 1.41,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 0.81,
      "exterior": false,
      "poly": [
        [
          -0.76,
          3.9
        ],
        [
          0.86,
          3.91
        ],
        [
          0.76,
          -3.9
        ],
        [
          -0.86,
          -3.9
        ]
      ],
      "desc": "Restaurante, café o concepto gastronómico en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 12:00 a 23:00 hrs"
    },
    {
      "id": "GDL-039",
      "wpId": 2203,
      "slug": "starbucks",
      "name": "Starbucks",
      "category": "Restaurantes",
      "floor": "PB",
      "floors": [
        "PB"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 2,
      "officialLocal": "C-04",
      "officialSource": "Plano Oficial SVG + OSM GPS",
      "zone": "Pasillo Oriente · Liverpool",
      "x": 24.36,
      "z": 7.56,
      "w": 7.13,
      "d": 5.47,
      "h": 4.2,
      "facing": "E",
      "entryX": 29.13,
      "entryZ": 3.84,
      "labelU": 0.562,
      "labelV": 0.419,
      "labelRadius": 2.16,
      "exterior": false,
      "poly": [
        [
          -3.56,
          -2.74
        ],
        [
          -3.54,
          -1.2
        ],
        [
          0.71,
          2.73
        ],
        [
          1.87,
          1.43
        ],
        [
          2.86,
          -0.35
        ],
        [
          3.56,
          -2.72
        ]
      ],
      "desc": "Restaurante, café o concepto gastronómico en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 12:00 a 23:00 hrs"
    },
    {
      "id": "GDL-040",
      "wpId": 2202,
      "slug": "squalo",
      "name": "Squalo",
      "category": "Deportes",
      "floor": "PB",
      "floors": [
        "PB"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 2,
      "officialLocal": "A-17 / A-18",
      "officialSource": "Directorio Público (Loc. A-17/18) + SVG",
      "zone": "Pasillo Sur-Oriente",
      "x": 36.85,
      "z": 21.31,
      "w": 3.63,
      "d": 9.0,
      "h": 4.2,
      "facing": "N",
      "entryX": 39.54,
      "entryZ": 15.82,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 1.76,
      "exterior": false,
      "poly": [
        [
          -1.7,
          4.49
        ],
        [
          1.81,
          4.5
        ],
        [
          1.7,
          -4.49
        ],
        [
          -1.82,
          -4.5
        ]
      ],
      "desc": "Tienda deportiva, calzado atlético o fitness en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-041",
      "wpId": 2200,
      "slug": "sportico",
      "name": "Sportico",
      "category": "Deportes",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "E-05",
      "officialSource": "Plano Oficial SVG (galeriasgdl.mx)",
      "zone": "Pasillo Oriente · Liverpool",
      "x": 43.7,
      "z": 26.08,
      "w": 4.9,
      "d": 12.9,
      "h": 3.7,
      "facing": "N",
      "entryX": 40.48,
      "entryZ": 18.63,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 2.37,
      "exterior": false,
      "poly": [
        [
          -2.29,
          6.44
        ],
        [
          2.45,
          6.45
        ],
        [
          2.28,
          -6.44
        ],
        [
          -2.45,
          -6.45
        ]
      ],
      "desc": "Tienda deportiva, calzado atlético o fitness en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-042",
      "wpId": 2550,
      "slug": "sohrelia",
      "name": "Sohrelia",
      "category": "Salud y Belleza",
      "floor": "N3",
      "floors": [
        "N3"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "R-05",
      "officialSource": "Catálogo FUNO 2026 (plano SVG)",
      "zone": "Pasillo Oriente · Liverpool",
      "x": 42.86,
      "z": 2.24,
      "w": 2.08,
      "d": 4.03,
      "h": 3.7,
      "facing": "S",
      "entryX": 40.89,
      "entryZ": 5.24,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 1.01,
      "exterior": false,
      "poly": [
        [
          -0.99,
          2.0
        ],
        [
          1.04,
          2.01
        ],
        [
          0.99,
          -2.01
        ],
        [
          -1.04,
          -2.02
        ]
      ],
      "desc": "Cosméticos, cuidado personal y bienestar en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-043",
      "wpId": 2549,
      "slug": "smart-fit",
      "name": "Smart Fit",
      "category": "Deportes",
      "floor": "N3",
      "floors": [
        "N3"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 2,
      "officialLocal": "P-07A",
      "officialSource": "Plano Oficial SVG + Smart Fit 2026",
      "zone": "Ala Norponiente · Moda y Fitness (2N)",
      "x": -67.04,
      "z": -11.45,
      "w": 28.0,
      "d": 23.83,
      "h": 4.2,
      "facing": "S",
      "entryX": -56.45,
      "entryZ": 1.46,
      "labelU": 0.809,
      "labelV": 0.707,
      "labelRadius": 4.7,
      "exterior": false,
      "poly": [
        [
          6.06,
          8.97
        ],
        [
          6.1,
          11.9
        ],
        [
          14.0,
          11.92
        ],
        [
          13.89,
          3.44
        ],
        [
          9.75,
          -0.53
        ],
        [
          5.02,
          -0.54
        ],
        [
          0.1,
          -5.29
        ],
        [
          -4.71,
          -5.3
        ],
        [
          -11.6,
          -11.91
        ],
        [
          -14.0,
          -10.36
        ]
      ],
      "desc": "Tienda deportiva, calzado atlético o fitness en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-044",
      "wpId": 2197,
      "slug": "skechers",
      "name": "Skechers",
      "category": "Zapaterías",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "J-04A",
      "officialSource": "Plano Oficial SVG + INEGI 2026",
      "zone": "Ala Norponiente · Bancos y Moda",
      "x": -44.28,
      "z": -4.07,
      "w": 4.02,
      "d": 14.37,
      "h": 3.7,
      "facing": "S",
      "entryX": -45.99,
      "entryZ": 4.11,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 1.92,
      "exterior": false,
      "poly": [
        [
          -1.83,
          7.18
        ],
        [
          2.0,
          7.18
        ],
        [
          1.82,
          -7.18
        ],
        [
          -2.01,
          -7.19
        ]
      ],
      "desc": "Zapatería y marroquinería en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-045",
      "wpId": 2194,
      "slug": "shasa",
      "name": "Shasa",
      "category": "Moda",
      "floor": "PB",
      "floors": [
        "PB"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "C-06",
      "officialSource": "Plano Oficial SVG + INEGI 2026",
      "zone": "Pasillo Oriente · Liverpool",
      "x": 18.19,
      "z": 7.82,
      "w": 3.75,
      "d": 8.02,
      "h": 3.7,
      "facing": "S",
      "entryX": 15.42,
      "entryZ": 12.44,
      "labelU": 0.502,
      "labelV": 0.557,
      "labelRadius": 1.82,
      "exterior": false,
      "poly": [
        [
          0.78,
          -4.01
        ],
        [
          -1.88,
          -4.01
        ],
        [
          -1.78,
          4.0
        ],
        [
          1.87,
          4.01
        ],
        [
          1.78,
          -3.09
        ]
      ],
      "desc": "Boutique de moda y tendencias en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-046",
      "wpId": 2192,
      "slug": "sephora",
      "name": "Sephora",
      "category": "Salud y Belleza",
      "floor": "PB",
      "floors": [
        "PB"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 2,
      "officialLocal": "B-05",
      "officialSource": "Sitio Oficial Sephora + INEGI 2026",
      "zone": "Domo Central",
      "x": -29.76,
      "z": 24.02,
      "w": 15.8,
      "d": 14.76,
      "h": 4.2,
      "facing": "E",
      "entryX": -22.8,
      "entryZ": 18.74,
      "labelU": 0.336,
      "labelV": 0.358,
      "labelRadius": 5.24,
      "exterior": false,
      "poly": [
        [
          6.28,
          -4.53
        ],
        [
          4.97,
          -5.92
        ],
        [
          3.92,
          -7.35
        ],
        [
          -7.9,
          -7.38
        ],
        [
          -7.78,
          2.1
        ],
        [
          -5.02,
          4.08
        ],
        [
          -2.05,
          5.85
        ],
        [
          1.27,
          7.38
        ],
        [
          1.2,
          1.69
        ],
        [
          7.9,
          -3.26
        ]
      ],
      "desc": "Cosméticos, cuidado personal y bienestar en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-047",
      "wpId": 2190,
      "slug": "sears",
      "name": "Sears",
      "category": "Departamentales",
      "floor": "PB",
      "floors": [
        "PB",
        "N2",
        "N3"
      ],
      "multiLevel": true,
      "threeLevels": true,
      "priority": 1,
      "officialLocal": "Ancla 02",
      "officialSource": "Plano Oficial SVG + INEGI 2026",
      "zone": "Ancla Norte · Sears",
      "x": -15.6,
      "z": -20.95,
      "w": 40.6,
      "d": 36.68,
      "h": 4.8,
      "facing": "N",
      "entryX": -32.69,
      "entryZ": -40.29,
      "labelU": 0.457,
      "labelV": 0.409,
      "labelRadius": 14.97,
      "exterior": false,
      "poly": [
        [
          -20.27,
          -16.4
        ],
        [
          -20.17,
          -16.41
        ],
        [
          -19.94,
          -7.33
        ],
        [
          -20.14,
          -7.33
        ],
        [
          -19.89,
          10.7
        ],
        [
          -7.11,
          10.73
        ],
        [
          -7.01,
          18.31
        ],
        [
          3.55,
          18.34
        ],
        [
          3.53,
          16.87
        ],
        [
          5.0,
          16.87
        ],
        [
          4.91,
          10.41
        ],
        [
          18.31,
          10.44
        ],
        [
          18.21,
          2.67
        ],
        [
          20.3,
          2.67
        ],
        [
          20.02,
          -18.26
        ],
        [
          -19.76,
          -18.35
        ],
        [
          -20.3,
          -18.32
        ]
      ],
      "desc": "Tienda departamental ancla en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs",
      "polyByFloor": {
        "PB": {
          "x": -15.6,
          "z": -20.95,
          "w": 40.6,
          "d": 36.68,
          "entryX": -32.69,
          "entryZ": -40.29,
          "facing": "N",
          "labelU": 0.457,
          "labelV": 0.409,
          "labelRadius": 14.97,
          "poly": [
            [
              -20.27,
              -16.4
            ],
            [
              -20.17,
              -16.41
            ],
            [
              -19.94,
              -7.33
            ],
            [
              -20.14,
              -7.33
            ],
            [
              -19.89,
              10.7
            ],
            [
              -7.11,
              10.73
            ],
            [
              -7.01,
              18.31
            ],
            [
              3.55,
              18.34
            ],
            [
              3.53,
              16.87
            ],
            [
              5.0,
              16.87
            ],
            [
              4.91,
              10.41
            ],
            [
              18.31,
              10.44
            ],
            [
              18.21,
              2.67
            ],
            [
              20.3,
              2.67
            ],
            [
              20.02,
              -18.26
            ],
            [
              -19.76,
              -18.35
            ],
            [
              -20.3,
              -18.32
            ]
          ]
        },
        "N2": {
          "x": -14.21,
          "z": -19.97,
          "w": 40.74,
          "d": 36.26,
          "entryX": -17.37,
          "entryZ": -0.86,
          "facing": "S",
          "labelU": 0.566,
          "labelV": 0.452,
          "labelRadius": 16.16,
          "poly": [
            [
              -20.04,
              7.56
            ],
            [
              -15.9,
              7.57
            ],
            [
              -15.86,
              10.49
            ],
            [
              -7.98,
              10.51
            ],
            [
              -7.88,
              18.1
            ],
            [
              3.81,
              18.13
            ],
            [
              3.79,
              17.11
            ],
            [
              20.37,
              17.15
            ],
            [
              20.18,
              2.24
            ],
            [
              18.92,
              2.61
            ],
            [
              18.65,
              -18.13
            ],
            [
              -20.37,
              -18.11
            ]
          ]
        },
        "N3": {
          "x": -23.44,
          "z": -18.55,
          "w": 23.76,
          "d": 40.34,
          "entryX": -15.65,
          "entryZ": 0.95,
          "facing": "S",
          "labelU": 0.435,
          "labelV": 0.305,
          "labelRadius": 10.18,
          "poly": [
            [
              -11.51,
              8.69
            ],
            [
              -3.14,
              8.71
            ],
            [
              -3.01,
              18.39
            ],
            [
              -0.96,
              18.4
            ],
            [
              3.72,
              17.6
            ],
            [
              7.67,
              18.35
            ],
            [
              10.38,
              19.58
            ],
            [
              11.29,
              20.16
            ],
            [
              11.88,
              19.59
            ],
            [
              11.69,
              4.4
            ],
            [
              8.8,
              4.39
            ],
            [
              8.49,
              -20.11
            ],
            [
              -11.88,
              -20.17
            ]
          ]
        }
      }
    },
    {
      "id": "GDL-048",
      "wpId": 2188,
      "slug": "scappino",
      "name": "Scappino",
      "category": "Moda",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "G-08 a G-10",
      "officialSource": "Plano Oficial SVG + INEGI 2026",
      "zone": "Domo Central",
      "x": -33.0,
      "z": 10.1,
      "w": 8.5,
      "d": 4.94,
      "h": 3.7,
      "facing": "N",
      "entryX": -30.85,
      "entryZ": 6.99,
      "labelU": 0.297,
      "labelV": 0.473,
      "labelRadius": 2.33,
      "exterior": false,
      "poly": [
        [
          -4.25,
          -2.47
        ],
        [
          -4.19,
          2.45
        ],
        [
          4.25,
          2.47
        ],
        [
          3.89,
          -0.45
        ],
        [
          1.15,
          -0.45
        ],
        [
          1.15,
          -2.46
        ]
      ],
      "desc": "Boutique de moda y tendencias en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-049",
      "wpId": 2185,
      "slug": "santander",
      "name": "Santander",
      "category": "Bancos y Servicios",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 2,
      "officialLocal": "J-14",
      "officialSource": "Plano Oficial SVG + INEGI 2026",
      "zone": "Ala Norponiente · Bancos y Moda",
      "x": -49.12,
      "z": -26.16,
      "w": 4.72,
      "d": 9.45,
      "h": 4.2,
      "facing": "S",
      "entryX": -52.36,
      "entryZ": -21.35,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 2.3,
      "exterior": false,
      "poly": [
        [
          -2.24,
          4.71
        ],
        [
          2.36,
          4.72
        ],
        [
          2.27,
          -2.24
        ],
        [
          0.7,
          -2.26
        ],
        [
          0.65,
          -4.71
        ],
        [
          -2.36,
          -4.73
        ]
      ],
      "desc": "Sucursal bancaria o servicios financieros en Plaza Galerías Guadalajara.",
      "hours": "Lun – Vie · 09:00 a 16:00 hrs"
    },
    {
      "id": "GDL-050",
      "wpId": 2548,
      "slug": "santa-clara",
      "name": "Santa Clara",
      "category": "Restaurantes",
      "floor": "PB",
      "floors": [
        "PB"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 4,
      "officialLocal": "EA-01",
      "officialSource": "Plano Oficial SVG (Domo Central)",
      "zone": "Domo Central",
      "x": -17.79,
      "z": 7.38,
      "w": 2.28,
      "d": 2.22,
      "h": 1.2,
      "facing": "ALL",
      "entryX": -17.79,
      "entryZ": 7.38,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 1.09,
      "exterior": false,
      "poly": [
        [
          1.05,
          -0.42
        ],
        [
          0.8,
          -0.79
        ],
        [
          0.43,
          -1.03
        ],
        [
          -0.01,
          -1.11
        ],
        [
          -0.45,
          -1.03
        ],
        [
          -0.82,
          -0.79
        ],
        [
          -1.06,
          -0.43
        ],
        [
          -1.14,
          -0.01
        ],
        [
          -1.05,
          0.42
        ],
        [
          -0.8,
          0.78
        ],
        [
          -0.42,
          1.02
        ],
        [
          0.02,
          1.11
        ],
        [
          0.45,
          1.02
        ],
        [
          0.82,
          0.78
        ],
        [
          1.06,
          0.42
        ],
        [
          1.14,
          0.0
        ]
      ],
      "desc": "Restaurante, café o concepto gastronómico en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 12:00 a 23:00 hrs"
    },
    {
      "id": "GDL-051",
      "wpId": 2183,
      "slug": "sanborns",
      "name": "Sanborns",
      "category": "Departamentales",
      "floor": "PB",
      "floors": [
        "PB"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 1,
      "officialLocal": "C-10 a C-15",
      "officialSource": "Plano Oficial SVG + Sanborns",
      "zone": "Pasillo Oriente · Liverpool",
      "x": -1.8,
      "z": 0.9,
      "w": 18.94,
      "d": 21.28,
      "h": 4.8,
      "facing": "S",
      "entryX": 2.35,
      "entryZ": 12.53,
      "labelU": 0.456,
      "labelV": 0.523,
      "labelRadius": 8.39,
      "exterior": false,
      "poly": [
        [
          -8.05,
          -4.16
        ],
        [
          -9.47,
          -4.16
        ],
        [
          -9.37,
          3.73
        ],
        [
          -7.3,
          6.0
        ],
        [
          -6.05,
          8.29
        ],
        [
          -5.32,
          10.61
        ],
        [
          9.41,
          10.64
        ],
        [
          9.47,
          9.28
        ],
        [
          9.28,
          1.33
        ],
        [
          7.57,
          1.33
        ],
        [
          7.42,
          -10.6
        ],
        [
          -8.12,
          -10.64
        ]
      ],
      "desc": "Tienda departamental ancla en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-052",
      "wpId": 2180,
      "slug": "samsung",
      "name": "Samsung",
      "category": "Tecnología",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 2,
      "officialLocal": "F-01",
      "officialSource": "Plano Oficial SVG + INEGI 2026",
      "zone": "Domo Central",
      "x": -10.51,
      "z": 27.35,
      "w": 2.25,
      "d": 8.08,
      "h": 4.2,
      "facing": "N",
      "entryX": -9.31,
      "entryZ": 22.21,
      "labelU": 0.5,
      "labelV": 0.541,
      "labelRadius": 1.08,
      "exterior": false,
      "poly": [
        [
          -1.03,
          4.03
        ],
        [
          1.13,
          4.04
        ],
        [
          1.03,
          -4.04
        ],
        [
          -1.12,
          -3.38
        ]
      ],
      "desc": "Electrónica, telefonía y accesorios en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-053",
      "wpId": 2178,
      "slug": "samsonite",
      "name": "Samsonite",
      "category": "Hogar y Lifestyle",
      "floor": "N3",
      "floors": [
        "N3"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "N-15",
      "officialSource": "Plano Oficial SVG (galeriasgdl.mx)",
      "zone": "Domo Central",
      "x": -33.08,
      "z": 15.17,
      "w": 9.97,
      "d": 4.67,
      "h": 3.7,
      "facing": "E",
      "entryX": -28.06,
      "entryZ": 13.57,
      "labelU": 0.734,
      "labelV": 0.467,
      "labelRadius": 1.54,
      "exterior": false,
      "poly": [
        [
          4.47,
          -0.36
        ],
        [
          3.61,
          -2.34
        ],
        [
          -0.37,
          -0.73
        ],
        [
          -4.99,
          -0.74
        ],
        [
          -4.95,
          2.32
        ],
        [
          0.28,
          2.33
        ],
        [
          4.98,
          0.46
        ]
      ],
      "desc": "Diseño para el hogar, descanso y estilo de vida en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-054",
      "wpId": 2176,
      "slug": "salomon",
      "name": "Salomon",
      "category": "Deportes",
      "floor": "N3",
      "floors": [
        "N3"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "O-06",
      "officialSource": "Sitio Oficial Salomon (Loc. O-6)",
      "zone": "Ala Norponiente · Moda y Fitness (2N)",
      "x": -75.65,
      "z": -3.49,
      "w": 2.56,
      "d": 7.81,
      "h": 3.7,
      "facing": "S",
      "entryX": -75.33,
      "entryZ": 1.3,
      "labelU": 0.493,
      "labelV": 0.365,
      "labelRadius": 1.23,
      "exterior": false,
      "poly": [
        [
          1.28,
          3.9
        ],
        [
          1.17,
          -3.9
        ],
        [
          -1.28,
          -3.91
        ],
        [
          -1.21,
          1.78
        ],
        [
          0.22,
          3.01
        ],
        [
          0.9,
          3.9
        ]
      ],
      "desc": "Tienda deportiva, calzado atlético o fitness en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-055",
      "wpId": 2174,
      "slug": "sally-beauty",
      "name": "Sally Beauty",
      "category": "Salud y Belleza",
      "floor": "PB",
      "floors": [
        "PB"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "A-12",
      "officialSource": "Plano Oficial SVG + INEGI 2026",
      "zone": "Pasillo Sur-Oriente",
      "x": 24.73,
      "z": 21.28,
      "w": 1.9,
      "d": 8.99,
      "h": 3.7,
      "facing": "N",
      "entryX": 26.55,
      "entryZ": 15.79,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 0.89,
      "exterior": false,
      "poly": [
        [
          -0.84,
          4.49
        ],
        [
          0.95,
          4.5
        ],
        [
          0.84,
          -4.49
        ],
        [
          -0.95,
          -4.5
        ]
      ],
      "desc": "Cosméticos, cuidado personal y bienestar en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-056",
      "wpId": 2172,
      "slug": "roberts",
      "name": "Robert’s",
      "category": "Moda",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "J-05",
      "officialSource": "Plano Oficial SVG + INEGI 2026",
      "zone": "Ala Norponiente · Bancos y Moda",
      "x": -54.16,
      "z": -0.18,
      "w": 4.69,
      "d": 6.55,
      "h": 3.7,
      "facing": "W",
      "entryX": -57.49,
      "entryZ": -1.98,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 2.3,
      "exterior": false,
      "poly": [
        [
          -2.26,
          3.26
        ],
        [
          2.34,
          3.27
        ],
        [
          2.26,
          -3.27
        ],
        [
          -2.34,
          -3.28
        ]
      ],
      "desc": "Boutique de moda y tendencias en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-057",
      "wpId": 2170,
      "slug": "qute",
      "name": "Quté",
      "category": "Salud y Belleza",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "I-07",
      "officialSource": "Plano Oficial SVG (galeriasgdl.mx)",
      "zone": "Ala Norponiente · Bancos y Moda",
      "x": -63.97,
      "z": -23.39,
      "w": 6.23,
      "d": 3.82,
      "h": 3.7,
      "facing": "E",
      "entryX": -59.84,
      "entryZ": -20.54,
      "labelU": 0.359,
      "labelV": 0.474,
      "labelRadius": 1.81,
      "exterior": false,
      "poly": [
        [
          0.01,
          -1.9
        ],
        [
          -1.36,
          -1.91
        ],
        [
          -3.12,
          -1.25
        ],
        [
          -3.08,
          1.9
        ],
        [
          3.12,
          1.91
        ],
        [
          3.1,
          0.46
        ]
      ],
      "desc": "Cosméticos, cuidado personal y bienestar en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-058",
      "wpId": 2168,
      "slug": "qin",
      "name": "QIN",
      "category": "Restaurantes",
      "floor": "N3",
      "floors": [
        "N3"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "FF-06",
      "officialSource": "Plano Oficial SVG (Food Court 2N)",
      "zone": "Food Court · 2N (3er Piso)",
      "x": 30.52,
      "z": 33.24,
      "w": 6.67,
      "d": 1.2,
      "h": 3.7,
      "facing": "W",
      "entryX": 26.42,
      "entryZ": 31.66,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 0.57,
      "exterior": false,
      "poly": [
        [
          -3.21,
          0.56
        ],
        [
          3.33,
          0.57
        ],
        [
          3.32,
          -0.56
        ],
        [
          -3.34,
          -0.58
        ]
      ],
      "desc": "Restaurante, café o concepto gastronómico en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 12:00 a 23:00 hrs"
    },
    {
      "id": "GDL-059",
      "wpId": 2166,
      "slug": "puma",
      "name": "Puma",
      "category": "Deportes",
      "floor": "PB",
      "floors": [
        "PB"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 2,
      "officialLocal": "A-11",
      "officialSource": "Plano Oficial SVG + INEGI 2026",
      "zone": "Pasillo Sur-Oriente",
      "x": 22.12,
      "z": 21.27,
      "w": 1.9,
      "d": 8.99,
      "h": 4.2,
      "facing": "N",
      "entryX": 20.25,
      "entryZ": 15.78,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 0.89,
      "exterior": false,
      "poly": [
        [
          -0.84,
          4.5
        ],
        [
          0.95,
          4.5
        ],
        [
          0.84,
          -4.49
        ],
        [
          -0.95,
          -4.49
        ]
      ],
      "desc": "Tienda deportiva, calzado atlético o fitness en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-060",
      "wpId": 2164,
      "slug": "pull-bear",
      "name": "Pull & Bear",
      "category": "Moda",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 2,
      "officialLocal": "I-18 / I-19",
      "officialSource": "Plano Oficial SVG + OSM GPS",
      "zone": "Ala Norponiente · Bancos y Moda",
      "x": -80.65,
      "z": -7.52,
      "w": 8.66,
      "d": 16.14,
      "h": 4.2,
      "facing": "S",
      "entryX": -80.24,
      "entryZ": 1.55,
      "labelU": 0.471,
      "labelV": 0.203,
      "labelRadius": 3.27,
      "exterior": false,
      "poly": [
        [
          -1.77,
          -1.81
        ],
        [
          -1.65,
          8.07
        ],
        [
          1.56,
          8.07
        ],
        [
          1.43,
          -1.86
        ],
        [
          4.33,
          -1.86
        ],
        [
          4.25,
          -8.05
        ],
        [
          -4.33,
          -8.06
        ],
        [
          -4.25,
          -1.81
        ]
      ],
      "desc": "Boutique de moda y tendencias en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-061",
      "wpId": 2162,
      "slug": "psycho-bunny",
      "name": "Psycho Bunny",
      "category": "Moda",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "K-04",
      "officialSource": "Plano Oficial SVG + INEGI 2026",
      "zone": "Pasillo Oriente · Liverpool",
      "x": 22.35,
      "z": 1.89,
      "w": 11.42,
      "d": 2.38,
      "h": 3.7,
      "facing": "E",
      "entryX": 29.1,
      "entryZ": 3.5,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 1.18,
      "exterior": false,
      "poly": [
        [
          5.61,
          0.02
        ],
        [
          5.34,
          -1.17
        ],
        [
          -5.71,
          -1.19
        ],
        [
          -5.68,
          1.16
        ],
        [
          5.71,
          1.19
        ]
      ],
      "desc": "Boutique de moda y tendencias en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-062",
      "wpId": 2160,
      "slug": "prada",
      "name": "Prada",
      "category": "Moda",
      "floor": "PB",
      "floors": [
        "PB"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "A-02",
      "officialSource": "Plano Oficial SVG + INEGI 2026",
      "zone": "Domo Central",
      "x": -10.87,
      "z": 28.66,
      "w": 4.76,
      "d": 1.98,
      "h": 3.7,
      "facing": "W",
      "entryX": -14.26,
      "entryZ": 26.68,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 0.99,
      "exterior": false,
      "poly": [
        [
          2.38,
          0.99
        ],
        [
          2.36,
          -0.98
        ],
        [
          -2.38,
          -0.99
        ],
        [
          -2.37,
          0.98
        ]
      ],
      "desc": "Boutique de moda y tendencias en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-063",
      "wpId": 2158,
      "slug": "poke-salads",
      "name": "Poke & Salads",
      "category": "Restaurantes",
      "floor": "N3",
      "floors": [
        "N3"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "FF-08",
      "officialSource": "Plano Oficial SVG (Food Court 2N)",
      "zone": "Food Court · 2N (3er Piso)",
      "x": 29.99,
      "z": 37.3,
      "w": 4.83,
      "d": 1.27,
      "h": 3.7,
      "facing": "W",
      "entryX": 26.05,
      "entryZ": 38.92,
      "labelU": 0.528,
      "labelV": 0.5,
      "labelRadius": 0.63,
      "exterior": false,
      "poly": [
        [
          -2.41,
          0.63
        ],
        [
          2.41,
          0.64
        ],
        [
          2.4,
          -0.62
        ],
        [
          -1.86,
          -0.63
        ]
      ],
      "desc": "Restaurante, café o concepto gastronómico en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 12:00 a 23:00 hrs"
    },
    {
      "id": "GDL-064",
      "wpId": 2547,
      "slug": "plaza-par",
      "name": "Plaza Par",
      "category": "Zapaterías",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "E-01",
      "officialSource": "Plano Oficial SVG + INEGI 2026",
      "zone": "Pasillo Oriente · Liverpool",
      "x": 32.33,
      "z": 23.05,
      "w": 1.79,
      "d": 7.83,
      "h": 3.7,
      "facing": "N",
      "entryX": 30.42,
      "entryZ": 18.5,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 0.84,
      "exterior": false,
      "poly": [
        [
          -0.8,
          3.91
        ],
        [
          0.89,
          3.92
        ],
        [
          0.79,
          -3.91
        ],
        [
          -0.9,
          -3.92
        ]
      ],
      "desc": "Zapatería y marroquinería en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-065",
      "wpId": 2155,
      "slug": "play-pizza",
      "name": "Play Pizza",
      "category": "Restaurantes",
      "floor": "N3",
      "floors": [
        "N3"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "FF-13",
      "officialSource": "Plano Oficial SVG (Food Court 2N)",
      "zone": "Food Court · 2N (3er Piso)",
      "x": 9.88,
      "z": 33.19,
      "w": 6.5,
      "d": 1.2,
      "h": 3.7,
      "facing": "E",
      "entryX": 13.74,
      "entryZ": 31.63,
      "labelU": 0.496,
      "labelV": 0.5,
      "labelRadius": 0.56,
      "exterior": false,
      "poly": [
        [
          -3.25,
          -0.57
        ],
        [
          -3.24,
          0.55
        ],
        [
          3.16,
          0.56
        ],
        [
          3.25,
          -0.56
        ]
      ],
      "desc": "Restaurante, café o concepto gastronómico en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 12:00 a 23:00 hrs"
    },
    {
      "id": "GDL-066",
      "wpId": 2153,
      "slug": "pikolinos",
      "name": "Pikolinos",
      "category": "Zapaterías",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "G-11",
      "officialSource": "Plano Oficial SVG + INEGI 2026",
      "zone": "Domo Central",
      "x": -32.55,
      "z": 14.06,
      "w": 9.19,
      "d": 1.48,
      "h": 3.7,
      "facing": "E",
      "entryX": -27.61,
      "entryZ": 13.02,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 0.73,
      "exterior": false,
      "poly": [
        [
          3.99,
          -0.72
        ],
        [
          -4.6,
          -0.74
        ],
        [
          -4.58,
          0.73
        ],
        [
          4.59,
          0.75
        ]
      ],
      "desc": "Zapatería y marroquinería en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-067",
      "wpId": 2151,
      "slug": "pf-changs",
      "name": "P.F. Chang’s",
      "category": "Restaurantes",
      "floor": "PB",
      "floors": [
        "PB"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 2,
      "officialLocal": "IS3-3",
      "officialSource": "Plano Oficial SVG + INEGI 2026",
      "zone": "Zona Gourmet Exterior (PB)",
      "x": 12.05,
      "z": -62.31,
      "w": 11.07,
      "d": 12.39,
      "h": 4.2,
      "facing": "E",
      "entryX": 18.51,
      "entryZ": -63.12,
      "labelU": 0.507,
      "labelV": 0.5,
      "labelRadius": 5.36,
      "exterior": true,
      "poly": [
        [
          -5.04,
          6.19
        ],
        [
          5.35,
          6.19
        ],
        [
          5.53,
          -6.2
        ],
        [
          -5.53,
          -6.2
        ]
      ],
      "desc": "Restaurante, café o concepto gastronómico en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 12:00 a 23:00 hrs"
    },
    {
      "id": "GDL-068",
      "wpId": 2149,
      "slug": "petland",
      "name": "Petland",
      "category": "Hogar y Lifestyle",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "L-02 / L-03",
      "officialSource": "Plano Oficial SVG + INEGI 2026",
      "zone": "Pasillo Oriente · Liverpool",
      "x": 38.04,
      "z": 3.13,
      "w": 4.24,
      "d": 4.81,
      "h": 3.7,
      "facing": "W",
      "entryX": 34.95,
      "entryZ": 3.28,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 2.09,
      "exterior": false,
      "poly": [
        [
          -2.06,
          2.4
        ],
        [
          2.12,
          2.41
        ],
        [
          2.06,
          -2.39
        ],
        [
          -2.12,
          -2.4
        ]
      ],
      "desc": "Diseño para el hogar, descanso y estilo de vida en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-069",
      "wpId": 2147,
      "slug": "pavi-italy",
      "name": "Pavi Italy",
      "category": "Moda",
      "floor": "PB",
      "floors": [
        "PB"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "B-07",
      "officialSource": "Plano Oficial SVG + OSM GPS",
      "zone": "Domo Central",
      "x": -40.1,
      "z": 6.49,
      "w": 25.14,
      "d": 8.88,
      "h": 3.7,
      "facing": "E",
      "entryX": -26.85,
      "entryZ": 11.33,
      "labelU": 0.18,
      "labelV": 0.489,
      "labelRadius": 4.33,
      "exterior": false,
      "poly": [
        [
          12.19,
          2.91
        ],
        [
          12.33,
          1.56
        ],
        [
          12.57,
          0.53
        ],
        [
          1.82,
          0.51
        ],
        [
          1.76,
          -4.4
        ],
        [
          -12.57,
          -4.44
        ],
        [
          -12.45,
          4.39
        ],
        [
          12.24,
          4.44
        ]
      ],
      "desc": "Boutique de moda y tendencias en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-070",
      "wpId": 2145,
      "slug": "pandora",
      "name": "Pandora",
      "category": "Joyería y Óptica",
      "floor": "PB",
      "floors": [
        "PB"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "C-05",
      "officialSource": "Plano Oficial SVG + INEGI 2026",
      "zone": "Pasillo Oriente · Liverpool",
      "x": 22.65,
      "z": 9.61,
      "w": 3.71,
      "d": 4.43,
      "h": 3.7,
      "facing": "E",
      "entryX": 26.0,
      "entryZ": 10.85,
      "labelU": 0.388,
      "labelV": 0.719,
      "labelRadius": 1.24,
      "exterior": false,
      "poly": [
        [
          0.39,
          2.22
        ],
        [
          1.85,
          1.22
        ],
        [
          -1.86,
          -2.21
        ],
        [
          -1.77,
          2.21
        ]
      ],
      "desc": "Joyería fina, relojería u óptica en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-071",
      "wpId": 2546,
      "slug": "panda-china",
      "name": "Panda China",
      "category": "Restaurantes",
      "floor": "N3",
      "floors": [
        "N3"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "FF-16",
      "officialSource": "Plano Oficial SVG (Food Court 2N)",
      "zone": "Food Court · 2N (3er Piso)",
      "x": 9.49,
      "z": 27.81,
      "w": 5.77,
      "d": 1.2,
      "h": 3.7,
      "facing": "E",
      "entryX": 13.63,
      "entryZ": 26.75,
      "labelU": 0.485,
      "labelV": 0.5,
      "labelRadius": 0.52,
      "exterior": false,
      "poly": [
        [
          -2.86,
          -0.52
        ],
        [
          -2.88,
          0.51
        ],
        [
          2.53,
          0.52
        ],
        [
          2.89,
          -0.51
        ]
      ],
      "desc": "Restaurante, café o concepto gastronómico en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 12:00 a 23:00 hrs"
    },
    {
      "id": "GDL-072",
      "wpId": 2143,
      "slug": "oysho",
      "name": "Oysho",
      "category": "Moda",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 2,
      "officialLocal": "I-15 / I-16",
      "officialSource": "Plano Oficial SVG (Pasillo Moda 1N)",
      "zone": "Ala Norponiente · Bancos y Moda",
      "x": -73.59,
      "z": -2.77,
      "w": 3.84,
      "d": 11.64,
      "h": 4.2,
      "facing": "S",
      "entryX": -70.66,
      "entryZ": 4.01,
      "labelU": 0.496,
      "labelV": 0.404,
      "labelRadius": 1.85,
      "exterior": false,
      "poly": [
        [
          1.92,
          5.79
        ],
        [
          1.77,
          -5.81
        ],
        [
          -1.93,
          -5.82
        ],
        [
          -1.81,
          3.56
        ],
        [
          -1.06,
          4.01
        ],
        [
          -0.31,
          4.75
        ],
        [
          0.35,
          5.81
        ]
      ],
      "desc": "Boutique de moda y tendencias en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-073",
      "wpId": 2137,
      "slug": "opticas-lux",
      "name": "Ópticas LUX",
      "category": "Joyería y Óptica",
      "floor": "PB",
      "floors": [
        "PB"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "A-09",
      "officialSource": "Plano Oficial SVG + INEGI 2026",
      "zone": "Pasillo Sur-Oriente",
      "x": 16.94,
      "z": 21.26,
      "w": 1.9,
      "d": 8.99,
      "h": 3.7,
      "facing": "N",
      "entryX": 15.07,
      "entryZ": 15.77,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 0.89,
      "exterior": false,
      "poly": [
        [
          -0.84,
          4.5
        ],
        [
          0.95,
          4.5
        ],
        [
          0.84,
          -4.49
        ],
        [
          -0.95,
          -4.49
        ]
      ],
      "desc": "Joyería fina, relojería u óptica en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-074",
      "wpId": 2139,
      "slug": "opticalia-platino",
      "name": "Opticalia Platino",
      "category": "Joyería y Óptica",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "J-07",
      "officialSource": "Plano Oficial SVG (Ala Norponiente 1N)",
      "zone": "Ala Norponiente · Bancos y Moda",
      "x": -51.79,
      "z": -7.36,
      "w": 9.55,
      "d": 1.55,
      "h": 3.7,
      "facing": "W",
      "entryX": -57.34,
      "entryZ": -9.13,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 0.77,
      "exterior": false,
      "poly": [
        [
          -4.75,
          0.76
        ],
        [
          4.77,
          0.78
        ],
        [
          4.75,
          -0.75
        ],
        [
          -4.77,
          -0.77
        ]
      ],
      "desc": "Joyería fina, relojería u óptica en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-075",
      "wpId": 2135,
      "slug": "old-navy",
      "name": "Old Navy",
      "category": "Moda",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 2,
      "officialLocal": "T-03",
      "officialSource": "Plano Oficial SVG + OSM GPS",
      "zone": "Ala Sur-Poniente · Moda",
      "x": -44.98,
      "z": 31.42,
      "w": 14.41,
      "d": 18.32,
      "h": 4.2,
      "facing": "W",
      "entryX": -53.06,
      "entryZ": 31.92,
      "labelU": 0.452,
      "labelV": 0.529,
      "labelRadius": 6.39,
      "exterior": false,
      "poly": [
        [
          3.01,
          -6.87
        ],
        [
          2.98,
          -9.14
        ],
        [
          -7.21,
          -9.16
        ],
        [
          -7.01,
          6.14
        ],
        [
          5.6,
          9.16
        ],
        [
          5.79,
          -6.11
        ],
        [
          7.2,
          -5.08
        ],
        [
          7.18,
          -6.82
        ]
      ],
      "desc": "Boutique de moda y tendencias en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-076",
      "wpId": 2133,
      "slug": "nutrisa",
      "name": "Nutrisa",
      "category": "Restaurantes",
      "floor": "N3",
      "floors": [
        "N3"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "Q-09 / Q-10",
      "officialSource": "Plano Oficial SVG (galeriasgdl.mx)",
      "zone": "Pasillo Oriente · Liverpool",
      "x": 2.73,
      "z": 4.91,
      "w": 3.87,
      "d": 5.92,
      "h": 3.7,
      "facing": "S",
      "entryX": 1.94,
      "entryZ": 8.87,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 1.9,
      "exterior": false,
      "poly": [
        [
          -1.86,
          2.95
        ],
        [
          1.93,
          2.96
        ],
        [
          1.86,
          -2.95
        ],
        [
          -1.94,
          -2.96
        ]
      ],
      "desc": "Restaurante, café o concepto gastronómico en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 12:00 a 23:00 hrs"
    },
    {
      "id": "GDL-077",
      "wpId": 2131,
      "slug": "nike",
      "name": "Nike",
      "category": "Deportes",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 2,
      "officialLocal": "F-02",
      "officialSource": "Sitio Oficial Nike (Loc. F-2) + SVG",
      "zone": "Domo Central",
      "x": -5.05,
      "z": 26.55,
      "w": 12.96,
      "d": 14.9,
      "h": 4.2,
      "facing": "N",
      "entryX": -8.73,
      "entryZ": 21.75,
      "labelU": 0.455,
      "labelV": 0.695,
      "labelRadius": 2.8,
      "exterior": false,
      "poly": [
        [
          6.47,
          1.31
        ],
        [
          1.8,
          1.29
        ],
        [
          1.69,
          -7.45
        ],
        [
          0.05,
          -7.45
        ],
        [
          -0.97,
          -5.85
        ],
        [
          -2.24,
          -4.6
        ],
        [
          -3.66,
          -3.6
        ],
        [
          -3.54,
          5.62
        ],
        [
          -6.48,
          5.62
        ],
        [
          -6.46,
          7.45
        ],
        [
          -2.24,
          6.66
        ],
        [
          5.14,
          3.51
        ],
        [
          6.48,
          2.6
        ]
      ],
      "desc": "Tienda deportiva, calzado atlético o fitness en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-078",
      "wpId": 2129,
      "slug": "new-era",
      "name": "New Era",
      "category": "Deportes",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "F-11",
      "officialSource": "Plano Oficial SVG (Pasillo 1N)",
      "zone": "Pasillo Sur-Oriente",
      "x": 18.67,
      "z": 23.05,
      "w": 1.79,
      "d": 7.83,
      "h": 3.7,
      "facing": "N",
      "entryX": 20.45,
      "entryZ": 18.13,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 0.84,
      "exterior": false,
      "poly": [
        [
          -0.8,
          3.91
        ],
        [
          0.89,
          3.91
        ],
        [
          0.79,
          -3.92
        ],
        [
          -0.9,
          -3.92
        ]
      ],
      "desc": "Tienda deportiva, calzado atlético o fitness en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-079",
      "wpId": 2127,
      "slug": "new-balance",
      "name": "New Balance",
      "category": "Deportes",
      "floor": "PB",
      "floors": [
        "PB"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 2,
      "officialLocal": "A-15 / A-16",
      "officialSource": "Plano Oficial SVG + INEGI 2026",
      "zone": "Pasillo Sur-Oriente",
      "x": 32.5,
      "z": 21.3,
      "w": 3.63,
      "d": 9.0,
      "h": 4.2,
      "facing": "N",
      "entryX": 30.24,
      "entryZ": 15.8,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 1.76,
      "exterior": false,
      "poly": [
        [
          -1.7,
          4.49
        ],
        [
          1.82,
          4.5
        ],
        [
          1.7,
          -4.49
        ],
        [
          -1.81,
          -4.5
        ]
      ],
      "desc": "Tienda deportiva, calzado atlético o fitness en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-080",
      "wpId": 2545,
      "slug": "nespresso",
      "name": "Nespresso",
      "category": "Restaurantes",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 4,
      "officialLocal": "ESP-16",
      "officialSource": "Plano Oficial SVG (galeriasgdl.mx)",
      "zone": "Galería Central",
      "x": -86.5,
      "z": 5.22,
      "w": 2.28,
      "d": 2.22,
      "h": 1.2,
      "facing": "ALL",
      "entryX": -86.5,
      "entryZ": 5.22,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 1.09,
      "exterior": false,
      "poly": [
        [
          1.05,
          -0.42
        ],
        [
          0.8,
          -0.78
        ],
        [
          0.42,
          -1.03
        ],
        [
          -0.02,
          -1.11
        ],
        [
          -0.45,
          -1.03
        ],
        [
          -0.82,
          -0.79
        ],
        [
          -1.06,
          -0.43
        ],
        [
          -1.14,
          -0.0
        ],
        [
          -1.05,
          0.42
        ],
        [
          -0.8,
          0.78
        ],
        [
          -0.43,
          1.02
        ],
        [
          0.01,
          1.11
        ],
        [
          0.45,
          1.03
        ],
        [
          0.82,
          0.79
        ],
        [
          1.06,
          0.43
        ],
        [
          1.14,
          0.0
        ]
      ],
      "desc": "Restaurante, café o concepto gastronómico en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 12:00 a 23:00 hrs"
    },
    {
      "id": "GDL-081",
      "wpId": 2544,
      "slug": "myka",
      "name": "Myka",
      "category": "Restaurantes",
      "floor": "N3",
      "floors": [
        "N3"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "M-01",
      "officialSource": "Catálogo FUNO 2026 (plano SVG)",
      "zone": "Pasillo Oriente · Liverpool",
      "x": 43.13,
      "z": 25.47,
      "w": 2.24,
      "d": 11.49,
      "h": 3.7,
      "facing": "N",
      "entryX": 41.58,
      "entryZ": 18.72,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 1.05,
      "exterior": false,
      "poly": [
        [
          -0.97,
          5.74
        ],
        [
          1.12,
          5.74
        ],
        [
          0.98,
          -5.74
        ],
        [
          -1.12,
          -5.74
        ]
      ],
      "desc": "Restaurante, café o concepto gastronómico en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 12:00 a 23:00 hrs"
    },
    {
      "id": "GDL-082",
      "wpId": 2125,
      "slug": "mumuso",
      "name": "Mumuso",
      "category": "Hogar y Lifestyle",
      "floor": "N3",
      "floors": [
        "N3"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "U-04",
      "officialSource": "Plano Oficial SVG (Ala Sur-Poniente 2N)",
      "zone": "Ala Sur-Poniente · Hogar y Entretenimiento (2N)",
      "x": -47.15,
      "z": 26.45,
      "w": 8.28,
      "d": 2.14,
      "h": 3.7,
      "facing": "W",
      "entryX": -52.12,
      "entryZ": 24.38,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 1.06,
      "exterior": false,
      "poly": [
        [
          -4.11,
          1.06
        ],
        [
          4.14,
          1.08
        ],
        [
          4.11,
          -1.05
        ],
        [
          -4.14,
          -1.07
        ]
      ],
      "desc": "Diseño para el hogar, descanso y estilo de vida en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-083",
      "wpId": 2543,
      "slug": "movistar",
      "name": "Movistar",
      "category": "Bancos y Servicios",
      "floor": "N3",
      "floors": [
        "N3"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "Q-13",
      "officialSource": "Plano Oficial SVG + INEGI 2026",
      "zone": "Pasillo Oriente · Liverpool",
      "x": 19.92,
      "z": -0.4,
      "w": 9.74,
      "d": 4.23,
      "h": 3.7,
      "facing": "E",
      "entryX": 22.96,
      "entryZ": -2.75,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 2.1,
      "exterior": false,
      "poly": [
        [
          -4.82,
          2.1
        ],
        [
          4.87,
          2.12
        ],
        [
          3.89,
          0.3
        ],
        [
          2.99,
          -0.93
        ],
        [
          1.91,
          -2.1
        ],
        [
          -4.87,
          -2.11
        ]
      ],
      "desc": "Sucursal bancaria o servicios financieros en Plaza Galerías Guadalajara.",
      "hours": "Lun – Vie · 09:00 a 16:00 hrs"
    },
    {
      "id": "GDL-084",
      "wpId": 2542,
      "slug": "moshi-moshi",
      "name": "Moshi Moshi",
      "category": "Restaurantes",
      "floor": "N3",
      "floors": [
        "N3"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "FF-18",
      "officialSource": "Plano Oficial SVG (Food Court 2N)",
      "zone": "Food Court · 2N (3er Piso)",
      "x": 13.94,
      "z": 23.71,
      "w": 4.98,
      "d": 1.7,
      "h": 3.7,
      "facing": "S",
      "entryX": 14.07,
      "entryZ": 25.56,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 0.85,
      "exterior": false,
      "poly": [
        [
          -2.49,
          -0.85
        ],
        [
          -2.47,
          0.83
        ],
        [
          0.57,
          0.85
        ],
        [
          1.47,
          0.39
        ],
        [
          2.16,
          -0.2
        ],
        [
          2.49,
          -0.84
        ]
      ],
      "desc": "Restaurante, café o concepto gastronómico en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 12:00 a 23:00 hrs"
    },
    {
      "id": "GDL-085",
      "wpId": 2122,
      "slug": "momentos-by-bizarro",
      "name": "Momentos By Bizzarro",
      "category": "Joyería y Óptica",
      "floor": "N3",
      "floors": [
        "N3"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "M-06",
      "officialSource": "Catálogo FUNO 2026 (plano SVG)",
      "zone": "Pasillo Oriente · Liverpool",
      "x": 30.83,
      "z": 22.27,
      "w": 2.34,
      "d": 5.14,
      "h": 3.7,
      "facing": "N",
      "entryX": 28.93,
      "entryZ": 18.7,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 1.14,
      "exterior": false,
      "poly": [
        [
          -1.11,
          2.57
        ],
        [
          1.17,
          2.57
        ],
        [
          1.1,
          -2.57
        ],
        [
          -1.17,
          -2.57
        ]
      ],
      "desc": "Joyería fina, relojería u óptica en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-086",
      "wpId": 2120,
      "slug": "mobo",
      "name": "Mobo",
      "category": "Tecnología",
      "floor": "PB",
      "floors": [
        "PB"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "B-03",
      "officialSource": "Plano Oficial SVG + INEGI 2026",
      "zone": "Domo Central",
      "x": -22.96,
      "z": 27.18,
      "w": 9.52,
      "d": 1.48,
      "h": 3.7,
      "facing": "E",
      "entryX": -17.23,
      "entryZ": 25.47,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 0.73,
      "exterior": false,
      "poly": [
        [
          -4.74,
          0.73
        ],
        [
          4.76,
          0.75
        ],
        [
          4.75,
          -0.72
        ],
        [
          -4.76,
          -0.74
        ]
      ],
      "desc": "Electrónica, telefonía y accesorios en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-087",
      "wpId": 2118,
      "slug": "mixup",
      "name": "Mixup",
      "category": "Tecnología",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "K-12",
      "officialSource": "Plano Oficial SVG + INEGI 2026",
      "zone": "Pasillo Oriente · Liverpool",
      "x": 8.19,
      "z": 4.62,
      "w": 2.44,
      "d": 12.33,
      "h": 3.7,
      "facing": "S",
      "entryX": 10.42,
      "entryZ": 11.42,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 1.14,
      "exterior": false,
      "poly": [
        [
          -1.06,
          6.16
        ],
        [
          1.23,
          6.16
        ],
        [
          1.07,
          -6.17
        ],
        [
          -1.22,
          -6.17
        ]
      ],
      "desc": "Electrónica, telefonía y accesorios en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-088",
      "wpId": 2116,
      "slug": "miniso",
      "name": "Miniso",
      "category": "Hogar y Lifestyle",
      "floor": "N3",
      "floors": [
        "N3"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 2,
      "officialLocal": "Q-14",
      "officialSource": "Plano Oficial SVG (galeriasgdl.mx)",
      "zone": "Pasillo Oriente · Liverpool",
      "x": -9.37,
      "z": -4.93,
      "w": 4.16,
      "d": 18.44,
      "h": 4.2,
      "facing": "S",
      "entryX": -9.28,
      "entryZ": 5.46,
      "labelU": 0.556,
      "labelV": 0.423,
      "labelRadius": 1.73,
      "exterior": false,
      "poly": [
        [
          -1.6,
          -9.22
        ],
        [
          -1.4,
          6.38
        ],
        [
          -2.08,
          6.99
        ],
        [
          0.31,
          9.22
        ],
        [
          2.08,
          7.38
        ],
        [
          1.87,
          -9.22
        ]
      ],
      "desc": "Diseño para el hogar, descanso y estilo de vida en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-089",
      "wpId": 2114,
      "slug": "micromega",
      "name": "Micromega",
      "category": "Moda",
      "floor": "N3",
      "floors": [
        "N3"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "R-03",
      "officialSource": "Plano Oficial SVG (galeriasgdl.mx)",
      "zone": "Pasillo Oriente · Liverpool",
      "x": 37.79,
      "z": 2.23,
      "w": 1.72,
      "d": 4.02,
      "h": 3.7,
      "facing": "S",
      "entryX": 35.99,
      "entryZ": 4.26,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 0.83,
      "exterior": false,
      "poly": [
        [
          -0.8,
          2.0
        ],
        [
          0.86,
          2.01
        ],
        [
          0.81,
          -2.01
        ],
        [
          -0.86,
          -2.02
        ]
      ],
      "desc": "Boutique de moda y tendencias en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-090",
      "wpId": 2112,
      "slug": "michelll-accesorios",
      "name": "Michelle",
      "category": "Moda",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "I-08",
      "officialSource": "Catálogo FUNO 2026 (plano SVG)",
      "zone": "Ala Norponiente · Bancos y Moda",
      "x": -63.92,
      "z": -19.58,
      "w": 6.24,
      "d": 2.26,
      "h": 3.7,
      "facing": "E",
      "entryX": -59.81,
      "entryZ": -19.2,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 1.12,
      "exterior": false,
      "poly": [
        [
          -3.08,
          1.12
        ],
        [
          3.12,
          1.13
        ],
        [
          3.09,
          -1.11
        ],
        [
          -3.11,
          -1.13
        ]
      ],
      "desc": "Boutique de moda y tendencias en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-091",
      "wpId": 2110,
      "slug": "michel-domit",
      "name": "Michel Domit",
      "category": "Moda",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "F-06",
      "officialSource": "Plano Oficial SVG (galeriasgdl.mx)",
      "zone": "Pasillo Sur-Oriente",
      "x": 6.37,
      "z": 22.08,
      "w": 1.76,
      "d": 5.95,
      "h": 3.7,
      "facing": "N",
      "entryX": 4.67,
      "entryZ": 18.11,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 0.84,
      "exterior": false,
      "poly": [
        [
          -0.81,
          2.97
        ],
        [
          0.88,
          2.97
        ],
        [
          0.81,
          -2.97
        ],
        [
          -0.88,
          -2.97
        ]
      ],
      "desc": "Boutique de moda y tendencias en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-092",
      "wpId": 2108,
      "slug": "mc-donalds",
      "name": "Mc Donald’s",
      "category": "Restaurantes",
      "floor": "PB",
      "floors": [
        "PB"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 2,
      "officialLocal": "C-03",
      "officialSource": "Plano Oficial SVG + INEGI 2026",
      "zone": "Pasillo Oriente · Liverpool",
      "x": 18.11,
      "z": 1.14,
      "w": 19.68,
      "d": 5.84,
      "h": 4.2,
      "facing": "E",
      "entryX": 28.93,
      "entryZ": 2.98,
      "labelU": 0.82,
      "labelV": 0.526,
      "labelRadius": 2.65,
      "exterior": false,
      "poly": [
        [
          9.81,
          0.72
        ],
        [
          9.31,
          -1.18
        ],
        [
          8.49,
          -2.89
        ],
        [
          -8.16,
          -2.92
        ],
        [
          -9.84,
          -1.3
        ],
        [
          -9.8,
          1.85
        ],
        [
          -5.05,
          1.87
        ],
        [
          -5.06,
          1.02
        ],
        [
          4.31,
          1.04
        ],
        [
          4.34,
          2.9
        ],
        [
          9.84,
          2.92
        ]
      ],
      "desc": "Restaurante, café o concepto gastronómico en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 12:00 a 23:00 hrs"
    },
    {
      "id": "GDL-093",
      "wpId": 2106,
      "slug": "mc-carthys",
      "name": "Mc Carthy’s",
      "category": "Restaurantes",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 2,
      "officialLocal": "IS3 1N (Sur)",
      "officialSource": "Plano Oficial SVG + OSM GPS",
      "zone": "Zona Gourmet Exterior (1N)",
      "x": 12.1,
      "z": -54.62,
      "w": 10.84,
      "d": 19.34,
      "h": 4.2,
      "facing": "S",
      "entryX": 18.25,
      "entryZ": -45.65,
      "labelU": 0.514,
      "labelV": 0.273,
      "labelRadius": 5.19,
      "exterior": true,
      "poly": [
        [
          -4.65,
          9.61
        ],
        [
          5.14,
          9.67
        ],
        [
          5.42,
          -9.67
        ],
        [
          -5.41,
          -9.67
        ]
      ],
      "desc": "Restaurante, café o concepto gastronómico en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 12:00 a 23:00 hrs"
    },
    {
      "id": "GDL-094",
      "wpId": 2102,
      "slug": "marti",
      "name": "Martí",
      "category": "Moda",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "I-10",
      "officialSource": "Catálogo FUNO 2026 (plano SVG)",
      "zone": "Ala Norponiente · Bancos y Moda",
      "x": -63.56,
      "z": -10.45,
      "w": 5.67,
      "d": 1.66,
      "h": 3.7,
      "facing": "E",
      "entryX": -59.74,
      "entryZ": -10.57,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 0.83,
      "exterior": false,
      "poly": [
        [
          -2.82,
          0.82
        ],
        [
          2.83,
          0.84
        ],
        [
          2.81,
          -0.81
        ],
        [
          -2.84,
          -0.83
        ]
      ],
      "desc": "Boutique de moda y tendencias en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-095",
      "wpId": 2100,
      "slug": "malayerba",
      "name": "Malayerba",
      "category": "Restaurantes",
      "floor": "PB",
      "floors": [
        "PB"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 2,
      "officialLocal": "IS3-04",
      "officialSource": "Plano Oficial SVG (Zona Gourmet PB)",
      "zone": "Zona Gourmet Exterior (PB)",
      "x": 12.22,
      "z": -49.97,
      "w": 10.33,
      "d": 10.05,
      "h": 4.2,
      "facing": "S",
      "entryX": 12.51,
      "entryZ": -43.98,
      "labelU": 0.506,
      "labelV": 0.497,
      "labelRadius": 4.99,
      "exterior": true,
      "poly": [
        [
          -4.77,
          4.96
        ],
        [
          5.02,
          5.02
        ],
        [
          5.17,
          -5.02
        ],
        [
          -5.17,
          -5.02
        ]
      ],
      "desc": "Restaurante, café o concepto gastronómico en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 12:00 a 23:00 hrs"
    },
    {
      "id": "GDL-096",
      "wpId": 2541,
      "slug": "maja",
      "name": "Maja",
      "category": "Moda",
      "floor": "PB",
      "floors": [
        "PB"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "B-01",
      "officialSource": "Plano Oficial SVG (Domo Central)",
      "zone": "Domo Central",
      "x": -22.89,
      "z": 32.33,
      "w": 9.54,
      "d": 2.82,
      "h": 3.7,
      "facing": "E",
      "entryX": -17.35,
      "entryZ": 34.84,
      "labelU": 0.766,
      "labelV": 0.447,
      "labelRadius": 1.24,
      "exterior": false,
      "poly": [
        [
          -4.73,
          -0.61
        ],
        [
          -3.13,
          -0.05
        ],
        [
          0.43,
          0.86
        ],
        [
          4.77,
          1.41
        ],
        [
          4.73,
          -1.39
        ],
        [
          -4.77,
          -1.41
        ]
      ],
      "desc": "Boutique de moda y tendencias en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-097",
      "wpId": 2096,
      "slug": "luuna",
      "name": "Luuna",
      "category": "Hogar y Lifestyle",
      "floor": "N3",
      "floors": [
        "N3"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 2,
      "officialLocal": "M-04 / M-05",
      "officialSource": "Plano Oficial SVG + INEGI 2026",
      "zone": "Pasillo Oriente · Liverpool",
      "x": 34.14,
      "z": 22.32,
      "w": 2.85,
      "d": 5.14,
      "h": 4.2,
      "facing": "N",
      "entryX": 31.71,
      "entryZ": 18.74,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 1.39,
      "exterior": false,
      "poly": [
        [
          -1.36,
          2.56
        ],
        [
          1.42,
          2.57
        ],
        [
          1.36,
          -2.57
        ],
        [
          -1.43,
          -2.57
        ]
      ],
      "desc": "Diseño para el hogar, descanso y estilo de vida en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-098",
      "wpId": 2094,
      "slug": "log-on",
      "name": "Log-on",
      "category": "Moda",
      "floor": "PB",
      "floors": [
        "PB"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 2,
      "officialLocal": "S-05",
      "officialSource": "Plano Oficial SVG (galeriasgdl.mx)",
      "zone": "Ala Sur-Poniente · Moda",
      "x": -66.07,
      "z": 35.79,
      "w": 13.53,
      "d": 9.08,
      "h": 4.2,
      "facing": "E",
      "entryX": -58.36,
      "entryZ": 30.91,
      "labelU": 0.32,
      "labelV": 0.628,
      "labelRadius": 3.37,
      "exterior": false,
      "poly": [
        [
          -6.68,
          4.52
        ],
        [
          0.37,
          4.54
        ],
        [
          6.76,
          -0.37
        ],
        [
          6.71,
          -4.53
        ],
        [
          -0.03,
          -4.54
        ],
        [
          0.0,
          -2.21
        ],
        [
          -6.76,
          -2.22
        ]
      ],
      "desc": "Boutique de moda y tendencias en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-099",
      "wpId": 2092,
      "slug": "locccitane",
      "name": "L’Occitane",
      "category": "Salud y Belleza",
      "floor": "PB",
      "floors": [
        "PB"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "A-08",
      "officialSource": "Plano Oficial SVG + INEGI 2026",
      "zone": "Pasillo Sur-Oriente",
      "x": 14.35,
      "z": 21.26,
      "w": 1.9,
      "d": 8.99,
      "h": 3.7,
      "facing": "N",
      "entryX": 14.69,
      "entryZ": 15.76,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 0.89,
      "exterior": false,
      "poly": [
        [
          -0.84,
          4.49
        ],
        [
          0.95,
          4.49
        ],
        [
          0.83,
          -4.49
        ],
        [
          -0.95,
          -4.5
        ]
      ],
      "desc": "Cosméticos, cuidado personal y bienestar en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-100",
      "wpId": 2540,
      "slug": "liverpool-cac",
      "name": "Liverpool CAC",
      "category": "Departamentales",
      "floor": "N3",
      "floors": [
        "N3"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "O-10",
      "officialSource": "Plano Oficial SVG (galeriasgdl.mx)",
      "zone": "Ala Norponiente · Moda y Fitness (2N)",
      "x": -93.44,
      "z": -6.08,
      "w": 4.92,
      "d": 12.31,
      "h": 3.7,
      "facing": "S",
      "entryX": -92.93,
      "entryZ": 0.67,
      "labelU": 0.422,
      "labelV": 0.18,
      "labelRadius": 1.92,
      "exterior": false,
      "poly": [
        [
          -2.33,
          6.15
        ],
        [
          -0.49,
          6.15
        ],
        [
          -0.6,
          -2.17
        ],
        [
          2.46,
          -2.16
        ],
        [
          2.41,
          -6.14
        ],
        [
          -2.46,
          -6.15
        ]
      ],
      "desc": "Tienda departamental ancla en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-101",
      "wpId": 2089,
      "slug": "liverpool",
      "name": "Liverpool",
      "category": "Departamentales",
      "floor": "PB",
      "floors": [
        "PB",
        "N2",
        "N3"
      ],
      "multiLevel": true,
      "threeLevels": true,
      "priority": 1,
      "officialLocal": "Ancla 01",
      "officialSource": "Plano Oficial SVG + INEGI 2026",
      "zone": "Ancla Oriente · Liverpool",
      "x": 60.19,
      "z": 12.46,
      "w": 48.57,
      "d": 56.47,
      "h": 4.8,
      "facing": "W",
      "entryX": 44.77,
      "entryZ": 11.46,
      "labelU": 0.601,
      "labelV": 0.543,
      "labelRadius": 19.29,
      "exterior": false,
      "poly": [
        [
          1.54,
          -28.22
        ],
        [
          0.35,
          -28.23
        ],
        [
          -4.06,
          -27.81
        ],
        [
          -9.21,
          -26.28
        ],
        [
          -13.83,
          -26.25
        ],
        [
          -13.9,
          -25.12
        ],
        [
          -14.73,
          -25.15
        ],
        [
          -14.16,
          19.54
        ],
        [
          -24.29,
          19.52
        ],
        [
          -24.18,
          28.14
        ],
        [
          18.68,
          28.24
        ],
        [
          20.7,
          28.16
        ],
        [
          21.02,
          13.32
        ],
        [
          22.68,
          11.2
        ],
        [
          22.68,
          10.98
        ],
        [
          23.25,
          9.44
        ],
        [
          24.16,
          5.39
        ],
        [
          24.28,
          -0.49
        ],
        [
          22.44,
          -7.53
        ],
        [
          22.43,
          -8.07
        ],
        [
          20.48,
          -10.66
        ],
        [
          20.41,
          -26.14
        ],
        [
          11.51,
          -26.16
        ]
      ],
      "desc": "Tienda departamental ancla en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs",
      "polyByFloor": {
        "PB": {
          "x": 60.19,
          "z": 12.46,
          "w": 48.57,
          "d": 56.47,
          "entryX": 44.77,
          "entryZ": 11.46,
          "facing": "W",
          "labelU": 0.601,
          "labelV": 0.543,
          "labelRadius": 19.29,
          "poly": [
            [
              1.54,
              -28.22
            ],
            [
              0.35,
              -28.23
            ],
            [
              -4.06,
              -27.81
            ],
            [
              -9.21,
              -26.28
            ],
            [
              -13.83,
              -26.25
            ],
            [
              -13.9,
              -25.12
            ],
            [
              -14.73,
              -25.15
            ],
            [
              -14.16,
              19.54
            ],
            [
              -24.29,
              19.52
            ],
            [
              -24.18,
              28.14
            ],
            [
              18.68,
              28.24
            ],
            [
              20.7,
              28.16
            ],
            [
              21.02,
              13.32
            ],
            [
              22.68,
              11.2
            ],
            [
              22.68,
              10.98
            ],
            [
              23.25,
              9.44
            ],
            [
              24.16,
              5.39
            ],
            [
              24.28,
              -0.49
            ],
            [
              22.44,
              -7.53
            ],
            [
              22.43,
              -8.07
            ],
            [
              20.48,
              -10.66
            ],
            [
              20.41,
              -26.14
            ],
            [
              11.51,
              -26.16
            ]
          ]
        },
        "N2": {
          "x": 61.01,
          "z": 14.77,
          "w": 48.96,
          "d": 59.4,
          "entryX": 45.67,
          "entryZ": 14.68,
          "facing": "W",
          "labelU": 0.6,
          "labelV": 0.488,
          "labelRadius": 19.18,
          "poly": [
            [
              -14.71,
              -27.55
            ],
            [
              -14.72,
              -27.43
            ],
            [
              -15.47,
              -27.39
            ],
            [
              -14.68,
              -26.75
            ],
            [
              -14.1,
              18.52
            ],
            [
              -24.48,
              18.5
            ],
            [
              -24.37,
              26.6
            ],
            [
              -6.67,
              26.24
            ],
            [
              -4.69,
              28.12
            ],
            [
              0.18,
              29.51
            ],
            [
              5.07,
              29.7
            ],
            [
              9.24,
              28.78
            ],
            [
              12.35,
              26.14
            ],
            [
              19.88,
              25.85
            ],
            [
              20.2,
              11.01
            ],
            [
              23.25,
              7.11
            ],
            [
              24.35,
              3.83
            ],
            [
              24.48,
              -1.97
            ],
            [
              22.45,
              -8.98
            ],
            [
              22.44,
              -9.28
            ],
            [
              19.66,
              -12.97
            ],
            [
              19.59,
              -27.25
            ],
            [
              11.66,
              -27.27
            ],
            [
              9.74,
              -28.08
            ],
            [
              4.3,
              -29.42
            ],
            [
              -4.31,
              -29.71
            ]
          ]
        },
        "N3": {
          "x": 58.92,
          "z": 13.84,
          "w": 48.63,
          "d": 58.85,
          "entryX": 43.81,
          "entryZ": 12.71,
          "facing": "W",
          "labelU": 0.604,
          "labelV": 0.514,
          "labelRadius": 19.16,
          "poly": [
            [
              -14.43,
              -26.58
            ],
            [
              -13.86,
              18.15
            ],
            [
              -24.32,
              18.13
            ],
            [
              -24.2,
              27.47
            ],
            [
              -20.04,
              27.48
            ],
            [
              -4.58,
              27.17
            ],
            [
              -3.74,
              27.97
            ],
            [
              -3.27,
              28.15
            ],
            [
              1.0,
              29.2
            ],
            [
              7.04,
              29.42
            ],
            [
              13.81,
              27.61
            ],
            [
              14.44,
              27.07
            ],
            [
              21.97,
              26.78
            ],
            [
              22.29,
              11.94
            ],
            [
              22.56,
              11.59
            ],
            [
              22.53,
              9.32
            ],
            [
              23.16,
              7.78
            ],
            [
              24.17,
              3.73
            ],
            [
              24.31,
              -2.12
            ],
            [
              22.3,
              -9.06
            ],
            [
              22.27,
              -11.36
            ],
            [
              21.75,
              -12.04
            ],
            [
              21.68,
              -27.13
            ],
            [
              11.63,
              -27.15
            ],
            [
              9.73,
              -27.95
            ],
            [
              4.35,
              -29.28
            ],
            [
              -0.29,
              -29.43
            ],
            [
              -2.79,
              -29.19
            ],
            [
              -7.94,
              -27.66
            ],
            [
              -12.56,
              -27.63
            ],
            [
              -12.63,
              -26.5
            ]
          ]
        }
      }
    },
    {
      "id": "GDL-102",
      "wpId": 2087,
      "slug": "levis",
      "name": "Levi’s",
      "category": "Moda",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 2,
      "officialLocal": "J-04",
      "officialSource": "Plano Oficial SVG + INEGI 2026",
      "zone": "Ala Norponiente · Bancos y Moda",
      "x": -49.03,
      "z": -0.17,
      "w": 4.24,
      "d": 6.55,
      "h": 4.2,
      "facing": "S",
      "entryX": -46.17,
      "entryZ": 4.1,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 2.08,
      "exterior": false,
      "poly": [
        [
          -2.03,
          3.26
        ],
        [
          2.12,
          3.27
        ],
        [
          2.04,
          -3.27
        ],
        [
          -2.12,
          -3.28
        ]
      ],
      "desc": "Boutique de moda y tendencias en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-103",
      "wpId": 2085,
      "slug": "lego",
      "name": "Lego",
      "category": "Entretenimiento",
      "floor": "PB",
      "floors": [
        "PB"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 2,
      "officialLocal": "AC-100",
      "officialSource": "Plano Oficial SVG + INEGI 2026",
      "zone": "Domo Central",
      "x": -15.91,
      "z": 14.02,
      "w": 7.69,
      "d": 7.48,
      "h": 4.2,
      "facing": "E",
      "entryX": -11.13,
      "entryZ": 13.63,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 3.66,
      "exterior": false,
      "poly": [
        [
          3.52,
          -1.45
        ],
        [
          2.68,
          -2.64
        ],
        [
          1.45,
          -3.44
        ],
        [
          -0.05,
          -3.74
        ],
        [
          -1.54,
          -3.45
        ],
        [
          -2.75,
          -2.65
        ],
        [
          -3.56,
          -1.46
        ],
        [
          -3.84,
          -0.01
        ],
        [
          -3.52,
          1.44
        ],
        [
          -2.69,
          2.63
        ],
        [
          -1.45,
          3.44
        ],
        [
          0.05,
          3.74
        ],
        [
          1.54,
          3.45
        ],
        [
          2.75,
          2.65
        ],
        [
          3.56,
          1.46
        ],
        [
          3.84,
          0.01
        ]
      ],
      "desc": "Cine, entretenimiento familiar o librería en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-104",
      "wpId": 2082,
      "slug": "lefties",
      "name": "Lefties",
      "category": "Moda",
      "floor": "N3",
      "floors": [
        "N3"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 1,
      "officialLocal": "SAC-04 (ex Best Buy)",
      "officialSource": "Plano Oficial SVG + Players of Life",
      "zone": "Ala Norponiente · Moda y Fitness (2N)",
      "x": -56.82,
      "z": -15.3,
      "w": 42.18,
      "d": 31.58,
      "h": 4.8,
      "facing": "S",
      "entryX": -49.13,
      "entryZ": 0.59,
      "labelU": 0.754,
      "labelV": 0.453,
      "labelRadius": 10.23,
      "exterior": false,
      "poly": [
        [
          -14.65,
          -2.27
        ],
        [
          -9.88,
          -2.26
        ],
        [
          -5.0,
          2.45
        ],
        [
          -0.23,
          2.46
        ],
        [
          4.4,
          6.92
        ],
        [
          4.52,
          15.78
        ],
        [
          6.69,
          15.79
        ],
        [
          6.65,
          12.21
        ],
        [
          13.28,
          12.23
        ],
        [
          13.26,
          10.31
        ],
        [
          18.28,
          10.32
        ],
        [
          18.22,
          5.47
        ],
        [
          21.09,
          5.48
        ],
        [
          20.87,
          -11.92
        ],
        [
          9.09,
          -11.94
        ],
        [
          9.08,
          -13.11
        ],
        [
          8.4,
          -13.12
        ],
        [
          8.34,
          -15.72
        ],
        [
          5.83,
          -15.79
        ],
        [
          -0.8,
          -15.35
        ],
        [
          -0.74,
          -10.94
        ],
        [
          -8.53,
          -10.96
        ],
        [
          -10.27,
          -13.29
        ],
        [
          -14.06,
          -11.97
        ],
        [
          -17.62,
          -10.34
        ],
        [
          -21.09,
          -8.49
        ]
      ],
      "desc": "Boutique de moda y tendencias en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-105",
      "wpId": 2080,
      "slug": "laser-clinic",
      "name": "Laser Clinic",
      "category": "Salud y Belleza",
      "floor": "N3",
      "floors": [
        "N3"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "N-07",
      "officialSource": "Catálogo FUNO 2026 (plano SVG)",
      "zone": "Domo Central",
      "x": -7.56,
      "z": 25.57,
      "w": 1.73,
      "d": 11.82,
      "h": 3.7,
      "facing": "N",
      "entryX": -9.32,
      "entryZ": 20.25,
      "labelU": 0.504,
      "labelV": 0.529,
      "labelRadius": 0.79,
      "exterior": false,
      "poly": [
        [
          -0.7,
          5.91
        ],
        [
          0.87,
          5.48
        ],
        [
          0.73,
          -5.91
        ],
        [
          0.24,
          -5.91
        ],
        [
          -0.86,
          -4.8
        ]
      ],
      "desc": "Cosméticos, cuidado personal y bienestar en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-106",
      "wpId": 2078,
      "slug": "lacoste",
      "name": "Lacoste",
      "category": "Moda",
      "floor": "PB",
      "floors": [
        "PB"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 2,
      "officialLocal": "S-02",
      "officialSource": "Plano Oficial SVG (Ala Sur-Poniente)",
      "zone": "Ala Sur-Poniente · Moda",
      "x": -46.7,
      "z": 18.68,
      "w": 16.61,
      "d": 4.17,
      "h": 4.2,
      "facing": "W",
      "entryX": -55.98,
      "entryZ": 15.59,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 2.07,
      "exterior": false,
      "poly": [
        [
          -8.25,
          2.05
        ],
        [
          8.3,
          2.08
        ],
        [
          8.25,
          -2.05
        ],
        [
          -8.3,
          -2.08
        ]
      ],
      "desc": "Boutique de moda y tendencias en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-107",
      "wpId": 2077,
      "slug": "la-gran-lucha",
      "name": "La Gran Lucha",
      "category": "Restaurantes",
      "floor": "N3",
      "floors": [
        "N3"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "M-08",
      "officialSource": "Catálogo FUNO 2026 (plano SVG)",
      "zone": "Pasillo Oriente · Liverpool",
      "x": 25.0,
      "z": 20.9,
      "w": 3.11,
      "d": 2.62,
      "h": 3.7,
      "facing": "E",
      "entryX": 27.43,
      "entryZ": 18.59,
      "labelU": 0.594,
      "labelV": 0.537,
      "labelRadius": 1.19,
      "exterior": false,
      "poly": [
        [
          -0.57,
          -0.9
        ],
        [
          -1.31,
          0.01
        ],
        [
          -1.55,
          1.31
        ],
        [
          1.56,
          1.31
        ],
        [
          1.53,
          -1.31
        ],
        [
          0.96,
          -1.31
        ]
      ],
      "desc": "Restaurante, café o concepto gastronómico en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 12:00 a 23:00 hrs"
    },
    {
      "id": "GDL-108",
      "wpId": 2074,
      "slug": "la-flor-de-cordoba",
      "name": "La Flor de Cordoba",
      "category": "Restaurantes",
      "floor": "N3",
      "floors": [
        "N3"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "N-18",
      "officialSource": "Plano Oficial SVG (galeriasgdl.mx)",
      "zone": "Domo Central",
      "x": -36.94,
      "z": 9.69,
      "w": 2.38,
      "d": 3.18,
      "h": 3.7,
      "facing": "N",
      "entryX": -34.81,
      "entryZ": 7.11,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 1.17,
      "exterior": false,
      "poly": [
        [
          -1.15,
          1.58
        ],
        [
          1.19,
          1.59
        ],
        [
          1.15,
          -1.59
        ],
        [
          -1.2,
          -1.59
        ]
      ],
      "desc": "Restaurante, café o concepto gastronómico en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 12:00 a 23:00 hrs"
    },
    {
      "id": "GDL-109",
      "wpId": 2378,
      "slug": "la-crepe-parisienne-isla",
      "name": "La Crepe Parisienne Isla",
      "category": "Restaurantes",
      "floor": "PB",
      "floors": [
        "PB"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 4,
      "officialLocal": "K-04 (Isla)",
      "officialSource": "Plano Oficial SVG (Domo Central)",
      "zone": "Pasillo Oriente · Liverpool",
      "x": -22.0,
      "z": 10.19,
      "w": 2.28,
      "d": 2.22,
      "h": 1.2,
      "facing": "ALL",
      "entryX": -22.0,
      "entryZ": 10.19,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 1.09,
      "exterior": false,
      "poly": [
        [
          1.05,
          -0.42
        ],
        [
          0.79,
          -0.78
        ],
        [
          0.42,
          -1.02
        ],
        [
          -0.02,
          -1.11
        ],
        [
          -0.45,
          -1.03
        ],
        [
          -0.82,
          -0.79
        ],
        [
          -1.06,
          -0.43
        ],
        [
          -1.15,
          -0.0
        ],
        [
          -1.05,
          0.42
        ],
        [
          -0.8,
          0.78
        ],
        [
          -0.43,
          1.03
        ],
        [
          0.01,
          1.11
        ],
        [
          0.45,
          1.03
        ],
        [
          0.81,
          0.79
        ],
        [
          1.06,
          0.43
        ],
        [
          1.14,
          0.0
        ]
      ],
      "desc": "Restaurante, café o concepto gastronómico en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 12:00 a 23:00 hrs"
    },
    {
      "id": "GDL-110",
      "wpId": 2072,
      "slug": "la-crepe-parisienne",
      "name": "La Crepe Parisienne",
      "category": "Restaurantes",
      "floor": "PB",
      "floors": [
        "PB"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "S-08",
      "officialSource": "Plano Oficial SVG + INEGI 2026",
      "zone": "Ala Sur-Poniente · Moda",
      "x": -57.11,
      "z": 8.63,
      "w": 2.2,
      "d": 4.71,
      "h": 3.7,
      "facing": "S",
      "entryX": -56.97,
      "entryZ": 11.98,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 1.07,
      "exterior": false,
      "poly": [
        [
          -1.04,
          2.35
        ],
        [
          1.1,
          2.35
        ],
        [
          1.04,
          -2.35
        ],
        [
          -1.1,
          -2.35
        ]
      ],
      "desc": "Restaurante, café o concepto gastronómico en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 12:00 a 23:00 hrs"
    },
    {
      "id": "GDL-111",
      "wpId": 2539,
      "slug": "la-ciudad-de-colima",
      "name": "La Ciudad de Colima",
      "category": "Restaurantes",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 4,
      "officialLocal": "K-28",
      "officialSource": "Plano Oficial SVG (galeriasgdl.mx)",
      "zone": "Pasillo Oriente · Liverpool",
      "x": -46.92,
      "z": 5.41,
      "w": 2.28,
      "d": 2.22,
      "h": 1.2,
      "facing": "ALL",
      "entryX": -46.92,
      "entryZ": 5.41,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 1.09,
      "exterior": false,
      "poly": [
        [
          1.05,
          -0.42
        ],
        [
          0.79,
          -0.79
        ],
        [
          0.42,
          -1.03
        ],
        [
          -0.02,
          -1.11
        ],
        [
          -0.45,
          -1.03
        ],
        [
          -0.82,
          -0.79
        ],
        [
          -1.06,
          -0.43
        ],
        [
          -1.15,
          -0.01
        ],
        [
          -1.05,
          0.42
        ],
        [
          -0.8,
          0.78
        ],
        [
          -0.43,
          1.02
        ],
        [
          0.01,
          1.11
        ],
        [
          0.45,
          1.02
        ],
        [
          0.81,
          0.78
        ],
        [
          1.06,
          0.42
        ],
        [
          1.14,
          0.0
        ]
      ],
      "desc": "Restaurante, café o concepto gastronómico en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 12:00 a 23:00 hrs"
    },
    {
      "id": "GDL-112",
      "wpId": 2070,
      "slug": "la-casa-de-las-carcasas",
      "name": "La Casa de las Carcasas",
      "category": "Tecnología",
      "floor": "PB",
      "floors": [
        "PB"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 4,
      "officialLocal": "K-09",
      "officialSource": "Plano Oficial SVG (Pasillo PB)",
      "zone": "Pasillo Oriente · Liverpool",
      "x": -14.94,
      "z": 5.09,
      "w": 2.28,
      "d": 2.22,
      "h": 1.2,
      "facing": "ALL",
      "entryX": -14.94,
      "entryZ": 5.09,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 1.09,
      "exterior": false,
      "poly": [
        [
          1.05,
          -0.42
        ],
        [
          0.8,
          -0.78
        ],
        [
          0.42,
          -1.03
        ],
        [
          -0.02,
          -1.11
        ],
        [
          -0.45,
          -1.03
        ],
        [
          -0.82,
          -0.79
        ],
        [
          -1.06,
          -0.43
        ],
        [
          -1.14,
          -0.0
        ],
        [
          -1.05,
          0.42
        ],
        [
          -0.8,
          0.78
        ],
        [
          -0.42,
          1.02
        ],
        [
          0.01,
          1.11
        ],
        [
          0.45,
          1.03
        ],
        [
          0.82,
          0.79
        ],
        [
          1.06,
          0.43
        ],
        [
          1.14,
          0.0
        ]
      ],
      "desc": "Electrónica, telefonía y accesorios en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-113",
      "wpId": 2538,
      "slug": "korean-code-82",
      "name": "Korean Code (82)",
      "category": "Salud y Belleza",
      "floor": "N3",
      "floors": [
        "N3"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "N-09",
      "officialSource": "Catálogo FUNO 2026 (plano SVG)",
      "zone": "Domo Central",
      "x": -12.58,
      "z": 27.43,
      "w": 2.03,
      "d": 9.63,
      "h": 3.7,
      "facing": "N",
      "entryX": -10.7,
      "entryZ": 21.58,
      "labelU": 0.506,
      "labelV": 0.514,
      "labelRadius": 0.94,
      "exterior": false,
      "poly": [
        [
          -0.85,
          4.82
        ],
        [
          1.01,
          4.67
        ],
        [
          0.89,
          -4.82
        ],
        [
          -1.02,
          -4.39
        ]
      ],
      "desc": "Cosméticos, cuidado personal y bienestar en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-114",
      "wpId": 2259,
      "slug": "victorinox",
      "name": "KNIFE LAB",
      "category": "Hogar y Lifestyle",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "E-02",
      "officialSource": "Plano Oficial SVG (Pasillo Oriente 1N)",
      "zone": "Pasillo Oriente · Liverpool",
      "x": 34.78,
      "z": 23.06,
      "w": 1.79,
      "d": 7.83,
      "h": 3.7,
      "facing": "N",
      "entryX": 32.88,
      "entryZ": 18.5,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 0.84,
      "exterior": false,
      "poly": [
        [
          -0.79,
          3.91
        ],
        [
          0.9,
          3.91
        ],
        [
          0.8,
          -3.92
        ],
        [
          -0.89,
          -3.92
        ]
      ],
      "desc": "Diseño para el hogar, descanso y estilo de vida en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-115",
      "wpId": 2068,
      "slug": "kielhs",
      "name": "Kiehl’s",
      "category": "Salud y Belleza",
      "floor": "PB",
      "floors": [
        "PB"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "B-02",
      "officialSource": "Plano Oficial SVG (Domo Central)",
      "zone": "Domo Central",
      "x": -22.93,
      "z": 29.43,
      "w": 9.52,
      "d": 1.48,
      "h": 3.7,
      "facing": "E",
      "entryX": -17.43,
      "entryZ": 31.17,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 0.73,
      "exterior": false,
      "poly": [
        [
          -4.74,
          0.72
        ],
        [
          4.76,
          0.74
        ],
        [
          4.74,
          -0.72
        ],
        [
          -4.76,
          -0.74
        ]
      ],
      "desc": "Cosméticos, cuidado personal y bienestar en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-116",
      "wpId": 2066,
      "slug": "kfc",
      "name": "KFC",
      "category": "Restaurantes",
      "floor": "N3",
      "floors": [
        "N3"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "FF-04",
      "officialSource": "Plano Oficial SVG (Food Court 2N)",
      "zone": "Food Court · 2N (3er Piso)",
      "x": 31.13,
      "z": 29.51,
      "w": 6.82,
      "d": 1.2,
      "h": 3.7,
      "facing": "W",
      "entryX": 27.16,
      "entryZ": 28.87,
      "labelU": 0.517,
      "labelV": 0.499,
      "labelRadius": 0.46,
      "exterior": false,
      "poly": [
        [
          -3.41,
          0.46
        ],
        [
          3.4,
          0.47
        ],
        [
          3.39,
          -0.46
        ],
        [
          -2.93,
          -0.47
        ]
      ],
      "desc": "Restaurante, café o concepto gastronómico en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 12:00 a 23:00 hrs"
    },
    {
      "id": "GDL-117",
      "wpId": 2064,
      "slug": "kedma",
      "name": "Kedma",
      "category": "Salud y Belleza",
      "floor": "PB",
      "floors": [
        "PB"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "A-05",
      "officialSource": "Plano Oficial SVG + INEGI 2026",
      "zone": "Pasillo Sur-Oriente",
      "x": 6.52,
      "z": 20.49,
      "w": 1.88,
      "d": 7.49,
      "h": 3.7,
      "facing": "N",
      "entryX": 4.57,
      "entryZ": 15.93,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 0.89,
      "exterior": false,
      "poly": [
        [
          -0.85,
          3.74
        ],
        [
          0.94,
          3.74
        ],
        [
          0.85,
          -3.74
        ],
        [
          -0.94,
          -3.75
        ]
      ],
      "desc": "Cosméticos, cuidado personal y bienestar en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-118",
      "wpId": 2062,
      "slug": "karne-garibaldi",
      "name": "Karne Garibaldi",
      "category": "Restaurantes",
      "floor": "N3",
      "floors": [
        "N3"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "FF-10",
      "officialSource": "Plano Oficial SVG + INEGI 2026",
      "zone": "Food Court · 2N (3er Piso)",
      "x": 11.28,
      "z": 39.31,
      "w": 6.98,
      "d": 1.49,
      "h": 3.7,
      "facing": "E",
      "entryX": 15.9,
      "entryZ": 39.66,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 0.74,
      "exterior": false,
      "poly": [
        [
          -3.49,
          -0.75
        ],
        [
          -3.47,
          0.73
        ],
        [
          3.49,
          0.74
        ],
        [
          2.54,
          -0.0
        ],
        [
          1.91,
          -0.74
        ]
      ],
      "desc": "Restaurante, café o concepto gastronómico en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 12:00 a 23:00 hrs"
    },
    {
      "id": "GDL-119",
      "wpId": 2060,
      "slug": "just-jump",
      "name": "Just Jump",
      "category": "Entretenimiento",
      "floor": "N3",
      "floors": [
        "N3"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 2,
      "officialLocal": "U-07A / U-08",
      "officialSource": "Plano Oficial SVG + INEGI 2026",
      "zone": "Ala Sur-Poniente · Hogar y Entretenimiento (2N)",
      "x": -65.65,
      "z": 37.41,
      "w": 10.27,
      "d": 4.65,
      "h": 4.2,
      "facing": "E",
      "entryX": -61.6,
      "entryZ": 34.1,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 2.31,
      "exterior": false,
      "poly": [
        [
          3.76,
          -2.31
        ],
        [
          -5.13,
          -2.33
        ],
        [
          -5.07,
          2.3
        ],
        [
          5.14,
          2.32
        ],
        [
          5.09,
          -1.48
        ]
      ],
      "desc": "Cine, entretenimiento familiar o librería en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-120",
      "wpId": 2056,
      "slug": "julio",
      "name": "Julio",
      "category": "Moda",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "J-02",
      "officialSource": "Plano Oficial SVG + INEGI 2026",
      "zone": "Ala Norponiente · Bancos y Moda",
      "x": -32.39,
      "z": -1.9,
      "w": 9.03,
      "d": 10.07,
      "h": 3.7,
      "facing": "S",
      "entryX": -35.62,
      "entryZ": 4.13,
      "labelU": 0.308,
      "labelV": 0.609,
      "labelRadius": 2.54,
      "exterior": false,
      "poly": [
        [
          4.52,
          2.99
        ],
        [
          4.47,
          -0.87
        ],
        [
          -0.14,
          -0.88
        ],
        [
          -3.08,
          -5.03
        ],
        [
          -4.52,
          -4.11
        ],
        [
          -4.4,
          5.03
        ],
        [
          0.22,
          5.04
        ],
        [
          0.19,
          2.98
        ]
      ],
      "desc": "Boutique de moda y tendencias en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-121",
      "wpId": 2054,
      "slug": "juguetron",
      "name": "Juguetron",
      "category": "Entretenimiento",
      "floor": "N3",
      "floors": [
        "N3"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 2,
      "officialLocal": "Q-06 a Q-08",
      "officialSource": "Plano Oficial SVG (galeriasgdl.mx)",
      "zone": "Pasillo Oriente · Liverpool",
      "x": 8.6,
      "z": 3.18,
      "w": 6.53,
      "d": 9.42,
      "h": 4.2,
      "facing": "S",
      "entryX": 12.39,
      "entryZ": 8.89,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 3.21,
      "exterior": false,
      "poly": [
        [
          -3.15,
          4.69
        ],
        [
          3.27,
          4.71
        ],
        [
          3.15,
          -4.7
        ],
        [
          -3.27,
          -4.72
        ]
      ],
      "desc": "Cine, entretenimiento familiar o librería en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-122",
      "wpId": 2052,
      "slug": "jean-pierre",
      "name": "Jean Pierre",
      "category": "Moda",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "I-04",
      "officialSource": "Catálogo FUNO 2026 (plano SVG)",
      "zone": "Ala Norponiente · Bancos y Moda",
      "x": -78.65,
      "z": -20.12,
      "w": 4.48,
      "d": 7.49,
      "h": 3.7,
      "facing": "S",
      "entryX": -81.83,
      "entryZ": -16.28,
      "labelU": 0.5,
      "labelV": 0.686,
      "labelRadius": 2.21,
      "exterior": false,
      "poly": [
        [
          -2.24,
          -0.95
        ],
        [
          -2.18,
          3.73
        ],
        [
          2.24,
          3.74
        ],
        [
          2.14,
          -3.74
        ]
      ],
      "desc": "Boutique de moda y tendencias en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-123",
      "wpId": 2050,
      "slug": "jarking",
      "name": "Jarking",
      "category": "Zapaterías",
      "floor": "N3",
      "floors": [
        "N3"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "M-03",
      "officialSource": "Plano Oficial SVG (galeriasgdl.mx)",
      "zone": "Pasillo Oriente · Liverpool",
      "x": 37.5,
      "z": 22.32,
      "w": 2.45,
      "d": 5.14,
      "h": 3.7,
      "facing": "N",
      "entryX": 39.64,
      "entryZ": 18.76,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 1.19,
      "exterior": false,
      "poly": [
        [
          -1.16,
          2.57
        ],
        [
          1.22,
          2.58
        ],
        [
          1.16,
          -2.56
        ],
        [
          -1.23,
          -2.57
        ]
      ],
      "desc": "Zapatería y marroquinería en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-124",
      "wpId": 2048,
      "slug": "ivonne",
      "name": "Ivonne",
      "category": "Moda",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "J-03",
      "officialSource": "Plano Oficial SVG (Ala Norponiente 1N)",
      "zone": "Ala Norponiente · Bancos y Moda",
      "x": -39.64,
      "z": -4.05,
      "w": 4.02,
      "d": 14.37,
      "h": 3.7,
      "facing": "S",
      "entryX": -36.9,
      "entryZ": 4.14,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 1.92,
      "exterior": false,
      "poly": [
        [
          -1.83,
          7.18
        ],
        [
          2.01,
          7.19
        ],
        [
          1.83,
          -7.18
        ],
        [
          -2.01,
          -7.19
        ]
      ],
      "desc": "Boutique de moda y tendencias en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-125",
      "wpId": 2046,
      "slug": "italiannis",
      "name": "Italianni’s",
      "category": "Restaurantes",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 2,
      "officialLocal": "L-01",
      "officialSource": "Plano Oficial SVG + INEGI 2026",
      "zone": "Pasillo Oriente · Liverpool",
      "x": 40.68,
      "z": -6.79,
      "w": 9.91,
      "d": 13.51,
      "h": 4.2,
      "facing": "S",
      "entryX": 35.53,
      "entryZ": 0.96,
      "labelU": 0.489,
      "labelV": 0.477,
      "labelRadius": 4.77,
      "exterior": false,
      "poly": [
        [
          4.84,
          -4.35
        ],
        [
          2.44,
          -4.36
        ],
        [
          2.42,
          -6.01
        ],
        [
          0.77,
          -6.08
        ],
        [
          0.75,
          -6.74
        ],
        [
          -4.95,
          -6.75
        ],
        [
          -4.78,
          6.75
        ],
        [
          -0.56,
          6.76
        ],
        [
          -0.59,
          4.47
        ],
        [
          4.96,
          4.48
        ]
      ],
      "desc": "Restaurante, café o concepto gastronómico en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 12:00 a 23:00 hrs"
    },
    {
      "id": "GDL-126",
      "wpId": 2044,
      "slug": "ishop",
      "name": "Ishop",
      "category": "Tecnología",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 2,
      "officialLocal": "K-09 a K-11",
      "officialSource": "Plano Oficial SVG + INEGI 2026",
      "zone": "Pasillo Oriente · Liverpool",
      "x": 11.43,
      "z": 2.18,
      "w": 9.06,
      "d": 17.24,
      "h": 4.2,
      "facing": "S",
      "entryX": 12.14,
      "entryZ": 11.79,
      "labelU": 0.649,
      "labelV": 0.18,
      "labelRadius": 2.95,
      "exterior": false,
      "poly": [
        [
          4.31,
          -8.6
        ],
        [
          -4.53,
          -8.62
        ],
        [
          -4.48,
          -4.52
        ],
        [
          -1.38,
          -4.51
        ],
        [
          -1.21,
          8.61
        ],
        [
          4.53,
          8.62
        ]
      ],
      "desc": "Electrónica, telefonía y accesorios en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-127",
      "wpId": 2537,
      "slug": "intimissimi",
      "name": "Intimissimi",
      "category": "Moda",
      "floor": "PB",
      "floors": [
        "PB"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "C-08",
      "officialSource": "Plano Oficial SVG + INEGI 2026",
      "zone": "Pasillo Oriente · Liverpool",
      "x": 9.24,
      "z": 7.68,
      "w": 1.86,
      "d": 7.77,
      "h": 3.7,
      "facing": "S",
      "entryX": 11.18,
      "entryZ": 12.27,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 0.88,
      "exterior": false,
      "poly": [
        [
          -0.83,
          3.88
        ],
        [
          0.93,
          3.88
        ],
        [
          0.83,
          -3.89
        ],
        [
          -0.93,
          -3.89
        ]
      ],
      "desc": "Boutique de moda y tendencias en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-128",
      "wpId": 2041,
      "slug": "huawei",
      "name": "Huawei",
      "category": "Tecnología",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 2,
      "officialLocal": "J-11 / J-12",
      "officialSource": "Sitio Oficial Huawei (Loc. J-11/12)",
      "zone": "Ala Norponiente · Bancos y Moda",
      "x": -51.71,
      "z": -18.75,
      "w": 10.0,
      "d": 3.95,
      "h": 4.2,
      "facing": "W",
      "entryX": -57.69,
      "entryZ": -19.37,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 1.97,
      "exterior": false,
      "poly": [
        [
          -4.95,
          1.96
        ],
        [
          5.0,
          1.98
        ],
        [
          4.95,
          -1.95
        ],
        [
          -5.0,
          -1.97
        ]
      ],
      "desc": "Electrónica, telefonía y accesorios en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-129",
      "wpId": 2039,
      "slug": "hooters",
      "name": "Hooters",
      "category": "Restaurantes",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 2,
      "officialLocal": "IS3 1N (Norte)",
      "officialSource": "Plano Oficial SVG + INEGI 2026",
      "zone": "Zona Gourmet Exterior (1N)",
      "x": 11.84,
      "z": -75.92,
      "w": 11.99,
      "d": 19.32,
      "h": 4.2,
      "facing": "E",
      "entryX": 18.68,
      "entryZ": -74.88,
      "labelU": 0.513,
      "labelV": 0.32,
      "labelRadius": 5.76,
      "exterior": true,
      "poly": [
        [
          -5.23,
          9.67
        ],
        [
          5.71,
          9.67
        ],
        [
          5.99,
          -9.35
        ],
        [
          -6.0,
          -9.66
        ]
      ],
      "desc": "Restaurante, café o concepto gastronómico en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 12:00 a 23:00 hrs"
    },
    {
      "id": "GDL-130",
      "wpId": 2037,
      "slug": "hongfat",
      "name": "Hongfat",
      "category": "Restaurantes",
      "floor": "N3",
      "floors": [
        "N3"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "FF-03",
      "officialSource": "Plano Oficial SVG (Food Court 2N)",
      "zone": "Food Court · 2N (3er Piso)",
      "x": 31.19,
      "z": 27.85,
      "w": 6.84,
      "d": 1.2,
      "h": 3.7,
      "facing": "W",
      "entryX": 26.41,
      "entryZ": 26.58,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 0.5,
      "exterior": false,
      "poly": [
        [
          -3.04,
          0.5
        ],
        [
          3.43,
          0.51
        ],
        [
          3.41,
          -0.5
        ],
        [
          -3.42,
          -0.51
        ]
      ],
      "desc": "Restaurante, café o concepto gastronómico en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 12:00 a 23:00 hrs"
    },
    {
      "id": "GDL-131",
      "wpId": 2034,
      "slug": "hollister",
      "name": "Hollister",
      "category": "Moda",
      "floor": "N3",
      "floors": [
        "N3"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 2,
      "officialLocal": "SA03-B / U-03",
      "officialSource": "Sitio Oficial Hollister (SA03-B)",
      "zone": "Ala Sur-Poniente · Hogar y Entretenimiento (2N)",
      "x": -47.21,
      "z": 22.63,
      "w": 8.34,
      "d": 3.93,
      "h": 4.2,
      "facing": "W",
      "entryX": -52.34,
      "entryZ": 23.14,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 1.96,
      "exterior": false,
      "poly": [
        [
          -4.12,
          1.95
        ],
        [
          4.18,
          1.97
        ],
        [
          4.13,
          -1.95
        ],
        [
          -4.17,
          -1.97
        ]
      ],
      "desc": "Boutique de moda y tendencias en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-132",
      "wpId": 2032,
      "slug": "high-street",
      "name": "High Street",
      "category": "Moda",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "I-06",
      "officialSource": "Catálogo FUNO 2026 (plano SVG)",
      "zone": "Ala Norponiente · Bancos y Moda",
      "x": -68.6,
      "z": -22.33,
      "w": 4.56,
      "d": 11.95,
      "h": 3.7,
      "facing": "N",
      "entryX": -65.34,
      "entryZ": -27.83,
      "labelU": 0.347,
      "labelV": 0.63,
      "labelRadius": 1.51,
      "exterior": false,
      "poly": [
        [
          -2.27,
          -4.3
        ],
        [
          -2.14,
          5.97
        ],
        [
          0.87,
          5.97
        ],
        [
          0.76,
          -2.87
        ],
        [
          2.28,
          -3.43
        ],
        [
          2.25,
          -5.98
        ]
      ],
      "desc": "Boutique de moda y tendencias en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-133",
      "wpId": 2536,
      "slug": "happyland",
      "name": "Happyland",
      "category": "Entretenimiento",
      "floor": "N3",
      "floors": [
        "N3"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 2,
      "officialLocal": "U-06",
      "officialSource": "Plano Oficial SVG (galeriasgdl.mx)",
      "zone": "Ala Sur-Poniente · Hogar y Entretenimiento (2N)",
      "x": -46.12,
      "z": 32.57,
      "w": 13.85,
      "d": 14.34,
      "h": 4.2,
      "facing": "W",
      "entryX": -52.2,
      "entryZ": 32.45,
      "labelU": 0.734,
      "labelV": 0.758,
      "labelRadius": 3.47,
      "exterior": false,
      "poly": [
        [
          6.93,
          -7.16
        ],
        [
          3.87,
          -7.17
        ],
        [
          3.97,
          0.22
        ],
        [
          -5.08,
          0.2
        ],
        [
          -5.05,
          2.28
        ],
        [
          -6.92,
          3.48
        ],
        [
          -6.88,
          7.15
        ],
        [
          6.75,
          7.17
        ]
      ],
      "desc": "Cine, entretenimiento familiar o librería en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-134",
      "wpId": 2030,
      "slug": "haagen-dazs",
      "name": "Häagen-Dazs",
      "category": "Restaurantes",
      "floor": "N3",
      "floors": [
        "N3"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "P-01 / P-02",
      "officialSource": "Plano Oficial SVG (galeriasgdl.mx)",
      "zone": "Ala Norponiente · Moda y Fitness (2N)",
      "x": -30.33,
      "z": -1.14,
      "w": 4.18,
      "d": 3.12,
      "h": 3.7,
      "facing": "W",
      "entryX": -33.37,
      "entryZ": 1.41,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 1.55,
      "exterior": false,
      "poly": [
        [
          -2.05,
          1.55
        ],
        [
          2.09,
          1.56
        ],
        [
          2.05,
          -1.55
        ],
        [
          -2.09,
          -1.56
        ]
      ],
      "desc": "Restaurante, café o concepto gastronómico en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 12:00 a 23:00 hrs"
    },
    {
      "id": "GDL-135",
      "wpId": 2028,
      "slug": "hm",
      "name": "H&M",
      "category": "Moda",
      "floor": "PB",
      "floors": [
        "PB",
        "N2",
        "N3"
      ],
      "multiLevel": true,
      "threeLevels": true,
      "priority": 1,
      "officialLocal": "S-07 / T-6 / U-10",
      "officialSource": "Sitio Oficial H&M (Loc. S-7) + SVG",
      "zone": "Ala Sur-Poniente · Moda",
      "x": -68.03,
      "z": 18.4,
      "w": 17.15,
      "d": 13.52,
      "h": 4.8,
      "facing": "N",
      "entryX": -65.53,
      "entryZ": 10.66,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 6.74,
      "exterior": false,
      "poly": [
        [
          -8.4,
          6.72
        ],
        [
          8.58,
          6.75
        ],
        [
          8.41,
          -6.73
        ],
        [
          -8.57,
          -6.76
        ]
      ],
      "desc": "Boutique de moda y tendencias en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs",
      "polyByFloor": {
        "PB": {
          "x": -68.03,
          "z": 18.4,
          "w": 17.15,
          "d": 13.52,
          "entryX": -65.53,
          "entryZ": 10.66,
          "facing": "N",
          "labelU": 0.5,
          "labelV": 0.5,
          "labelRadius": 6.74,
          "poly": [
            [
              -8.4,
              6.72
            ],
            [
              8.58,
              6.75
            ],
            [
              8.41,
              -6.73
            ],
            [
              -8.57,
              -6.76
            ]
          ]
        },
        "N2": {
          "x": -67.83,
          "z": 19.07,
          "w": 15.62,
          "d": 23.06,
          "entryX": -59.18,
          "entryZ": 13.24,
          "facing": "E",
          "labelU": 0.413,
          "labelV": 0.543,
          "labelRadius": 6.29,
          "poly": [
            [
              1.38,
              -11.53
            ],
            [
              1.46,
              -5.3
            ],
            [
              -7.81,
              -5.32
            ],
            [
              -7.59,
              11.51
            ],
            [
              1.42,
              11.53
            ],
            [
              1.36,
              6.74
            ],
            [
              7.81,
              6.75
            ],
            [
              7.57,
              -11.52
            ]
          ]
        },
        "N3": {
          "x": -69.37,
          "z": 18.33,
          "w": 13.65,
          "d": 12.48,
          "entryX": -61.56,
          "entryZ": 23.1,
          "facing": "E",
          "labelU": 0.5,
          "labelV": 0.5,
          "labelRadius": 6.22,
          "poly": [
            [
              -6.66,
              6.21
            ],
            [
              6.83,
              6.24
            ],
            [
              6.67,
              -6.21
            ],
            [
              -6.82,
              -6.24
            ]
          ]
        }
      }
    },
    {
      "id": "GDL-136",
      "wpId": 2026,
      "slug": "guess",
      "name": "Guess",
      "category": "Moda",
      "floor": "PB",
      "floors": [
        "PB"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 2,
      "officialLocal": "A-03 / A-04",
      "officialSource": "Plano Oficial SVG + INEGI 2026",
      "zone": "Domo Central",
      "x": -4.21,
      "z": 24.68,
      "w": 18.2,
      "d": 15.93,
      "h": 4.2,
      "facing": "W",
      "entryX": -9.53,
      "entryZ": 19.44,
      "labelU": 0.477,
      "labelV": 0.384,
      "labelRadius": 4.86,
      "exterior": false,
      "poly": [
        [
          9.01,
          -7.94
        ],
        [
          -2.82,
          -7.96
        ],
        [
          -4.31,
          -4.79
        ],
        [
          -6.47,
          -2.91
        ],
        [
          -8.38,
          -2.06
        ],
        [
          -9.1,
          -1.89
        ],
        [
          -9.05,
          2.19
        ],
        [
          -3.49,
          2.2
        ],
        [
          -3.42,
          7.97
        ],
        [
          -0.19,
          7.05
        ],
        [
          2.31,
          6.07
        ],
        [
          4.31,
          5.04
        ],
        [
          4.24,
          -0.47
        ],
        [
          9.1,
          -0.46
        ]
      ],
      "desc": "Boutique de moda y tendencias en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-137",
      "wpId": 2024,
      "slug": "gran-via",
      "name": "Gran Via",
      "category": "Zapaterías",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "E-03 / E-04",
      "officialSource": "Plano Oficial SVG (galeriasgdl.mx)",
      "zone": "Pasillo Oriente · Liverpool",
      "x": 38.45,
      "z": 23.08,
      "w": 4.21,
      "d": 7.84,
      "h": 3.7,
      "facing": "N",
      "entryX": 39.85,
      "entryZ": 18.16,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 2.05,
      "exterior": false,
      "poly": [
        [
          -2.0,
          3.91
        ],
        [
          2.1,
          3.92
        ],
        [
          2.0,
          -3.91
        ],
        [
          -2.1,
          -3.92
        ]
      ],
      "desc": "Zapatería y marroquinería en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-138",
      "wpId": 2019,
      "slug": "gnc",
      "name": "GNC",
      "category": "Salud y Belleza",
      "floor": "N3",
      "floors": [
        "N3"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "N-06",
      "officialSource": "Catálogo FUNO 2026 (plano SVG)",
      "zone": "Domo Central",
      "x": -5.17,
      "z": 25.25,
      "w": 1.76,
      "d": 11.16,
      "h": 3.7,
      "facing": "N",
      "entryX": -7.05,
      "entryZ": 18.92,
      "labelU": 0.5,
      "labelV": 0.474,
      "labelRadius": 0.81,
      "exterior": false,
      "poly": [
        [
          -0.73,
          5.58
        ],
        [
          0.88,
          5.01
        ],
        [
          0.75,
          -5.58
        ],
        [
          -0.87,
          -5.58
        ]
      ],
      "desc": "Cosméticos, cuidado personal y bienestar en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-139",
      "wpId": 2017,
      "slug": "gelden",
      "name": "Gelden",
      "category": "Salud y Belleza",
      "floor": "N3",
      "floors": [
        "N3"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "M-07",
      "officialSource": "Plano Oficial SVG (galeriasgdl.mx)",
      "zone": "Pasillo Oriente · Liverpool",
      "x": 28.06,
      "z": 20.91,
      "w": 1.91,
      "d": 2.63,
      "h": 3.7,
      "facing": "N",
      "entryX": 28.69,
      "entryZ": 18.6,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 0.94,
      "exterior": false,
      "poly": [
        [
          -0.92,
          1.3
        ],
        [
          0.96,
          1.31
        ],
        [
          0.92,
          -1.31
        ],
        [
          -0.96,
          -1.32
        ]
      ],
      "desc": "Cosméticos, cuidado personal y bienestar en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-140",
      "wpId": 2015,
      "slug": "gap",
      "name": "GAP",
      "category": "Moda",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 2,
      "officialLocal": "G-14 / G-15",
      "officialSource": "Directorio Público GAP (Loc. G14-15)",
      "zone": "Domo Central",
      "x": -29.1,
      "z": 25.97,
      "w": 15.87,
      "d": 12.83,
      "h": 4.2,
      "facing": "N",
      "entryX": -23.99,
      "entryZ": 18.78,
      "labelU": 0.492,
      "labelV": 0.49,
      "labelRadius": 4.93,
      "exterior": false,
      "poly": [
        [
          6.47,
          -4.7
        ],
        [
          4.47,
          -6.42
        ],
        [
          -7.94,
          -3.27
        ],
        [
          -7.89,
          0.3
        ],
        [
          -5.47,
          2.3
        ],
        [
          -2.36,
          4.3
        ],
        [
          1.91,
          6.41
        ],
        [
          7.94,
          -3.79
        ]
      ],
      "desc": "Boutique de moda y tendencias en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-141",
      "wpId": 2013,
      "slug": "fullsand",
      "name": "Fullsand",
      "category": "Deportes",
      "floor": "PB",
      "floors": [
        "PB"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "B-04",
      "officialSource": "Sitio Oficial Fullsand (Loc. B-4)",
      "zone": "Domo Central",
      "x": -22.82,
      "z": 23.47,
      "w": 9.2,
      "d": 4.44,
      "h": 3.7,
      "facing": "E",
      "entryX": -17.25,
      "entryZ": 23.29,
      "labelU": 0.703,
      "labelV": 0.532,
      "labelRadius": 2.02,
      "exterior": false,
      "poly": [
        [
          4.6,
          2.22
        ],
        [
          4.56,
          -0.96
        ],
        [
          3.47,
          -1.34
        ],
        [
          1.72,
          -2.22
        ],
        [
          -4.6,
          2.19
        ]
      ],
      "desc": "Tienda deportiva, calzado atlético o fitness en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-142",
      "wpId": 2011,
      "slug": "fresh-salads",
      "name": "Fresh Salads",
      "category": "Restaurantes",
      "floor": "N3",
      "floors": [
        "N3"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "FF-01",
      "officialSource": "Plano Oficial SVG (Food Court 2N)",
      "zone": "Food Court · 2N (3er Piso)",
      "x": 26.35,
      "z": 23.87,
      "w": 5.2,
      "d": 1.96,
      "h": 3.7,
      "facing": "W",
      "entryX": 24.81,
      "entryZ": 25.29,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 0.98,
      "exterior": false,
      "poly": [
        [
          -2.13,
          -0.22
        ],
        [
          -0.45,
          0.97
        ],
        [
          2.6,
          0.98
        ],
        [
          2.57,
          -0.97
        ],
        [
          -2.6,
          -0.98
        ]
      ],
      "desc": "Restaurante, café o concepto gastronómico en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 12:00 a 23:00 hrs"
    },
    {
      "id": "GDL-143",
      "wpId": 2008,
      "slug": "frequent-flyer",
      "name": "Frequent Flyer",
      "category": "Bancos y Servicios",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "J-00",
      "officialSource": "Catálogo FUNO 2026 (plano SVG)",
      "zone": "Ala Norponiente · Bancos y Moda",
      "x": -28.55,
      "z": 5.54,
      "w": 1.84,
      "d": 1.77,
      "h": 3.7,
      "facing": "W",
      "entryX": -30.45,
      "entryZ": 6.28,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 0.88,
      "exterior": false,
      "poly": [
        [
          -0.9,
          0.88
        ],
        [
          0.92,
          0.89
        ],
        [
          0.9,
          -0.88
        ],
        [
          -0.92,
          -0.89
        ]
      ],
      "desc": "Sucursal bancaria o servicios financieros en Plaza Galerías Guadalajara.",
      "hours": "Lun – Vie · 09:00 a 16:00 hrs"
    },
    {
      "id": "GDL-144",
      "wpId": 2006,
      "slug": "flexi",
      "name": "Flexi",
      "category": "Zapaterías",
      "floor": "PB",
      "floors": [
        "PB"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "A-07",
      "officialSource": "Plano Oficial SVG + OSM GPS",
      "zone": "Pasillo Sur-Oriente",
      "x": 11.75,
      "z": 21.25,
      "w": 1.9,
      "d": 8.99,
      "h": 3.7,
      "facing": "N",
      "entryX": 13.57,
      "entryZ": 15.76,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 0.89,
      "exterior": false,
      "poly": [
        [
          -0.84,
          4.49
        ],
        [
          0.95,
          4.5
        ],
        [
          0.83,
          -4.49
        ],
        [
          -0.95,
          -4.49
        ]
      ],
      "desc": "Zapatería y marroquinería en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-145",
      "wpId": 2000,
      "slug": "dportenis",
      "name": "Dportenis",
      "category": "Deportes",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 2,
      "officialLocal": "I-09 / I-25",
      "officialSource": "Plano Oficial SVG + INEGI 2026",
      "zone": "Ala Norponiente · Bancos y Moda",
      "x": -68.18,
      "z": -13.51,
      "w": 14.88,
      "d": 8.31,
      "h": 4.2,
      "facing": "E",
      "entryX": -59.84,
      "entryZ": -18.66,
      "labelU": 0.211,
      "labelV": 0.626,
      "labelRadius": 3.09,
      "exterior": false,
      "poly": [
        [
          1.21,
          -4.16
        ],
        [
          1.24,
          -2.03
        ],
        [
          -7.44,
          -2.05
        ],
        [
          -7.36,
          4.13
        ],
        [
          1.02,
          4.15
        ],
        [
          0.99,
          1.44
        ],
        [
          7.44,
          1.45
        ],
        [
          7.37,
          -4.15
        ]
      ],
      "desc": "Tienda deportiva, calzado atlético o fitness en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-146",
      "wpId": 1997,
      "slug": "dp-street",
      "name": "DP Street",
      "category": "Deportes",
      "floor": "PB",
      "floors": [
        "PB"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 2,
      "officialLocal": "A-13 / A-14",
      "officialSource": "Plano Oficial SVG + INEGI 2026",
      "zone": "Pasillo Sur-Oriente",
      "x": 28.19,
      "z": 21.29,
      "w": 3.63,
      "d": 9.0,
      "h": 4.2,
      "facing": "N",
      "entryX": 29.22,
      "entryZ": 15.8,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 1.76,
      "exterior": false,
      "poly": [
        [
          -1.71,
          4.49
        ],
        [
          1.81,
          4.5
        ],
        [
          1.7,
          -4.49
        ],
        [
          -1.82,
          -4.5
        ]
      ],
      "desc": "Tienda deportiva, calzado atlético o fitness en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-147",
      "wpId": 2022,
      "slug": "gorditas-dona-tota",
      "name": "Doña Tota",
      "category": "Restaurantes",
      "floor": "N3",
      "floors": [
        "N3"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "FF-11",
      "officialSource": "Plano Oficial SVG (Food Court 2N)",
      "zone": "Food Court · 2N (3er Piso)",
      "x": 10.26,
      "z": 37.25,
      "w": 5.15,
      "d": 1.31,
      "h": 3.7,
      "facing": "E",
      "entryX": 14.0,
      "entryZ": 38.02,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 0.65,
      "exterior": false,
      "poly": [
        [
          -2.57,
          -0.66
        ],
        [
          -2.55,
          0.64
        ],
        [
          2.58,
          0.65
        ],
        [
          1.96,
          -0.65
        ]
      ],
      "desc": "Restaurante, café o concepto gastronómico en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 12:00 a 23:00 hrs"
    },
    {
      "id": "GDL-148",
      "wpId": 2535,
      "slug": "dolphy-n2",
      "name": "Dolphy N2",
      "category": "Restaurantes",
      "floor": "N3",
      "floors": [
        "N3"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "N-26_N-27",
      "officialSource": "Catálogo FUNO 2026 (plano SVG)",
      "zone": "Galería Central",
      "x": -63.77,
      "z": 9.73,
      "w": 5.04,
      "d": 3.41,
      "h": 3.7,
      "facing": "E",
      "entryX": -61.04,
      "entryZ": 12.44,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 1.7,
      "exterior": false,
      "poly": [
        [
          -2.48,
          1.7
        ],
        [
          2.51,
          1.71
        ],
        [
          2.47,
          -1.7
        ],
        [
          -2.52,
          -1.71
        ]
      ],
      "desc": "Restaurante, café o concepto gastronómico en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 12:00 a 23:00 hrs"
    },
    {
      "id": "GDL-149",
      "wpId": 1995,
      "slug": "dolphy",
      "name": "Dolphy",
      "category": "Restaurantes",
      "floor": "PB",
      "floors": [
        "PB"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "D-1A",
      "officialSource": "Plano Oficial SVG + INEGI 2026",
      "zone": "Pasillo Oriente · Liverpool",
      "x": 36.15,
      "z": -1.59,
      "w": 2.69,
      "d": 1.66,
      "h": 3.7,
      "facing": "W",
      "entryX": 33.84,
      "entryZ": 0.23,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 0.83,
      "exterior": false,
      "poly": [
        [
          -1.32,
          0.82
        ],
        [
          1.34,
          0.83
        ],
        [
          1.32,
          -0.83
        ],
        [
          -1.34,
          -0.84
        ]
      ],
      "desc": "Restaurante, café o concepto gastronómico en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 12:00 a 23:00 hrs"
    },
    {
      "id": "GDL-150",
      "wpId": 1992,
      "slug": "devlyn",
      "name": "Devlyn",
      "category": "Joyería y Óptica",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "K-15",
      "officialSource": "Plano Oficial SVG + INEGI 2026",
      "zone": "Pasillo Oriente · Liverpool",
      "x": 0.63,
      "z": 4.6,
      "w": 2.97,
      "d": 12.33,
      "h": 3.7,
      "facing": "S",
      "entryX": 2.14,
      "entryZ": 11.77,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 1.41,
      "exterior": false,
      "poly": [
        [
          -1.33,
          6.16
        ],
        [
          1.49,
          6.17
        ],
        [
          1.33,
          -6.16
        ],
        [
          -1.49,
          -6.17
        ]
      ],
      "desc": "Joyería fina, relojería u óptica en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-151",
      "wpId": 1990,
      "slug": "dentalia",
      "name": "Dentalia",
      "category": "Salud y Belleza",
      "floor": "N3",
      "floors": [
        "N3"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 2,
      "officialLocal": "U-05",
      "officialSource": "Plano Oficial SVG + INEGI 2026",
      "zone": "Ala Sur-Poniente · Hogar y Entretenimiento (2N)",
      "x": -47.09,
      "z": 30.14,
      "w": 8.3,
      "d": 3.74,
      "h": 4.2,
      "facing": "W",
      "entryX": -52.2,
      "entryZ": 31.4,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 1.86,
      "exterior": false,
      "poly": [
        [
          -4.1,
          1.86
        ],
        [
          4.15,
          1.87
        ],
        [
          4.1,
          -1.85
        ],
        [
          -4.15,
          -1.87
        ]
      ],
      "desc": "Cosméticos, cuidado personal y bienestar en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-152",
      "wpId": 1988,
      "slug": "danny-yo",
      "name": "Danny Yo",
      "category": "Restaurantes",
      "floor": "N3",
      "floors": [
        "N3"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "N-04",
      "officialSource": "Plano Oficial SVG (galeriasgdl.mx)",
      "zone": "Domo Central",
      "x": -0.1,
      "z": 21.72,
      "w": 2.33,
      "d": 4.09,
      "h": 3.7,
      "facing": "N",
      "entryX": 2.0,
      "entryZ": 18.68,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 1.14,
      "exterior": false,
      "poly": [
        [
          -1.11,
          2.04
        ],
        [
          1.17,
          2.04
        ],
        [
          1.12,
          -2.04
        ],
        [
          -1.16,
          -2.05
        ]
      ],
      "desc": "Restaurante, café o concepto gastronómico en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 12:00 a 23:00 hrs"
    },
    {
      "id": "GDL-153",
      "wpId": 2534,
      "slug": "dairy-queen",
      "name": "Dairy Queen",
      "category": "Restaurantes",
      "floor": "N3",
      "floors": [
        "N3"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "N-17",
      "officialSource": "Plano Oficial SVG (galeriasgdl.mx)",
      "zone": "Domo Central",
      "x": -34.2,
      "z": 9.69,
      "w": 1.87,
      "d": 3.39,
      "h": 3.7,
      "facing": "N",
      "entryX": -34.16,
      "entryZ": 6.99,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 0.91,
      "exterior": false,
      "poly": [
        [
          -0.89,
          1.69
        ],
        [
          0.94,
          1.69
        ],
        [
          0.9,
          -1.69
        ],
        [
          -0.93,
          -1.7
        ]
      ],
      "desc": "Restaurante, café o concepto gastronómico en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 12:00 a 23:00 hrs"
    },
    {
      "id": "GDL-154",
      "wpId": 2533,
      "slug": "cuidado-con-el-perro",
      "name": "Cuidado con el Perro",
      "category": "Moda",
      "floor": "PB",
      "floors": [
        "PB"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 2,
      "officialLocal": "S-06",
      "officialSource": "Plano Oficial SVG (Ala Sur-Poniente)",
      "zone": "Ala Sur-Poniente · Moda",
      "x": -67.89,
      "z": 29.35,
      "w": 17.04,
      "d": 6.93,
      "h": 4.2,
      "facing": "E",
      "entryX": -58.39,
      "entryZ": 29.11,
      "labelU": 0.367,
      "labelV": 0.519,
      "labelRadius": 3.33,
      "exterior": false,
      "poly": [
        [
          -8.44,
          3.45
        ],
        [
          1.02,
          3.47
        ],
        [
          0.99,
          1.12
        ],
        [
          8.52,
          1.14
        ],
        [
          8.46,
          -3.43
        ],
        [
          -8.53,
          -3.46
        ]
      ],
      "desc": "Boutique de moda y tendencias en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-155",
      "wpId": 1986,
      "slug": "cuarto-de-kilo",
      "name": "Cuarto de Kilo",
      "category": "Restaurantes",
      "floor": "N3",
      "floors": [
        "N3"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "FF-05",
      "officialSource": "Plano Oficial SVG (Food Court 2N)",
      "zone": "Food Court · 2N (3er Piso)",
      "x": 30.52,
      "z": 31.32,
      "w": 6.59,
      "d": 1.2,
      "h": 3.7,
      "facing": "W",
      "entryX": 26.56,
      "entryZ": 30.02,
      "labelU": 0.508,
      "labelV": 0.5,
      "labelRadius": 0.57,
      "exterior": false,
      "poly": [
        [
          -3.3,
          0.57
        ],
        [
          3.29,
          0.58
        ],
        [
          3.28,
          -0.56
        ],
        [
          -3.08,
          -0.58
        ]
      ],
      "desc": "Restaurante, café o concepto gastronómico en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 12:00 a 23:00 hrs"
    },
    {
      "id": "GDL-156",
      "wpId": 1984,
      "slug": "cuadra",
      "name": "Cuadra",
      "category": "Zapaterías",
      "floor": "PB",
      "floors": [
        "PB"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 2,
      "officialLocal": "D-02 a D-04",
      "officialSource": "Plano Oficial SVG + INEGI 2026",
      "zone": "Pasillo Oriente · Liverpool",
      "x": 38.25,
      "z": 2.16,
      "w": 6.63,
      "d": 4.5,
      "h": 4.2,
      "facing": "W",
      "entryX": 33.98,
      "entryZ": 3.14,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 2.24,
      "exterior": false,
      "poly": [
        [
          -3.26,
          2.24
        ],
        [
          3.32,
          2.25
        ],
        [
          3.26,
          -2.23
        ],
        [
          -3.32,
          -2.25
        ]
      ],
      "desc": "Zapatería y marroquinería en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-157",
      "wpId": 1980,
      "slug": "crocs",
      "name": "Crocs",
      "category": "Zapaterías",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "F-07",
      "officialSource": "Plano Oficial SVG + INEGI 2026",
      "zone": "Pasillo Sur-Oriente",
      "x": 8.84,
      "z": 22.06,
      "w": 1.76,
      "d": 5.95,
      "h": 3.7,
      "facing": "N",
      "entryX": 10.64,
      "entryZ": 18.09,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 0.84,
      "exterior": false,
      "poly": [
        [
          -0.8,
          2.97
        ],
        [
          0.88,
          2.97
        ],
        [
          0.81,
          -2.97
        ],
        [
          -0.88,
          -2.97
        ]
      ],
      "desc": "Zapatería y marroquinería en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-158",
      "wpId": 1978,
      "slug": "cristal",
      "name": "Cristal Joyas",
      "category": "Joyería y Óptica",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "J-06",
      "officialSource": "Sitio Oficial Cristal (Loc. J-6) + INEGI",
      "zone": "Ala Norponiente · Bancos y Moda",
      "x": -51.78,
      "z": -5.06,
      "w": 9.55,
      "d": 1.55,
      "h": 3.7,
      "facing": "W",
      "entryX": -57.52,
      "entryZ": -3.31,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 0.77,
      "exterior": false,
      "poly": [
        [
          -4.75,
          0.75
        ],
        [
          4.78,
          0.77
        ],
        [
          4.76,
          -0.76
        ],
        [
          -4.77,
          -0.78
        ]
      ],
      "desc": "Joyería fina, relojería u óptica en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-159",
      "wpId": 2532,
      "slug": "converse-2",
      "name": "Converse 2",
      "category": "Deportes",
      "floor": "N3",
      "floors": [
        "N3"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "Q-04 / Q-05",
      "officialSource": "Sitio Oficial Converse (Loc. Q45)",
      "zone": "Pasillo Oriente · Liverpool",
      "x": 14.6,
      "z": 3.19,
      "w": 4.16,
      "d": 9.42,
      "h": 3.7,
      "facing": "S",
      "entryX": 14.31,
      "entryZ": 8.89,
      "labelU": 0.506,
      "labelV": 0.712,
      "labelRadius": 2.02,
      "exterior": false,
      "poly": [
        [
          -0.27,
          -0.72
        ],
        [
          -0.32,
          -4.71
        ],
        [
          -2.08,
          -4.71
        ],
        [
          -1.96,
          4.7
        ],
        [
          2.08,
          4.71
        ],
        [
          2.01,
          -0.71
        ]
      ],
      "desc": "Tienda deportiva, calzado atlético o fitness en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-160",
      "wpId": 1976,
      "slug": "converse",
      "name": "Converse",
      "category": "Deportes",
      "floor": "N3",
      "floors": [
        "N3"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "O-09",
      "officialSource": "Sitio Oficial Converse (Loc. O-9)",
      "zone": "Ala Norponiente · Moda y Fitness (2N)",
      "x": -92.07,
      "z": -3.67,
      "w": 2.36,
      "d": 7.5,
      "h": 3.7,
      "facing": "S",
      "entryX": -90.98,
      "entryZ": -0.59,
      "labelU": 0.499,
      "labelV": 0.366,
      "labelRadius": 1.15,
      "exterior": false,
      "poly": [
        [
          -1.1,
          3.75
        ],
        [
          -0.97,
          3.75
        ],
        [
          -0.27,
          2.89
        ],
        [
          1.17,
          1.73
        ],
        [
          1.1,
          -3.75
        ],
        [
          -1.18,
          -3.76
        ]
      ],
      "desc": "Tienda deportiva, calzado atlético o fitness en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-161",
      "wpId": 2531,
      "slug": "cole-haan",
      "name": "Cole Haan",
      "category": "Zapaterías",
      "floor": "PB",
      "floors": [
        "PB"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "A-20",
      "officialSource": "Plano Oficial SVG (Pasillo PB)",
      "zone": "Pasillo Sur-Oriente",
      "x": 43.87,
      "z": 21.32,
      "w": 2.58,
      "d": 8.99,
      "h": 3.7,
      "facing": "N",
      "entryX": 44.49,
      "entryZ": 15.83,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 1.23,
      "exterior": false,
      "poly": [
        [
          -1.18,
          4.49
        ],
        [
          1.29,
          4.5
        ],
        [
          1.17,
          -4.49
        ],
        [
          -1.29,
          -4.49
        ]
      ],
      "desc": "Zapatería y marroquinería en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-162",
      "wpId": 1974,
      "slug": "cloe",
      "name": "Cloe",
      "category": "Moda",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "I-10A",
      "officialSource": "Plano Oficial SVG + INEGI 2026",
      "zone": "Ala Norponiente · Bancos y Moda",
      "x": -63.52,
      "z": -8.02,
      "w": 5.67,
      "d": 1.66,
      "h": 3.7,
      "facing": "E",
      "entryX": -59.72,
      "entryZ": -9.84,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 0.83,
      "exterior": false,
      "poly": [
        [
          -2.81,
          0.81
        ],
        [
          2.84,
          0.83
        ],
        [
          2.82,
          -0.82
        ],
        [
          -2.83,
          -0.84
        ]
      ],
      "desc": "Boutique de moda y tendencias en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-163",
      "wpId": 1971,
      "slug": "cinepolis",
      "name": "Cinépolis",
      "category": "Entretenimiento",
      "floor": "N3",
      "floors": [
        "N3"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 1,
      "officialLocal": "Ancla 02 (2N)",
      "officialSource": "Plano Oficial SVG + INEGI 2026",
      "zone": "Ancla Poniente · Cinépolis (2N)",
      "x": -113.76,
      "z": 4.81,
      "w": 35.3,
      "d": 58.59,
      "h": 4.8,
      "facing": "E",
      "entryX": -95.44,
      "entryZ": 5.89,
      "labelU": 0.5,
      "labelV": 0.493,
      "labelRadius": 17.29,
      "exterior": false,
      "poly": [
        [
          15.7,
          -25.79
        ],
        [
          14.31,
          -25.75
        ],
        [
          14.25,
          -29.29
        ],
        [
          -17.65,
          -29.27
        ],
        [
          -16.91,
          29.23
        ],
        [
          16.68,
          29.3
        ],
        [
          16.62,
          24.54
        ],
        [
          17.64,
          24.56
        ],
        [
          16.95,
          -25.4
        ],
        [
          15.71,
          -25.41
        ]
      ],
      "desc": "Cine, entretenimiento familiar o librería en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-164",
      "wpId": 1969,
      "slug": "cielito-querido-cafe",
      "name": "Cielito Querido Café",
      "category": "Restaurantes",
      "floor": "PB",
      "floors": [
        "PB"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 2,
      "officialLocal": "D-01",
      "officialSource": "Plano Oficial SVG + INEGI 2026",
      "zone": "Pasillo Oriente · Liverpool",
      "x": 39.79,
      "z": -7.62,
      "w": 10.07,
      "d": 13.56,
      "h": 4.2,
      "facing": "N",
      "entryX": 33.75,
      "entryZ": -14.42,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 4.82,
      "exterior": false,
      "poly": [
        [
          -1.6,
          6.76
        ],
        [
          5.03,
          6.77
        ],
        [
          4.89,
          -4.45
        ],
        [
          2.5,
          -4.46
        ],
        [
          2.49,
          -5.22
        ],
        [
          1.66,
          -5.25
        ],
        [
          1.61,
          -6.77
        ],
        [
          -5.04,
          -6.78
        ],
        [
          -4.89,
          4.53
        ],
        [
          -1.63,
          4.53
        ]
      ],
      "desc": "Restaurante, café o concepto gastronómico en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 12:00 a 23:00 hrs"
    },
    {
      "id": "GDL-165",
      "wpId": 2530,
      "slug": "chilis",
      "name": "Chili’s",
      "category": "Restaurantes",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 2,
      "officialLocal": "K-1",
      "officialSource": "Plano Oficial SVG + INEGI 2026",
      "zone": "Pasillo Oriente · Liverpool",
      "x": 14.06,
      "z": -12.71,
      "w": 14.63,
      "d": 11.06,
      "h": 4.2,
      "facing": "E",
      "entryX": 22.3,
      "entryZ": -6.18,
      "labelU": 0.609,
      "labelV": 0.521,
      "labelRadius": 5.29,
      "exterior": false,
      "poly": [
        [
          -7.28,
          -0.85
        ],
        [
          -5.9,
          -0.84
        ],
        [
          -5.82,
          5.5
        ],
        [
          7.32,
          5.53
        ],
        [
          7.18,
          -5.53
        ],
        [
          2.3,
          -5.26
        ],
        [
          -2.47,
          -4.58
        ],
        [
          -7.31,
          -3.28
        ]
      ],
      "desc": "Restaurante, café o concepto gastronómico en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 12:00 a 23:00 hrs"
    },
    {
      "id": "GDL-166",
      "wpId": 2529,
      "slug": "chicas-n2",
      "name": "Chicas N2",
      "category": "Moda",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "H-02",
      "officialSource": "Catálogo FUNO 2026 (plano SVG)",
      "zone": "Ala Norponiente · Bancos y Moda",
      "x": -71.47,
      "z": 10.27,
      "w": 2.38,
      "d": 5.46,
      "h": 3.7,
      "facing": "N",
      "entryX": -69.95,
      "entryZ": 6.54,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 1.16,
      "exterior": false,
      "poly": [
        [
          -1.12,
          2.72
        ],
        [
          1.19,
          2.73
        ],
        [
          1.12,
          -2.73
        ],
        [
          -1.19,
          -2.73
        ]
      ],
      "desc": "Boutique de moda y tendencias en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-167",
      "wpId": 1966,
      "slug": "chicas",
      "name": "Chicas",
      "category": "Moda",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "H-03",
      "officialSource": "Catálogo FUNO 2026 (plano SVG)",
      "zone": "Ala Norponiente · Bancos y Moda",
      "x": -68.34,
      "z": 10.26,
      "w": 2.38,
      "d": 5.46,
      "h": 3.7,
      "facing": "N",
      "entryX": -69.76,
      "entryZ": 6.53,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 1.16,
      "exterior": false,
      "poly": [
        [
          -1.13,
          2.72
        ],
        [
          1.19,
          2.73
        ],
        [
          1.12,
          -2.72
        ],
        [
          -1.2,
          -2.73
        ]
      ],
      "desc": "Boutique de moda y tendencias en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-168",
      "wpId": 1964,
      "slug": "cfe",
      "name": "CFE",
      "category": "Bancos y Servicios",
      "floor": "PB",
      "floors": [
        "PB"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "B-7A",
      "officialSource": "Plano Oficial SVG (galeriasgdl.mx)",
      "zone": "Domo Central",
      "x": -27.63,
      "z": 4.38,
      "w": 6.81,
      "d": 3.76,
      "h": 3.7,
      "facing": "E",
      "entryX": -25.28,
      "entryZ": 4.85,
      "labelU": 0.422,
      "labelV": 0.585,
      "labelRadius": 1.52,
      "exterior": false,
      "poly": [
        [
          0.38,
          1.88
        ],
        [
          1.27,
          0.18
        ],
        [
          2.39,
          -1.1
        ],
        [
          3.4,
          -1.87
        ],
        [
          -0.46,
          -1.88
        ],
        [
          -3.41,
          1.02
        ],
        [
          -3.4,
          1.87
        ]
      ],
      "desc": "Sucursal bancaria o servicios financieros en Plaza Galerías Guadalajara.",
      "hours": "Lun – Vie · 09:00 a 16:00 hrs"
    },
    {
      "id": "GDL-169",
      "wpId": 1962,
      "slug": "casa-ideas",
      "name": "Casa Ideas",
      "category": "Hogar y Lifestyle",
      "floor": "N3",
      "floors": [
        "N3"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 2,
      "officialLocal": "N-34 (Loc. 32A)",
      "officialSource": "Sitio Oficial Casa Ideas (Loc. 32A)",
      "zone": "Ala Sur-Poniente · Hogar y Entretenimiento (2N)",
      "x": -86.05,
      "z": 22.46,
      "w": 18.76,
      "d": 23.39,
      "h": 4.2,
      "facing": "N",
      "entryX": -90.78,
      "entryZ": 9.45,
      "labelU": 0.51,
      "labelV": 0.711,
      "labelRadius": 6.66,
      "exterior": false,
      "poly": [
        [
          -3.62,
          -0.54
        ],
        [
          -9.38,
          -0.55
        ],
        [
          -9.23,
          11.66
        ],
        [
          9.37,
          11.7
        ],
        [
          9.22,
          -0.51
        ],
        [
          4.24,
          -0.52
        ],
        [
          4.1,
          -11.05
        ],
        [
          -0.69,
          -11.06
        ],
        [
          -2.07,
          -11.17
        ],
        [
          -3.71,
          -11.7
        ]
      ],
      "desc": "Diseño para el hogar, descanso y estilo de vida en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-170",
      "wpId": 1960,
      "slug": "casa-calpini",
      "name": "Casa Calpini",
      "category": "Joyería y Óptica",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "L-04",
      "officialSource": "Plano Oficial SVG + INEGI 2026",
      "zone": "Pasillo Oriente · Liverpool",
      "x": 41.92,
      "z": 1.97,
      "w": 2.06,
      "d": 7.16,
      "h": 3.7,
      "facing": "S",
      "entryX": 39.99,
      "entryZ": 6.54,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 0.99,
      "exterior": false,
      "poly": [
        [
          -0.94,
          3.57
        ],
        [
          1.03,
          3.57
        ],
        [
          0.94,
          -3.58
        ],
        [
          -1.03,
          -3.58
        ]
      ],
      "desc": "Joyería fina, relojería u óptica en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-171",
      "wpId": 1958,
      "slug": "carters",
      "name": "Carter’s",
      "category": "Moda",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "G-16",
      "officialSource": "Plano Oficial SVG + INEGI 2026",
      "zone": "Domo Central",
      "x": -22.06,
      "z": 28.38,
      "w": 8.75,
      "d": 11.63,
      "h": 3.7,
      "facing": "N",
      "entryX": -18.17,
      "entryZ": 22.42,
      "labelU": 0.604,
      "labelV": 0.672,
      "labelRadius": 3.38,
      "exterior": false,
      "poly": [
        [
          -4.38,
          4.29
        ],
        [
          -2.7,
          4.81
        ],
        [
          1.45,
          5.66
        ],
        [
          4.37,
          5.81
        ],
        [
          4.24,
          -4.73
        ],
        [
          1.59,
          -5.82
        ]
      ],
      "desc": "Boutique de moda y tendencias en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-172",
      "wpId": 1956,
      "slug": "carls-jr",
      "name": "Carl’s Jr",
      "category": "Restaurantes",
      "floor": "N3",
      "floors": [
        "N3"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "M-09",
      "officialSource": "Directorio Público Carl's Jr (Loc. M-9)",
      "zone": "Pasillo Oriente · Liverpool",
      "x": 13.49,
      "z": 20.91,
      "w": 6.2,
      "d": 2.38,
      "h": 3.7,
      "facing": "E",
      "entryX": 17.4,
      "entryZ": 20.9,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 1.18,
      "exterior": false,
      "poly": [
        [
          -3.1,
          -1.19
        ],
        [
          -3.07,
          1.18
        ],
        [
          3.1,
          1.19
        ],
        [
          2.94,
          0.27
        ],
        [
          2.38,
          -0.56
        ],
        [
          1.17,
          -1.18
        ]
      ],
      "desc": "Restaurante, café o concepto gastronómico en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 12:00 a 23:00 hrs"
    },
    {
      "id": "GDL-173",
      "wpId": 1954,
      "slug": "campomar",
      "name": "Campomar",
      "category": "Restaurantes",
      "floor": "PB",
      "floors": [
        "PB"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 2,
      "officialLocal": "C-01 (Casablanca)",
      "officialSource": "Players of Life (Loc. C-1) + SVG",
      "zone": "Pasillo Oriente · Liverpool",
      "x": 13.83,
      "z": -13.29,
      "w": 13.53,
      "d": 10.65,
      "h": 4.2,
      "facing": "E",
      "entryX": 21.94,
      "entryZ": -7.05,
      "labelU": 0.578,
      "labelV": 0.52,
      "labelRadius": 5.1,
      "exterior": false,
      "poly": [
        [
          2.63,
          -5.19
        ],
        [
          -1.67,
          -4.65
        ],
        [
          -6.77,
          -3.53
        ],
        [
          -5.55,
          -1.15
        ],
        [
          -5.47,
          5.29
        ],
        [
          6.77,
          5.32
        ],
        [
          6.45,
          4.35
        ],
        [
          6.32,
          2.99
        ],
        [
          6.51,
          1.23
        ],
        [
          6.45,
          -5.33
        ]
      ],
      "desc": "Restaurante, café o concepto gastronómico en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 12:00 a 23:00 hrs"
    },
    {
      "id": "GDL-174",
      "wpId": 1951,
      "slug": "calvin-klein",
      "name": "Calvin Klein",
      "category": "Moda",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 2,
      "officialLocal": "K-05 / K-06",
      "officialSource": "Plano Oficial SVG + INEGI 2026",
      "zone": "Pasillo Oriente · Liverpool",
      "x": 25.2,
      "z": 7.28,
      "w": 5.63,
      "d": 6.89,
      "h": 4.2,
      "facing": "S",
      "entryX": 21.45,
      "entryZ": 11.95,
      "labelU": 0.538,
      "labelV": 0.281,
      "labelRadius": 1.93,
      "exterior": false,
      "poly": [
        [
          0.33,
          1.91
        ],
        [
          2.05,
          -0.48
        ],
        [
          2.72,
          -2.64
        ],
        [
          2.82,
          -3.43
        ],
        [
          -1.7,
          -3.44
        ],
        [
          -1.68,
          -2.06
        ],
        [
          -2.06,
          -2.06
        ],
        [
          -2.04,
          -0.4
        ],
        [
          -2.82,
          -0.4
        ],
        [
          -2.77,
          3.45
        ]
      ],
      "desc": "Boutique de moda y tendencias en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-175",
      "wpId": 1949,
      "slug": "ca",
      "name": "C&A",
      "category": "Departamentales",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 1,
      "officialLocal": "SAC-01 (Subancla 1)",
      "officialSource": "Plano Oficial SVG + INEGI 2026",
      "zone": "Pasillo Oriente · Liverpool",
      "x": 21.6,
      "z": 30.56,
      "w": 28.46,
      "d": 22.77,
      "h": 4.8,
      "facing": "N",
      "entryX": 28.64,
      "entryZ": 18.19,
      "labelU": 0.641,
      "labelV": 0.637,
      "labelRadius": 7.86,
      "exterior": false,
      "poly": [
        [
          14.06,
          -2.82
        ],
        [
          9.16,
          -2.83
        ],
        [
          9.05,
          -11.37
        ],
        [
          -1.36,
          -11.39
        ],
        [
          -1.25,
          -2.82
        ],
        [
          -14.23,
          -2.85
        ],
        [
          -14.05,
          11.38
        ],
        [
          14.24,
          10.82
        ]
      ],
      "desc": "Tienda departamental ancla en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-176",
      "wpId": 1947,
      "slug": "brantano",
      "name": "Brantano",
      "category": "Zapaterías",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "I-22",
      "officialSource": "Directorio Público Brantano (Loc. I-22)",
      "zone": "Ala Norponiente · Bancos y Moda",
      "x": -89.03,
      "z": -4.06,
      "w": 1.86,
      "d": 9.15,
      "h": 3.7,
      "facing": "S",
      "entryX": -90.84,
      "entryZ": 0.76,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 0.87,
      "exterior": false,
      "poly": [
        [
          -0.81,
          4.57
        ],
        [
          0.93,
          4.57
        ],
        [
          0.82,
          -4.58
        ],
        [
          -0.93,
          -4.58
        ]
      ],
      "desc": "Zapatería y marroquinería en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-177",
      "wpId": 1945,
      "slug": "boxers-barber-shop",
      "name": "Boxers Barber Shop",
      "category": "Salud y Belleza",
      "floor": "N3",
      "floors": [
        "N3"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "O-03",
      "officialSource": "Plano Oficial SVG (galeriasgdl.mx)",
      "zone": "Ala Norponiente · Moda y Fitness (2N)",
      "x": -67.62,
      "z": -3.88,
      "w": 2.51,
      "d": 8.62,
      "h": 3.7,
      "facing": "S",
      "entryX": -69.67,
      "entryZ": 1.42,
      "labelU": 0.393,
      "labelV": 0.219,
      "labelRadius": 0.88,
      "exterior": false,
      "poly": [
        [
          0.48,
          4.31
        ],
        [
          0.4,
          -1.84
        ],
        [
          1.26,
          -2.69
        ],
        [
          -0.4,
          -4.31
        ],
        [
          -1.26,
          -3.47
        ],
        [
          -1.16,
          4.31
        ]
      ],
      "desc": "Cosméticos, cuidado personal y bienestar en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-178",
      "wpId": 1943,
      "slug": "boss",
      "name": "Boss",
      "category": "Moda",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 2,
      "officialLocal": "I-10B",
      "officialSource": "Sitio Oficial Ben & Frank / BOSS + SVG",
      "zone": "Ala Norponiente · Bancos y Moda",
      "x": -63.49,
      "z": -5.6,
      "w": 5.67,
      "d": 1.66,
      "h": 4.2,
      "facing": "E",
      "entryX": -59.64,
      "entryZ": -4.03,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 0.83,
      "exterior": false,
      "poly": [
        [
          -2.81,
          0.82
        ],
        [
          2.84,
          0.83
        ],
        [
          2.82,
          -0.82
        ],
        [
          -2.83,
          -0.83
        ]
      ],
      "desc": "Boutique de moda y tendencias en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-179",
      "wpId": 1941,
      "slug": "bombavista",
      "name": "Bombavista",
      "category": "Moda",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "F-04",
      "officialSource": "Plano Oficial SVG + INEGI 2026",
      "zone": "Pasillo Sur-Oriente",
      "x": 1.44,
      "z": 23.09,
      "w": 1.76,
      "d": 7.97,
      "h": 3.7,
      "facing": "N",
      "entryX": 1.85,
      "entryZ": 18.11,
      "labelU": 0.5,
      "labelV": 0.374,
      "labelRadius": 0.84,
      "exterior": false,
      "poly": [
        [
          -0.78,
          3.98
        ],
        [
          -0.56,
          3.98
        ],
        [
          -0.58,
          1.96
        ],
        [
          0.87,
          1.96
        ],
        [
          0.8,
          -3.97
        ],
        [
          -0.88,
          -3.98
        ]
      ],
      "desc": "Boutique de moda y tendencias en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-180",
      "wpId": 1939,
      "slug": "bobois",
      "name": "Bobois Women",
      "category": "Moda",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "H-01",
      "officialSource": "Catálogo FUNO 2026 (plano SVG)",
      "zone": "Ala Norponiente · Bancos y Moda",
      "x": -74.53,
      "z": 10.43,
      "w": 2.29,
      "d": 5.12,
      "h": 3.7,
      "facing": "N",
      "entryX": -72.49,
      "entryZ": 5.13,
      "labelU": 0.499,
      "labelV": 0.694,
      "labelRadius": 1.13,
      "exterior": false,
      "poly": [
        [
          -1.12,
          2.56
        ],
        [
          1.14,
          2.56
        ],
        [
          1.08,
          -2.56
        ],
        [
          0.77,
          -2.07
        ],
        [
          -0.02,
          -1.27
        ],
        [
          -1.15,
          -0.57
        ]
      ],
      "desc": "Boutique de moda y tendencias en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-181",
      "wpId": 2424,
      "slug": "bobois-men",
      "name": "Bobois Men",
      "category": "Moda",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "H-0",
      "officialSource": "Catálogo FUNO 2026 (plano SVG)",
      "zone": "Ala Norponiente · Bancos y Moda",
      "x": -92.48,
      "z": 13.21,
      "w": 4.53,
      "d": 7.64,
      "h": 3.7,
      "facing": "N",
      "entryX": -90.77,
      "entryZ": 8.9,
      "labelU": 0.5,
      "labelV": 0.533,
      "labelRadius": 2.22,
      "exterior": false,
      "poly": [
        [
          -2.19,
          3.81
        ],
        [
          2.26,
          3.82
        ],
        [
          2.17,
          -3.31
        ],
        [
          -0.65,
          -3.32
        ],
        [
          -1.78,
          -3.59
        ],
        [
          -2.27,
          -3.82
        ]
      ],
      "desc": "Boutique de moda y tendencias en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-182",
      "wpId": 1936,
      "slug": "bizarro",
      "name": "Bizzarro",
      "category": "Joyería y Óptica",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "I-11 / I-12",
      "officialSource": "Sitio Oficial Bizzarro (Loc. I-11/12)",
      "zone": "Ala Norponiente · Bancos y Moda",
      "x": -63.06,
      "z": 0.73,
      "w": 5.02,
      "d": 4.64,
      "h": 3.7,
      "facing": "E",
      "entryX": -59.62,
      "entryZ": -1.9,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 2.31,
      "exterior": false,
      "poly": [
        [
          -2.46,
          2.31
        ],
        [
          2.51,
          2.32
        ],
        [
          2.45,
          -2.31
        ],
        [
          -2.52,
          -2.32
        ]
      ],
      "desc": "Joyería fina, relojería u óptica en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-183",
      "wpId": 1933,
      "slug": "bershka",
      "name": "Bershka",
      "category": "Moda",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 2,
      "officialLocal": "I-13 / I-14",
      "officialSource": "Plano Oficial SVG (Pasillo Moda 1N)",
      "zone": "Ala Norponiente · Bancos y Moda",
      "x": -68.65,
      "z": -2.79,
      "w": 4.7,
      "d": 11.68,
      "h": 4.2,
      "facing": "S",
      "entryX": -69.82,
      "entryZ": 4.04,
      "labelU": 0.519,
      "labelV": 0.805,
      "labelRadius": 2.23,
      "exterior": false,
      "poly": [
        [
          -2.2,
          5.83
        ],
        [
          2.35,
          5.84
        ],
        [
          2.29,
          1.2
        ],
        [
          1.59,
          1.18
        ],
        [
          1.5,
          -5.83
        ],
        [
          -2.35,
          -5.84
        ]
      ],
      "desc": "Boutique de moda y tendencias en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-184",
      "wpId": 1792,
      "slug": "ben-frank",
      "name": "Ben & Frank",
      "category": "Joyería y Óptica",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "I-10C",
      "officialSource": "Sitio Oficial Ben & Frank (junto a BOSS)",
      "zone": "Ala Norponiente · Bancos y Moda",
      "x": -63.46,
      "z": -3.19,
      "w": 5.67,
      "d": 1.66,
      "h": 3.7,
      "facing": "E",
      "entryX": -59.62,
      "entryZ": -2.19,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 0.83,
      "exterior": false,
      "poly": [
        [
          -2.81,
          0.82
        ],
        [
          2.84,
          0.83
        ],
        [
          2.82,
          -0.82
        ],
        [
          -2.83,
          -0.83
        ]
      ],
      "desc": "Joyería fina, relojería u óptica en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-185",
      "wpId": 1790,
      "slug": "bellisima",
      "name": "Bellísima",
      "category": "Salud y Belleza",
      "floor": "N3",
      "floors": [
        "N3"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "R-04",
      "officialSource": "Plano Oficial SVG + INEGI 2026",
      "zone": "Pasillo Oriente · Liverpool",
      "x": 40.24,
      "z": 2.23,
      "w": 1.72,
      "d": 4.02,
      "h": 3.7,
      "facing": "S",
      "entryX": 38.43,
      "entryZ": 4.27,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 0.83,
      "exterior": false,
      "poly": [
        [
          -0.81,
          2.01
        ],
        [
          0.86,
          2.01
        ],
        [
          0.81,
          -2.01
        ],
        [
          -0.86,
          -2.01
        ]
      ],
      "desc": "Cosméticos, cuidado personal y bienestar en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-186",
      "wpId": 1787,
      "slug": "bbva",
      "name": "BBVA",
      "category": "Bancos y Servicios",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 2,
      "officialLocal": "J-10",
      "officialSource": "Plano Oficial SVG (galeriasgdl.mx)",
      "zone": "Ala Norponiente · Bancos y Moda",
      "x": -51.67,
      "z": -15.08,
      "w": 9.97,
      "d": 1.92,
      "h": 4.2,
      "facing": "W",
      "entryX": -57.6,
      "entryZ": -17.04,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 0.95,
      "exterior": false,
      "poly": [
        [
          -4.96,
          0.94
        ],
        [
          4.99,
          0.96
        ],
        [
          4.97,
          -0.94
        ],
        [
          -4.98,
          -0.96
        ]
      ],
      "desc": "Sucursal bancaria o servicios financieros en Plaza Galerías Guadalajara.",
      "hours": "Lun – Vie · 09:00 a 16:00 hrs"
    },
    {
      "id": "GDL-187",
      "wpId": 1784,
      "slug": "bath-body-works",
      "name": "Bath & Body Works",
      "category": "Salud y Belleza",
      "floor": "PB",
      "floors": [
        "PB"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 2,
      "officialLocal": "C-02",
      "officialSource": "Plano Oficial SVG (Pasillo Oriente PB)",
      "zone": "Pasillo Oriente · Liverpool",
      "x": 17.2,
      "z": -4.87,
      "w": 17.7,
      "d": 4.69,
      "h": 4.2,
      "facing": "E",
      "entryX": 25.17,
      "entryZ": -4.98,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 2.32,
      "exterior": false,
      "poly": [
        [
          -8.85,
          -2.34
        ],
        [
          -8.79,
          2.3
        ],
        [
          8.85,
          2.34
        ],
        [
          8.28,
          1.58
        ],
        [
          7.32,
          0.66
        ],
        [
          5.1,
          -0.85
        ],
        [
          4.37,
          -1.52
        ],
        [
          3.79,
          -2.32
        ]
      ],
      "desc": "Cosméticos, cuidado personal y bienestar en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-188",
      "wpId": 2416,
      "slug": "barrio-chicken",
      "name": "Barrio Chicken",
      "category": "Restaurantes",
      "floor": "N3",
      "floors": [
        "N3"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "FF-07",
      "officialSource": "Sitio Oficial Barrio Chicken (Terraza)",
      "zone": "Food Court · 2N (3er Piso)",
      "x": 30.7,
      "z": 35.27,
      "w": 6.34,
      "d": 1.42,
      "h": 3.7,
      "facing": "W",
      "entryX": 26.23,
      "entryZ": 33.56,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 0.7,
      "exterior": false,
      "poly": [
        [
          -2.48,
          0.71
        ],
        [
          1.58,
          0.71
        ],
        [
          1.57,
          0.12
        ],
        [
          3.17,
          0.13
        ],
        [
          3.16,
          -0.7
        ],
        [
          -3.17,
          -0.71
        ]
      ],
      "desc": "Restaurante, café o concepto gastronómico en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 12:00 a 23:00 hrs"
    },
    {
      "id": "GDL-189",
      "wpId": 1781,
      "slug": "banorte",
      "name": "Banorte",
      "category": "Bancos y Servicios",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 2,
      "officialLocal": "I-01",
      "officialSource": "Plano Oficial SVG (galeriasgdl.mx)",
      "zone": "Ala Norponiente · Bancos y Moda",
      "x": -92.95,
      "z": -15.18,
      "w": 4.38,
      "d": 11.55,
      "h": 4.2,
      "facing": "S",
      "entryX": -90.04,
      "entryZ": -8.41,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 2.12,
      "exterior": false,
      "poly": [
        [
          -2.04,
          5.76
        ],
        [
          2.19,
          5.77
        ],
        [
          2.05,
          -5.77
        ],
        [
          -2.19,
          -5.78
        ]
      ],
      "desc": "Sucursal bancaria o servicios financieros en Plaza Galerías Guadalajara.",
      "hours": "Lun – Vie · 09:00 a 16:00 hrs"
    },
    {
      "id": "GDL-190",
      "wpId": 2412,
      "slug": "banamex",
      "name": "Banamex",
      "category": "Bancos y Servicios",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 2,
      "officialLocal": "I-02 / I-03",
      "officialSource": "Plano Oficial SVG (galeriasgdl.mx)",
      "zone": "Ala Norponiente · Bancos y Moda",
      "x": -85.85,
      "z": -15.18,
      "w": 8.47,
      "d": 11.54,
      "h": 4.2,
      "facing": "E",
      "entryX": -80.61,
      "entryZ": -15.94,
      "labelU": 0.319,
      "labelV": 0.227,
      "labelRadius": 2.5,
      "exterior": false,
      "poly": [
        [
          4.18,
          -5.75
        ],
        [
          -4.24,
          -5.77
        ],
        [
          -4.09,
          5.76
        ],
        [
          0.14,
          5.77
        ],
        [
          0.05,
          -1.22
        ],
        [
          4.23,
          -1.21
        ]
      ],
      "desc": "Sucursal bancaria o servicios financieros en Plaza Galerías Guadalajara.",
      "hours": "Lun – Vie · 09:00 a 16:00 hrs"
    },
    {
      "id": "GDL-191",
      "wpId": 1778,
      "slug": "bambola",
      "name": "Bámbola",
      "category": "Moda",
      "floor": "N3",
      "floors": [
        "N3"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "O-02",
      "officialSource": "Catálogo FUNO 2026 (plano SVG)",
      "zone": "Ala Norponiente · Moda y Fitness (2N)",
      "x": -65.54,
      "z": -2.78,
      "w": 1.84,
      "d": 6.45,
      "h": 3.7,
      "facing": "S",
      "entryX": -67.38,
      "entryZ": 1.31,
      "labelU": 0.447,
      "labelV": 0.606,
      "labelRadius": 0.78,
      "exterior": false,
      "poly": [
        [
          0.71,
          3.22
        ],
        [
          0.65,
          -1.86
        ],
        [
          0.92,
          -2.12
        ],
        [
          -0.24,
          -3.23
        ],
        [
          -0.92,
          -2.54
        ],
        [
          -0.85,
          3.21
        ]
      ],
      "desc": "Boutique de moda y tendencias en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-192",
      "wpId": 1773,
      "slug": "avo-beauty",
      "name": "Avo Beauty",
      "category": "Salud y Belleza",
      "floor": "N3",
      "floors": [
        "N3"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "N-05",
      "officialSource": "Plano Oficial SVG (galeriasgdl.mx)",
      "zone": "Domo Central",
      "x": -2.05,
      "z": 24.83,
      "w": 3.16,
      "d": 10.25,
      "h": 3.7,
      "facing": "N",
      "entryX": -4.64,
      "entryZ": 18.83,
      "labelU": 0.511,
      "labelV": 0.666,
      "labelRadius": 1.52,
      "exterior": false,
      "poly": [
        [
          -1.44,
          5.13
        ],
        [
          1.58,
          3.71
        ],
        [
          1.53,
          -0.31
        ],
        [
          0.07,
          -0.31
        ],
        [
          0.01,
          -5.12
        ],
        [
          -1.58,
          -5.12
        ]
      ],
      "desc": "Cosméticos, cuidado personal y bienestar en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-193",
      "wpId": 1771,
      "slug": "att",
      "name": "AT&T",
      "category": "Bancos y Servicios",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "I-05",
      "officialSource": "Plano Oficial SVG (galeriasgdl.mx)",
      "zone": "Ala Norponiente · Bancos y Moda",
      "x": -73.63,
      "z": -21.32,
      "w": 4.2,
      "d": 9.96,
      "h": 3.7,
      "facing": "N",
      "entryX": -70.67,
      "entryZ": -27.65,
      "labelU": 0.5,
      "labelV": 0.6,
      "labelRadius": 2.05,
      "exterior": false,
      "poly": [
        [
          -2.1,
          -2.98
        ],
        [
          -2.0,
          4.97
        ],
        [
          2.1,
          4.98
        ],
        [
          1.97,
          -4.98
        ]
      ],
      "desc": "Sucursal bancaria o servicios financieros en Plaza Galerías Guadalajara.",
      "hours": "Lun – Vie · 09:00 a 16:00 hrs"
    },
    {
      "id": "GDL-194",
      "wpId": 1769,
      "slug": "arnoldi",
      "name": "Arnoldi",
      "category": "Moda",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "J-01",
      "officialSource": "Plano Oficial SVG + INEGI 2026",
      "zone": "Ala Norponiente · Bancos y Moda",
      "x": -25.67,
      "z": 0.29,
      "w": 3.11,
      "d": 1.77,
      "h": 3.7,
      "facing": "W",
      "entryX": -28.19,
      "entryZ": 2.17,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 0.88,
      "exterior": false,
      "poly": [
        [
          -1.54,
          0.88
        ],
        [
          1.55,
          0.89
        ],
        [
          1.53,
          -0.88
        ],
        [
          -1.56,
          -0.89
        ]
      ],
      "desc": "Boutique de moda y tendencias en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-195",
      "wpId": 2373,
      "slug": "amorino",
      "name": "Amorino",
      "category": "Restaurantes",
      "floor": "PB",
      "floors": [
        "PB"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 4,
      "officialLocal": "K-12",
      "officialSource": "Plano Oficial SVG (Pasillo Oriente PB)",
      "zone": "Pasillo Oriente · Liverpool",
      "x": 4.23,
      "z": 14.02,
      "w": 2.28,
      "d": 2.22,
      "h": 1.2,
      "facing": "ALL",
      "entryX": 4.23,
      "entryZ": 14.02,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 1.09,
      "exterior": false,
      "poly": [
        [
          1.05,
          -0.42
        ],
        [
          0.8,
          -0.78
        ],
        [
          0.43,
          -1.02
        ],
        [
          -0.01,
          -1.11
        ],
        [
          -0.45,
          -1.02
        ],
        [
          -0.82,
          -0.78
        ],
        [
          -1.06,
          -0.43
        ],
        [
          -1.14,
          -0.0
        ],
        [
          -1.05,
          0.42
        ],
        [
          -0.8,
          0.78
        ],
        [
          -0.42,
          1.03
        ],
        [
          0.02,
          1.11
        ],
        [
          0.45,
          1.03
        ],
        [
          0.82,
          0.79
        ],
        [
          1.06,
          0.43
        ],
        [
          1.14,
          0.0
        ]
      ],
      "desc": "Restaurante, café o concepto gastronómico en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 12:00 a 23:00 hrs"
    },
    {
      "id": "GDL-196",
      "wpId": 1763,
      "slug": "american-eagle",
      "name": "American Eagle",
      "category": "Moda",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 2,
      "officialLocal": "G-02 a G-04 / T-1",
      "officialSource": "Sitio Oficial AE (Loc. G2-G4)",
      "zone": "Ala Sur-Poniente · Moda",
      "x": -45.09,
      "z": 15.71,
      "w": 14.58,
      "d": 16.2,
      "h": 4.2,
      "facing": "N",
      "entryX": -46.49,
      "entryZ": 6.62,
      "labelU": 0.335,
      "labelV": 0.57,
      "labelRadius": 4.51,
      "exterior": false,
      "poly": [
        [
          -7.29,
          -8.07
        ],
        [
          -7.11,
          5.76
        ],
        [
          3.96,
          5.78
        ],
        [
          3.99,
          8.1
        ],
        [
          7.29,
          8.1
        ],
        [
          7.16,
          -2.44
        ],
        [
          0.31,
          -2.46
        ],
        [
          0.23,
          -8.1
        ]
      ],
      "desc": "Boutique de moda y tendencias en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-197",
      "wpId": 2382,
      "slug": "aldo-conti",
      "name": "Aldo Conti",
      "category": "Moda",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 2,
      "officialLocal": "F-09 / F-10",
      "officialSource": "Plano Oficial SVG + INEGI 2026",
      "zone": "Pasillo Sur-Oriente",
      "x": 14.99,
      "z": 23.04,
      "w": 4.17,
      "d": 7.84,
      "h": 4.2,
      "facing": "N",
      "entryX": 12.4,
      "entryZ": 18.12,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 2.04,
      "exterior": false,
      "poly": [
        [
          -1.98,
          3.91
        ],
        [
          2.09,
          3.92
        ],
        [
          1.99,
          -3.91
        ],
        [
          -2.08,
          -3.92
        ]
      ],
      "desc": "Boutique de moda y tendencias en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-198",
      "wpId": 1760,
      "slug": "aerie",
      "name": "Aerie",
      "category": "Moda",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 2,
      "officialLocal": "G-13",
      "officialSource": "Sitio Oficial AE/Aerie + Plano SVG",
      "zone": "Domo Central",
      "x": -31.19,
      "z": 19.88,
      "w": 11.77,
      "d": 4.08,
      "h": 4.2,
      "facing": "E",
      "entryX": -23.59,
      "entryZ": 19.48,
      "labelU": 0.18,
      "labelV": 0.59,
      "labelRadius": 1.17,
      "exterior": false,
      "poly": [
        [
          5.0,
          -2.04
        ],
        [
          -5.88,
          -0.69
        ],
        [
          -5.85,
          2.03
        ],
        [
          5.89,
          -0.99
        ]
      ],
      "desc": "Boutique de moda y tendencias en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-199",
      "wpId": 1757,
      "slug": "adidas-originals",
      "name": "Adidas Originals",
      "category": "Deportes",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 2,
      "officialLocal": "K-07 / K-08",
      "officialSource": "Plano Oficial SVG (Pasillo 1N)",
      "zone": "Pasillo Oriente · Liverpool",
      "x": 19.14,
      "z": 7.32,
      "w": 4.96,
      "d": 6.97,
      "h": 4.2,
      "facing": "S",
      "entryX": 20.52,
      "entryZ": 11.81,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 2.43,
      "exterior": false,
      "poly": [
        [
          -2.39,
          3.48
        ],
        [
          2.48,
          3.49
        ],
        [
          2.39,
          -3.47
        ],
        [
          -2.47,
          -3.48
        ]
      ],
      "desc": "Tienda deportiva, calzado atlético o fitness en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-200",
      "wpId": 1754,
      "slug": "adidas",
      "name": "Adidas",
      "category": "Deportes",
      "floor": "N2",
      "floors": [
        "N2"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 2,
      "officialLocal": "G-05 a G-07",
      "officialSource": "Sitio Oficial Adidas (Loc. G5-G7)",
      "zone": "Domo Central",
      "x": -41.01,
      "z": 10.08,
      "w": 6.13,
      "d": 4.92,
      "h": 4.2,
      "facing": "E",
      "entryX": -37.02,
      "entryZ": 6.63,
      "labelU": 0.5,
      "labelV": 0.5,
      "labelRadius": 2.45,
      "exterior": false,
      "poly": [
        [
          -3.0,
          2.44
        ],
        [
          3.07,
          2.46
        ],
        [
          3.01,
          -2.45
        ],
        [
          -3.06,
          -2.47
        ]
      ],
      "desc": "Tienda deportiva, calzado atlético o fitness en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-201",
      "wpId": 1751,
      "slug": "abercrombie-fitch",
      "name": "Abercrombie & Fitch",
      "category": "Moda",
      "floor": "N3",
      "floors": [
        "N3"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 2,
      "officialLocal": "SA03-C / U-1",
      "officialSource": "Sitio Oficial Abercrombie (SA03-C)",
      "zone": "Ala Sur-Poniente · Hogar y Entretenimiento (2N)",
      "x": -45.09,
      "z": 16.34,
      "w": 12.75,
      "d": 16.54,
      "h": 4.2,
      "facing": "W",
      "entryX": -52.38,
      "entryZ": 15.0,
      "labelU": 0.498,
      "labelV": 0.359,
      "labelRadius": 5.92,
      "exterior": false,
      "poly": [
        [
          2.75,
          3.58
        ],
        [
          2.8,
          8.26
        ],
        [
          6.38,
          8.26
        ],
        [
          6.17,
          -8.24
        ],
        [
          -6.38,
          -8.27
        ],
        [
          -6.23,
          3.56
        ]
      ],
      "desc": "Boutique de moda y tendencias en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    },
    {
      "id": "GDL-202",
      "wpId": 1746,
      "slug": "2cap",
      "name": "2CAP",
      "category": "Moda",
      "floor": "N3",
      "floors": [
        "N3"
      ],
      "multiLevel": false,
      "threeLevels": false,
      "priority": 3,
      "officialLocal": "U-07",
      "officialSource": "Plano Oficial SVG (galeriasgdl.mx)",
      "zone": "Ala Sur-Poniente · Hogar y Entretenimiento (2N)",
      "x": -56.27,
      "z": 38.03,
      "w": 4.97,
      "d": 3.35,
      "h": 3.7,
      "facing": "N",
      "entryX": -57.05,
      "entryZ": 35.82,
      "labelU": 0.5,
      "labelV": 0.568,
      "labelRadius": 1.44,
      "exterior": false,
      "poly": [
        [
          2.49,
          1.67
        ],
        [
          2.45,
          -1.67
        ],
        [
          0.87,
          -1.25
        ],
        [
          -0.85,
          -1.21
        ],
        [
          -2.48,
          -1.44
        ],
        [
          -2.44,
          1.66
        ]
      ],
      "desc": "Boutique de moda y tendencias en Plaza Galerías Guadalajara.",
      "hours": "Lun – Dom · 11:00 a 21:00 hrs"
    }
  ]
};
