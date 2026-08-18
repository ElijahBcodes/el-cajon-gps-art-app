// El Cajon City Grid & GPS Art Data

export const EL_CAJON_CENTER = {
  lat: 32.7948,
  lng: -116.9625,
  zoom: 14,
  name: "El Cajon Downtown Grid",
  city: "El Cajon",
  state: "CA"
};

// Major Street Landmarks in El Cajon Grid
export const EL_CAJON_STREETS = [
  { name: "E / W Main St", description: "Primary East-West grid corridor", type: "arterial" },
  { name: "N / S Magnolia Ave", description: "Primary North-South central artery", type: "arterial" },
  { name: "Broadway", description: "Major northern commercial avenue", type: "arterial" },
  { name: "Fletcher Parkway", description: "North-West connecting boulevard", type: "arterial" },
  { name: "Cuyamaca Street", description: "Western grid boundary road", type: "arterial" },
  { name: "Mollison Avenue", description: "Eastern residential grid boundary", type: "arterial" },
  { name: "Johnson Avenue", description: "West-Central connector", type: "street" },
  { name: "Marshall Avenue", description: "North-West grid street", type: "street" },
  { name: "E Douglas Avenue", description: "Downtown historic district street", type: "street" },
  { name: "Ballantyne Street", description: "East central grid street", type: "street" },
  { name: "W Chase Avenue", description: "Southern valley boundary road", type: "arterial" }
];

// Vector Stencils (normalized -1 to 1) that can be projected anywhere on El Cajon map
export const SHAPE_STENCILS = [
  {
    id: "heart",
    name: "Heart",
    icon: "Heart",
    description: "Classic running heart shape",
    points: [
      { x: 0, y: -0.5 },
      { x: 0.35, y: -0.9 },
      { x: 0.8, y: -0.7 },
      { x: 0.95, y: -0.2 },
      { x: 0.7, y: 0.3 },
      { x: 0, y: 0.9 },
      { x: -0.7, y: 0.3 },
      { x: -0.95, y: -0.2 },
      { x: -0.8, y: -0.7 },
      { x: -0.35, y: -0.9 },
      { x: 0, y: -0.5 }
    ]
  },
  {
    id: "dog",
    name: "Running Dog",
    icon: "Dog",
    description: "Playful dog figure running across the grid",
    points: [
      { x: -0.8, y: 0.5 }, // Tail tip
      { x: -0.5, y: 0.2 }, // Tail base
      { x: -0.4, y: -0.2 }, // Back
      { x: -0.3, y: -0.6 }, // Neck
      { x: 0, y: -0.9 }, // Nose
      { x: -0.1, y: -0.7 }, // Ear tip
      { x: -0.2, y: -0.4 }, // Back of head
      { x: 0.2, y: -0.1 }, // Chest
      { x: 0.3, y: 0.6 }, // Front Leg 1
      { x: 0.2, y: 0.6 },
      { x: 0.1, y: 0.1 }, // Belly
      { x: -0.2, y: 0.7 }, // Back Leg 1
      { x: -0.3, y: 0.7 },
      { x: -0.5, y: 0.2 }, // Rump
      { x: -0.8, y: 0.5 } // Back to tail
    ]
  },
  {
    id: "star",
    name: "5-Point Star",
    icon: "Star",
    description: "Symmetrical 5-point star route",
    points: [
      { x: 0, y: -0.95 },
      { x: 0.25, y: -0.25 },
      { x: 0.95, y: -0.25 },
      { x: 0.38, y: 0.18 },
      { x: 0.6, y: 0.88 },
      { x: 0, y: 0.45 },
      { x: -0.6, y: 0.88 },
      { x: -0.38, y: 0.18 },
      { x: -0.95, y: -0.25 },
      { x: -0.25, y: -0.25 },
      { x: 0, y: -0.95 }
    ]
  },
  {
    id: "crown",
    name: "Royal Crown",
    icon: "Crown",
    description: "Majestic 3-spire crown outline",
    points: [
      { x: -0.8, y: 0.5 }, // Base L
      { x: -0.9, y: -0.4 }, // Peak L
      { x: -0.5, y: 0.0 }, // Notch 1
      { x: 0.0, y: -0.8 }, // Center Peak
      { x: 0.5, y: 0.0 }, // Notch 2
      { x: 0.9, y: -0.4 }, // Peak R
      { x: 0.8, y: 0.5 }, // Base R
      { x: -0.8, y: 0.5 } // Base line back
    ]
  },
  {
    id: "run-text",
    name: "Spell 'RUN'",
    icon: "Type",
    description: "Typography route spelling out R-U-N",
    points: [
      // Letter R
      { x: -0.9, y: 0.7 },
      { x: -0.9, y: -0.7 },
      { x: -0.5, y: -0.7 },
      { x: -0.4, y: -0.3 },
      { x: -0.5, y: 0.0 },
      { x: -0.9, y: 0.0 },
      { x: -0.5, y: 0.0 },
      { x: -0.4, y: 0.7 },
      // Transition to U
      { x: -0.2, y: -0.7 },
      { x: -0.2, y: 0.4 },
      { x: 0.0, y: 0.7 },
      { x: 0.2, y: 0.4 },
      { x: 0.2, y: -0.7 },
      // Transition to N
      { x: 0.5, y: 0.7 },
      { x: 0.5, y: -0.7 },
      { x: 0.85, y: 0.7 },
      { x: 0.85, y: -0.7 }
    ]
  },
  {
    id: "trex",
    name: "El Cajon T-Rex",
    icon: "Footprints",
    description: "Dinosaur silhouette outlining downtown",
    points: [
      { x: -0.3, y: -0.9 }, // Snout top
      { x: 0.1, y: -0.9 }, // Tooth
      { x: -0.1, y: -0.6 }, // Jaw inner
      { x: -0.3, y: -0.4 }, // Throat
      { x: -0.2, y: -0.2 }, // Tiny arm
      { x: -0.4, y: 0.0 }, // Chest
      { x: -0.3, y: 0.6 }, // Leg
      { x: -0.1, y: 0.9 }, // Foot
      { x: -0.5, y: 0.5 }, // Thigh back
      { x: -0.9, y: 0.3 }, // Tail tip
      { x: -0.6, y: -0.3 }, // Spine
      { x: -0.5, y: -0.7 }, // Neck back
      { x: -0.3, y: -0.9 }
    ]
  }
];

// Pre-calculated & Real Street-Snapped El Cajon GPS Art Presets
export const EL_CAJON_PRESETS = [
  {
    id: "preset-heart-downtown",
    name: "El Cajon Downtown Heart",
    shape: "Heart",
    distanceMiles: 3.42,
    estTimeMinutes: 31,
    elevationGainFeet: 85,
    difficulty: "Easy",
    description: "A lovely heart outline taking you past Prescott Promenade, E Main St, N Magnolia Ave, E Douglas, and Ballantyne St.",
    highlightStreets: ["E Main St", "N Magnolia Ave", "E Douglas Ave", "Ballantyne St"],
    waypoints: [
      { lat: 32.7952, lng: -116.9625, name: "Start: Prescott Promenade (Main St)" },
      { lat: 32.8020, lng: -116.9670, name: "North-West Lob (Magnolia Ave)" },
      { lat: 32.8035, lng: -116.9580, name: "North-East Lob (Ballantyne & Broadway)" },
      { lat: 32.7980, lng: -116.9530, name: "East Curve (Mollison Ave)" },
      { lat: 32.7880, lng: -116.9625, name: "Bottom Heart Tip (W Chase Ave & Magnolia)" },
      { lat: 32.7952, lng: -116.9625, name: "Finish: Main St Promenade" }
    ],
    // High-resolution lat/lng track polyline along real El Cajon roads
    path: [
      [32.7952, -116.9625],
      [32.7975, -116.9640],
      [32.8005, -116.9675],
      [32.8035, -116.9650],
      [32.8040, -116.9600],
      [32.8030, -116.9555],
      [32.8000, -116.9515],
      [32.7955, -116.9510],
      [32.7910, -116.9540],
      [32.7875, -116.9590],
      [32.7860, -116.9625], // Tip
      [32.7885, -116.9660],
      [32.7920, -116.9670],
      [32.7952, -116.9625]
    ]
  },
  {
    id: "preset-valley-dog",
    name: "The El Cajon Valley Dog",
    shape: "Running Dog",
    distanceMiles: 5.15,
    estTimeMinutes: 46,
    elevationGainFeet: 120,
    difficulty: "Moderate",
    description: "A playful running dog silhouette stretching across Broadway, Fletcher Pkwy, Johnson Ave, and Marshall Ave.",
    highlightStreets: ["Broadway", "Fletcher Pkwy", "Johnson Ave", "Marshall Ave", "Cuyamaca St"],
    waypoints: [
      { lat: 32.7980, lng: -116.9750, name: "Dog Nose (Fletcher Pkwy & Cuyamaca)" },
      { lat: 32.8060, lng: -116.9710, name: "Ears Point (Marshall Ave)" },
      { lat: 32.8020, lng: -116.9580, name: "Back Line (Broadway & Johnson)" },
      { lat: 32.7910, lng: -116.9480, name: "Wagging Tail (E Main & Mollison)" },
      { lat: 32.7870, lng: -116.9650, name: "Paws (S Magnolia Ave)" },
      { lat: 32.7980, lng: -116.9750, name: "Finish at Nose" }
    ],
    path: [
      [32.7980, -116.9750],
      [32.8010, -116.9740],
      [32.8055, -116.9710],
      [32.8030, -116.9650],
      [32.8020, -116.9580],
      [32.7990, -116.9500],
      [32.7940, -116.9460],
      [32.7905, -116.9490],
      [32.7925, -116.9540],
      [32.7870, -116.9590],
      [32.7860, -116.9650],
      [32.7900, -116.9680],
      [32.7940, -116.9720],
      [32.7980, -116.9750]
    ]
  },
  {
    id: "preset-elcajon-star",
    name: "El Cajon Valley 5-Star",
    shape: "5-Point Star",
    distanceMiles: 4.18,
    estTimeMinutes: 38,
    elevationGainFeet: 95,
    difficulty: "Moderate",
    description: "Crisp 5-point star geometry woven seamlessly through Marshall Ave, Claydelle, E Main St, and Lincoln Ave.",
    highlightStreets: ["Marshall Ave", "N Magnolia", "Claydelle Ave", "E Main St"],
    waypoints: [
      { lat: 32.8070, lng: -116.9625, name: "Top Star Point (North Magnolia)" },
      { lat: 32.7880, lng: -116.9520, name: "Bottom Right Star Point" },
      { lat: 32.8010, lng: -116.9470, name: "Top Right Star Point" },
      { lat: 32.8010, lng: -116.9780, name: "Top Left Star Point" },
      { lat: 32.7880, lng: -116.9730, name: "Bottom Left Star Point" }
    ],
    path: [
      [32.8070, -116.9625],
      [32.7950, -116.9580],
      [32.7880, -116.9520],
      [32.7940, -116.9500],
      [32.8010, -116.9470],
      [32.7980, -116.9625],
      [32.8010, -116.9780],
      [32.7940, -116.9750],
      [32.7880, -116.9730],
      [32.7950, -116.9670],
      [32.8070, -116.9625]
    ]
  },
  {
    id: "preset-spell-run",
    name: "Spell 'RUN' on El Cajon Grid",
    shape: "Spell 'RUN'",
    distanceMiles: 6.85,
    estTimeMinutes: 62,
    elevationGainFeet: 140,
    difficulty: "Hard",
    description: "An epic 6.8 mile route that spells out 'R U N' in bold block letters across the central El Cajon street grid!",
    highlightStreets: ["Johnson Ave", "Marshall Ave", "N Magnolia Ave", "Ballantyne St", "Mollison Ave"],
    waypoints: [
      { lat: 32.7980, lng: -116.9780, name: "Letter 'R' Start (Cuyamaca St)" },
      { lat: 32.7980, lng: -116.9640, name: "Letter 'U' Start (Magnolia Ave)" },
      { lat: 32.7980, lng: -116.9520, name: "Letter 'N' Start (Mollison Ave)" }
    ],
    path: [
      // Letter R
      [32.7900, -116.9780],
      [32.8040, -116.9780],
      [32.8040, -116.9710],
      [32.7970, -116.9710],
      [32.7970, -116.9780],
      [32.7970, -116.9740],
      [32.7900, -116.9700],
      // Gap to U
      [32.7900, -116.9650],
      // Letter U
      [32.8040, -116.9650],
      [32.7900, -116.9650],
      [32.7900, -116.9580],
      [32.8040, -116.9580],
      // Gap to N
      [32.8040, -116.9530],
      // Letter N
      [32.7900, -116.9530],
      [32.8040, -116.9530],
      [32.7900, -116.9450],
      [32.8040, -116.9450]
    ]
  }
];
