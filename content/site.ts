import { withBasePath } from "./site-config";

export type Metric = { value: string; label: string; kind?: "test" | "reported" | "context" };

export type ProjectMedia = {
  src: string;
  alt: string;
  label?: string;
};

export type ProjectSection = {
  id: string;
  eyebrow: string;
  title: string;
  body: string[];
  mediaLabel?: string;
  mediaHint?: string;
};

export type Project = {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  role: string;
  timeline: string;
  location: string;
  teamSize?: string;
  categories: string[];
  tools: string[];
  summary: string;
  overview: {
    year: string;
    category: string;
    highlight: Metric;
  };
  metrics: Metric[];
  media?: ProjectMedia[];
  status?: string;
  source?: string;
  sections: ProjectSection[];
};

export const profile = {
  name: "Quan Tran",
  university: "University of Cincinnati",
  degree: "B.S. Mechanical Engineering",
  graduation: "May 2030",
  gpa: "3.8",
  location: "Cincinnati, Ohio",
  email: "tranv7@mail.uc.edu",
  phone: "(832) 206-7952",
  phoneHref: "+18322067952",
  linkedin: "https://www.linkedin.com/in/tvmquan",
  profileImage: withBasePath("/profile/quan-tran-headshot.webp") as string | null,
  profileImageSrcSet: `${withBasePath("/profile/quan-tran-headshot-400.webp")} 400w, ${withBasePath("/profile/quan-tran-headshot-800.webp")} 800w`,
  resume: withBasePath(process.env.NEXT_PUBLIC_RESUME_PDF_VERIFIED === "1" ? "/resume/quan-tran-resume.pdf" : "/resume/"),
  resumeDownload: process.env.NEXT_PUBLIC_RESUME_PDF_VERIFIED === "1",
  boschTimeline: "Jun 2026 — Nov 2026",
  bearcatTimeline: "Aug 2026 — Present",
  bearcatRole: "Mechanical Engineer",
};

export const projects: Project[] = [
  {
    slug: "smart-delivery-box",
    number: "01",
    title: "Smart Delivery Box",
    status: "Prototype evaluated",
    shortTitle: "Delivery Box",
    overview: { year: "2026", category: "Mechanical Design", highlight: { value: "600 cycles", label: "Latch cycling tested", kind: "test" } },
    role: "Mechanical Lead",
    timeline: "Feb 2026 — Mar 2026",
    location: "Cincinnati, Ohio",
    teamSize: "4 people",
    categories: ["Mechanical Design", "Prototype Development", "Validation"],
    tools: ["Parametric CAD", "DXF", "Laser cutting", "Test logs"],
    summary: "Led enclosure design and mechanical testing for a laser-cut parcel box at RevolutionUC Hackathon.",
    metrics: [
      { value: "600", label: "Latch cycles tested", kind: "test" },
      { value: "60 N", label: "Retention test load", kind: "test" },
      { value: "1 m", label: "Drop height · 5 kg payload", kind: "test" },
      { value: "200", label: "Insertion trials", kind: "test" },
    ],
    sections: [
      {
        id: "challenge",
        eyebrow: "01 / Challenge",
        title: "Turn a hackathon concept into a physical system that can be tested.",
        body: ["The enclosure needed to accommodate 30 × 30 × 40 cm parcels while supporting a reliable latch and sensor integration.", "The mechanical work had to move beyond a visual mockup and into measurable performance."],
        mediaLabel: "PROJECT PHOTO",
        mediaHint: "Enclosure overview required",
      },
      {
        id: "design",
        eyebrow: "02 / Design",
        title: "Parametric geometry prepared for fabrication.",
        body: ["Led a four-person team to design a laser-cut wood and acrylic enclosure at the RevolutionUC Hackathon.", "Produced parametric CAD and DXF files with ±0.5 mm dimensional tolerances.", "Designed around 30 × 30 × 40 cm parcels."],
        mediaLabel: "CAD RENDER",
        mediaHint: "Parametric enclosure CAD required",
      },
      {
        id: "validation",
        eyebrow: "03 / Validation",
        title: "Repeatable tests exposed what needed to change.",
        body: ["Durability testing: 600 latch cycles.", "Retention test: 60 N.", "Drop test: 1 m with a 5 kg load.", "Insertion testing: 200 trials.", "Test data guided mechanical design iterations addressing false triggers."],
        mediaLabel: "TEST SETUP",
        mediaHint: "Cycle or drop-test media required",
      },
    ],
  },
  {
    slug: "nvh-test-rig",
    number: "02",
    title: "NVH Test Rig",
    status: "Ongoing study",
    shortTitle: "NVH Test Rig",
    overview: { year: "2026", category: "Vibration & Data Acquisition", highlight: { value: "3 mount types", label: "Rigid, rubber & isolator comparison", kind: "context" } },
    role: "Personal Project",
    timeline: "Jan 2026 — Present",
    location: "Ohio, United States",
    categories: ["Vibration Testing", "Data Acquisition", "Signal Analysis"],
    tools: ["ESP32", "ADXL345 / I2C", "Hall sensor / RPM", "RMS / peak", "FFT"],
    summary: "An ongoing DC motor excitation study comparing mount conditions using synchronized vibration and RPM measurements.",
    metrics: [
      { value: "3", label: "Mount types: rigid, rubber, isolator", kind: "context" },
      { value: "ESP32", label: "Synchronized data acquisition", kind: "context" },
      { value: "RMS / peak", label: "Vibration amplitude metrics", kind: "context" },
      { value: "FFT", label: "Frequency-domain analysis", kind: "context" },
    ],
    sections: [
      { id: "rig-design", eyebrow: "01 / Test rig", title: "Controlled excitation with interchangeable mounts.", body: ["Engineered a DC motor + ERW validation rig with rigid, rubber, and isolator mounts to benchmark vibration isolation performance."] },
      { id: "data-acquisition", eyebrow: "02 / Data acquisition", title: "Time-aligned vibration and speed measurements.", body: ["Integrated synchronized data acquisition on an ESP32.", "Captured vibration using an ADXL345 accelerometer over I2C.", "Measured RPM with a Hall sensor.", "This connects the captured vibration data to motor speed."] },
      { id: "signal-analysis", eyebrow: "03 / Signal analysis", title: "Compare vibration across speed and mounting conditions.", body: ["Quantified vibration versus speed using RMS and peak metrics.", "Used FFT analysis to compare the isolation effectiveness of the interchangeable mounts."] },
    ],
  },
  {
    slug: "hybrid-health-supply-network",
    number: "03",
    title: "Drone Payload Interface",
    status: "Prototype tested; redesign",
    source: "Hybrid Health Supply Network — medical-supply concept",
    shortTitle: "Payload Interface",
    overview: { year: "2025", category: "Product Development", highlight: { value: "7 requirements", label: "Measurable design requirements", kind: "context" } },
    role: "Project Lead, Mechanical Design",
    timeline: "Aug 2025 — Dec 2025",
    location: "Cincinnati, Ohio",
    teamSize: "4 people",
    categories: ["Requirements", "Structural Prototyping", "Load Validation"],
    tools: ["3D printing", "Polymer prototyping", "Load testing", "Design iteration"],
    summary: "Mechanical interface development for a drone-enabled medical-supply concept, from seven requirements to load testing and mount redesign after overload.",
    metrics: [
      { value: "7", label: "Mechanical & usability requirements", kind: "context" },
      { value: "4", label: "Team members", kind: "context" },
      { value: "2", label: "Load directions evaluated", kind: "test" },
      { value: "2 to 4", label: "Payload-mount support points", kind: "context" },
    ],
    sections: [
      {
        id: "requirements",
        eyebrow: "01 / Requirements",
        title: "Translate system needs into measurable engineering criteria.",
        body: ["Translated system needs into seven measurable mechanical and usability requirements for a drone-enabled medical supply platform.", "Led a four-member team through concept development and prototype validation."],
        mediaLabel: "REQUIREMENT TABLE",
        mediaHint: "Requirements or concept documentation required",
      },
      {
        id: "prototype",
        eyebrow: "02 / Prototype & Test",
        title: "Use physical prototypes to characterize structural performance.",
        body: ["Fabricated 3D-printed structural prototypes using multiple polymer materials.", "Evaluated load capacity under upward and downward loading to characterize structural performance and identify failure limits."],
        mediaLabel: "PROTOTYPE PHOTO",
        mediaHint: "3D-printed structural prototype required",
      },
      {
        id: "redesign",
        eyebrow: "03 / Redesign",
        title: "Turn overload failure into a stronger mounting strategy.",
        body: ["Redesigned the underside payload-mount geometry after overload failure.", "Replaced two support legs with four mounting points to distribute load more evenly across the drone structure."],
        mediaLabel: "REDESIGN DETAIL",
        mediaHint: "Payload-mount redesign evidence required",
      },
    ],
  },
  {
    slug: "f-race",
    number: "04",
    title: "F-Race STEM Competition",
    status: "Competition work",
    shortTitle: "F-Race",
    overview: { year: "2024", category: "Design & Analysis", highlight: { value: "AutoCAD", label: "Part & assembly drawings", kind: "context" } },
    role: "Mechanical Design Contributor",
    timeline: "Sep 2024 — Oct 2024",
    location: "Ho Chi Minh City, Vietnam",
    categories: ["Technical Drawing", "FEA Support", "Physical Correlation"],
    tools: ["AutoCAD", "SolidWorks Simulation", "Revision control"],
    summary: "Manufacturing drawings and simulation support connected to trial-run observations and structural updates.",
    metrics: [
      { value: "CAD", label: "Part and assembly drawings", kind: "context" },
      { value: "15", label: "Presentation judges", kind: "context" },
      { value: "400+", label: "Presentation audience", kind: "context" },
      { value: "FEA", label: "Structural analysis support", kind: "context" },
    ],
    sections: [
      {
        id: "documentation",
        eyebrow: "01 / Documentation",
        title: "Drawings that support manufacturing clarity.",
        body: ["AutoCAD part and assembly drawings were produced and maintained through revision control to make fabrication intent clearer for the team."],
        mediaLabel: "ENGINEERING DRAWING",
        mediaHint: "Approved drawing sheet required",
      },
      {
        id: "correlation",
        eyebrow: "02 / Correlation",
        title: "Support structural analysis with simulation.",
        body: ["Supported technical experts with SolidWorks Simulation / FEA for structural analysis and design improvements."],
        mediaLabel: "FEA RESULT",
        mediaHint: "Simulation image required",
      },
      {
        id: "result",
        eyebrow: "03 / Result",
        title: "Turn findings into an updated build.",
        body: ["Implemented structural design updates informed by analysis and trial observations.", "The work was presented to 15 judges and an audience of more than 400 people."],
        mediaLabel: "COMPETITION PHOTO",
        mediaHint: "Presentation or vehicle media required",
      },
    ],
  },
  {
    slug: "bridge-building-competition",
    number: "05",
    title: "Bridge Building Competition",
    status: "Competition work",
    shortTitle: "Bridge Building",
    overview: { year: "2023", category: "Structural Design", highlight: { value: "1st place", label: "Competition result", kind: "context" } },
    role: "Team Leader",
    timeline: "Mar 2023 — Apr 2023",
    location: "Ho Chi Minh City, Vietnam",
    teamSize: "5 people",
    categories: ["Structural Design", "FEA", "Load Validation"],
    tools: ["SolidWorks", "SolidWorks Simulation", "Iterative load testing"],
    summary: "A first-prize bridge developed through structural simulation, physical load testing, and team-led design iteration.",
    metrics: [
      { value: "5", label: "Team members", kind: "context" },
      { value: "1st", label: "Place among 100+ teams", kind: "context" },
      { value: "800+", label: "Presentation audience" },
    ],
    sections: [
      {
        id: "analysis",
        eyebrow: "01 / Analysis",
        title: "Use simulation to turn a bridge concept into a load-bearing structure.",
        body: ["The bridge was designed and analyzed in SolidWorks Simulation.", "Stress results guided the geometry before the team committed to physical load-testing cycles."],
        mediaLabel: "SIMULATION RESULT",
        mediaHint: "Bridge FEA or CAD image required",
      },
      {
        id: "testing",
        eyebrow: "02 / Testing",
        title: "Iterate against measured structural performance.",
        body: ["Five-person team led from design through validation.", "The team repeated build and load-test cycles to evaluate structural performance.", "Performance measured through iterative stress and load testing."],
        mediaLabel: "LOAD TEST",
        mediaHint: "Physical bridge test media required",
      },
      {
        id: "result",
        eyebrow: "03 / Result",
        title: "First place among more than 100 teams.",
        body: ["The project won First Prize and was presented to an audience of more than 800 people, connecting the technical result with a clear engineering explanation."],
        mediaLabel: "COMPETITION RECORD",
        mediaHint: "Award or presentation photo required",
      },
    ],
  },
  {
    slug: "water-jet-car",
    number: "06",
    title: "Water Jet Car Competition",
    shortTitle: "Water Jet Car",
    overview: { year: "2022", category: "STEM Competition", highlight: { value: "Top 4", label: "Competition result", kind: "context" } },
    role: "STEM Club Competition Team",
    timeline: "2022",
    location: "Ho Chi Minh City, Vietnam",
    categories: ["STEM Competition", "Prototype Build", "Team Collaboration"],
    tools: ["Competition prototyping", "Team collaboration", "Performance testing"],
    summary: "A school STEM competition entry that earned a Top 4 result in 2022.",
    metrics: [
      { value: "TOP 4", label: "Competition result" },
      { value: "2022", label: "Competition year" },
      { value: "STEM", label: "School team" },
    ],
    sections: [
      {
        id: "competition",
        eyebrow: "01 / Competition",
        title: "An early competition build in the engineering portfolio.",
        body: ["Represented Nguyen Huu Huan High School through the STEM Club and achieved a Top 4 result in the Water Jet Car competition in 2022.", "I participated as a member of the school STEM Club competition team."],
        mediaLabel: "ARCHIVE MEDIA",
        mediaHint: "Water Jet Car photos or design records required",
      },
    ],
  },
  {
    slug: "city-level-water-rocket",
    number: "07",
    title: "City-Level Water Rocket",
    shortTitle: "Water Rocket",
    overview: { year: "2021", category: "STEM Competition", highlight: { value: "Top 8", label: "Competition result", kind: "context" } },
    role: "STEM Club Competition Team",
    timeline: "2021",
    location: "Ho Chi Minh City, Vietnam",
    categories: ["City-Level Competition", "Prototype Build", "STEM Engineering"],
    tools: ["Competition prototyping", "Team collaboration", "Performance testing"],
    summary: "A city-level water-rocket competition entry that placed in the Top 8 in 2021.",
    metrics: [
      { value: "TOP 8", label: "City-level result" },
      { value: "2021", label: "Competition year" },
      { value: "CITY", label: "Competition level" },
    ],
    sections: [
      {
        id: "competition",
        eyebrow: "01 / Competition",
        title: "A city-level result from the start of the engineering journey.",
        body: ["Represented Nguyen Huu Huan High School through the STEM Club and earned a Top 8 placement in the City-Level Water Rocket competition in 2021.", "I participated as a member of the school STEM Club competition team."],
        mediaLabel: "ARCHIVE MEDIA",
        mediaHint: "Water Rocket photos or design records required",
      },
    ],
  },
{
  "slug": "formula-sae-quick-jack",
  "number": "08",
  "title": "Formula SAE Quick-Jack Adapter",
  "shortTitle": "Quick-Jack",
  "overview": {
    "year": "2026",
    "category": "Mechanical Design",
    "highlight": {
      "value": "185 kg",
      "label": "Target vehicle mass",
      "kind": "context"
    }
  },
  "status": "Design development",
  "source": "Bearcat Electric Racing — University of Cincinnati",
  "role": "Mechanical Engineer · Chassis collaboration",
  "timeline": "Aug 2026 — Present (team tenure)",
  "location": "Cincinnati, Ohio",
  "categories": [
    "Mechanical Design",
    "Structural Hardware",
    "Vehicle Integration"
  ],
  "tools": [
    "Geometry evaluation",
    "Interface design",
    "Load-path assessment"
  ],
  "summary": "Redesigned chassis quick-jack components for a 185 kg target vehicle mass, considering lifting stability, geometry, mechanical interfaces and load paths.",
  "metrics": [
    {
      "value": "185 kg",
      "label": "Vehicle mass design target",
      "kind": "context"
    },
    {
      "value": "Design",
      "label": "Development status",
      "kind": "context"
    }
  ],
  "sections": [
    {
      "id": "design",
      "eyebrow": "Design",
      "title": "Quick-jack component redesign",
      "body": [
        "Collaborated with the chassis team to evaluate geometry, interfaces and load paths."
      ]
    }
  ]
},
{
  "slug": "kelvin-resistance-method-study",
  "number": "09",
  "title": "Kelvin Resistance Measurement Study",
  "shortTitle": "Kelvin Study",
  "overview": {
    "year": "2026",
    "category": "Experimental Engineering",
    "highlight": {
      "value": "20 samples",
      "label": "120 resistance readings",
      "kind": "test"
    }
  },
  "status": "Method study; fixture concept",
  "source": "Bosch Automotive R&D Center Vietnam",
  "role": "Testing & Validation Engineer Intern",
  "timeline": "Jun 2026 — Nov 2026 (internship tenure)",
  "location": "Ho Chi Minh City, Vietnam",
  "categories": [
    "Measurement Systems",
    "Experimental Design",
    "Statistical Analysis"
  ],
  "tools": [
    "Four-wire Kelvin measurement",
    "Paired t-test",
    "Fixture concept design"
  ],
  "summary": "Compared two four-wire resistance measurement methods across 20 terminal-crimp samples and 120 readings, and proposed a fixture concept to control measurement setup.",
  "metrics": [
    {
      "value": "20",
      "label": "Terminal-crimp samples",
      "kind": "test"
    },
    {
      "value": "120",
      "label": "Repeated readings",
      "kind": "test"
    },
    {
      "value": "2",
      "label": "Methods compared",
      "kind": "test"
    }
  ],
  "sections": [
    {
      "id": "measurement-method",
      "eyebrow": "Method",
      "title": "Paired measurement comparison",
      "body": [
        "Applied paired t-tests and proposed an adjustable fixture concept."
      ]
    }
  ]
},
{
  "slug": "aluminum-potting-fixture",
  "number": "10",
  "title": "Aluminum Potting Fixture",
  "shortTitle": "Potting Fixture",
  "overview": {
    "year": "2026",
    "category": "Fixture Design",
    "highlight": {
      "value": "10 kg",
      "label": "Target payload",
      "kind": "context"
    }
  },
  "status": "Design; supplier coordination",
  "source": "Bosch Automotive R&D Center Vietnam",
  "role": "Testing & Validation Engineer Intern",
  "timeline": "Jun 2026 — Nov 2026 (internship tenure)",
  "location": "Ho Chi Minh City, Vietnam",
  "categories": [
    "Fixture Design",
    "Ergonomics",
    "Manufacturability"
  ],
  "tools": [
    "Mechanical design",
    "Specimen positioning",
    "Fabrication feasibility"
  ],
  "summary": "Designed an aluminum fixture concept for specimen positioning and ergonomics, targeting a 10 kg payload and coordinating fabrication feasibility with a supplier.",
  "metrics": [
    {
      "value": "10 kg",
      "label": "Target payload",
      "kind": "context"
    },
    {
      "value": "Aluminum",
      "label": "Fixture material",
      "kind": "context"
    },
    {
      "value": "Design",
      "label": "Fabrication planning",
      "kind": "context"
    }
  ],
  "sections": [
    {
      "id": "fixture-design",
      "eyebrow": "Design",
      "title": "Specimen positioning and ergonomics",
      "body": [
        "Designed the fixture concept and coordinated feasibility and quotations with an external supplier."
      ]
    }
  ]
}
];

export const skillGroups = [
  {
    label: "Mechanical design & simulation",
    skills: [
      "SolidWorks / CSWP",
      "Siemens NX",
      "AutoCAD",
      "Autodesk Inventor",
      "ANSYS Workbench / basic structural FEA",
      "SolidWorks Simulation / FEA",
      "GD&T",
      "Tolerance analysis",
    ],
    links: [
      ["Quick-jack · Interface design", "/projects/formula-sae-quick-jack/#engineering-process"],
      ["SolidWorks · Bridge design", "/projects/bridge-building-competition/#engineering-process"],
      ["AutoCAD · F-Race drawings", "/projects/f-race/#engineering-process"],
    ],
  },
  {
    label: "Manufacturing & prototyping",
    skills: ["Additive manufacturing / 3D printing", "Laser cutting", "Welding", "Soldering", "Engineering drawings", "Design for manufacturability (DFM)", "Drilling", "Basic shop fabrication"],
    links: [
      ["Laser cutting · Delivery Box", "/projects/smart-delivery-box/#design"],
      ["3D printing · Payload Interface", "/projects/hybrid-health-supply-network/#prototype"],
    ],
  },
  {
    label: "Testing & validation",
    skills: [
      "Mechanical testing",
      "Electrical testing",
      "Environmental testing",
      "Chamber testing",
      "Fixture design / setup",
      "Measurement system setup",
      "Test planning",
      "Experimental design",
      "Test method evaluation",
      "Instrumentation",
      "Test-plan interpretation",
      "Data analysis",
      "Failure analysis",
      "Pass / fail reporting",
      "Failure-mode documentation",
    ],
    links: [
      ["Kelvin method · Measurement study", "/projects/kelvin-resistance-method-study/"],
      ["Potting fixture · Design", "/projects/aluminum-potting-fixture/"],
      ["Mechanical testing · Delivery Box", "/projects/smart-delivery-box/#validation"],
    ],
  },
  {
    label: "Programming, instrumentation & data analysis",
    skills: [
      "Python",
      "C/C++",
      "MATLAB",
      "LabVIEW",
      "Arduino",
      "ESP32",
      "Sensor integration",
      "Data acquisition (DAQ)",
      "Data logging",
      "Statistical analysis",
      "Signal processing (RMS/FFT)",
      "Measurement data analysis",
      "ADXL345 / I2C",
      "Hall sensor / RPM",
      "Microsoft Office / MOS",
    ],
    links: [
      ["ESP32 & sensors · NVH Test Rig", "/projects/nvh-test-rig/#data-acquisition"],
      ["RMS / peak & FFT · NVH analysis", "/projects/nvh-test-rig/#signal-analysis"],
    ],
  },
];

export const boschMetrics: Metric[] = [
  { value: "5+", label: "Validation procedures conducted" },
  { value: "300+", label: "Connector specimens prepared / tested" },
  { value: "6+", label: "Customer-specific validation projects" },
  { value: "5+", label: "Pass / fail reports" },
];

export const bearcatHighlights = [
  {
    title: "Motor test bench",
    detail: "Developed mechanical design concepts for a 20,000 rpm motor test bench, incorporating fixture layout and safety mechanisms for controlled high-speed operation.",
  },
  {
    title: "Quick-jack redesign",
    detail: "Redesigned chassis quick-jack components in collaboration with the chassis team for a 185 kg target vehicle mass, evaluating geometry, mechanical interfaces, and load paths to improve lifting stability.",
  },
  {
    title: "LiDAR sensor evaluation",
    detail: "Evaluated Ouster OS1 and OS1 Max LiDAR sensors for Formula SAE driverless development. Modeled geometric field-of-view coverage at a 1.1 m mounting height to assess cone visibility, sensor placement, and vehicle integration constraints.",
  },
  {
    title: "Brake-line integration",
    detail: "Supported brake-line layout development by coordinating routing and component placement with drivetrain members to address packaging and vehicle-integration constraints.",
  },
];

// Project numbers follow display order; slugs preserve existing links.
export const featuredProjects = ["formula-sae-quick-jack", "smart-delivery-box", "hybrid-health-supply-network"].map(slug => projects.find(project => project.slug === slug)!);
export const supportingProjects = projects.filter(project => ["bridge-building-competition", "f-race"].includes(project.slug));
export const archiveProjects = projects.filter(project => ["water-jet-car", "city-level-water-rocket"].includes(project.slug));

export const earlyProjects = projects.filter(project => ["f-race", "bridge-building-competition", "water-jet-car", "city-level-water-rocket"].includes(project.slug));
export const engineeringProjects = [...featuredProjects, ...projects.filter(project => !featuredProjects.includes(project) && !earlyProjects.includes(project))];
