import type { Project } from "./site";
export type Requirement = {check:string;specification:string;basis:string};
type WorkflowStep = {title:string;items:string[];anchor?:string};
export type CaseDetails = {problem:string[];requirements:Requirement[];ownership:string[];decisions:string[];build:string[];validation:string[];iteration:string[];takeaway:string[];evidence:string[];resultNote:string};
type Entry = {problem:string[];ownership:string[];requirements:Requirement[];steps:WorkflowStep[];validation:string[];result:string;iteration:string[];takeaway:string[]};
const entries:Record<string,Entry>={
  "smart-delivery-box": {
    "problem": [
      "Develop a physical parcel enclosure with repeatable access, fit and latch/sensor integration."
    ],
    "ownership": [
      "I led a four-person team, prepared parametric CAD/DXF files, and executed the mechanical and insertion tests. The integrated enclosure was a team deliverable."
    ],
    "requirements": [
      {
        "check": "Parcel envelope",
        "specification": "30 × 30 × 40 cm",
        "basis": "Design input"
      },
      {
        "check": "Dimensional tolerance",
        "specification": "±0.5 mm",
        "basis": "CAD/DXF specification, not a measured production tolerance"
      },
      {
        "check": "Retention",
        "specification": "60 N",
        "basis": "Applied test load"
      },
      {
        "check": "Drop",
        "specification": "1 m with 5 kg payload",
        "basis": "Test condition"
      }
    ],
    "steps": [
      {
        "title": "Enclosure geometry",
        "items": [
          "I sized the wood/acrylic enclosure around the parcel envelope and prepared parametric drawings for laser cutting."
        ],
        "anchor": "design"
      },
      {
        "title": "Prototype integration",
        "items": [
          "The team integrated the latch and sensors into the fabricated enclosure."
        ]
      },
      {
        "title": "Test-informed revision",
        "items": [
          "I used latch, retention, drop and insertion test data to guide mechanical changes addressing false triggers."
        ]
      }
    ],
    "validation": [
      "I performed 600 latch cycles, a 60 N retention test, a 1 m drop with a 5 kg payload, and 200 insertion trials."
    ],
    "result": "These figures describe test scope. I used the observations to refine the design; a complete pass/fail summary and reproducible false-trigger-rate calculation are not published.",
    "iteration": [
      "Insertion and latch observations guided design revisions."
    ],
    "takeaway": [
      "The project connected fit, fabrication constraints and functional testing in one design workflow."
    ]
  },
  "nvh-test-rig": {
    "problem": [
      "Compare vibration response for rigid, rubber and isolator mounts under motor excitation."
    ],
    "ownership": [
      "This is an ongoing personal project involving a motor-driven test-rig design, ESP32-based instrumentation and vibration analysis."
    ],
    "requirements": [
      {
        "check": "Mount conditions",
        "specification": "Rigid / rubber / isolator",
        "basis": "Comparison scope"
      },
      {
        "check": "Acceleration",
        "specification": "ADXL345 over I2C",
        "basis": "Sensor interface"
      },
      {
        "check": "Motor speed",
        "specification": "Hall sensor / RPM",
        "basis": "Operating condition"
      },
      {
        "check": "Analysis",
        "specification": "RMS / peak / FFT",
        "basis": "Response metrics"
      }
    ],
    "steps": [
      {
        "title": "Excitation and mount concept",
        "items": [
          "Designed the DC motor + ERW rig around interchangeable mounting conditions."
        ],
        "anchor": "rig-design"
      },
      {
        "title": "Measurement system",
        "items": [
          "Integrated ESP32-based acceleration and RPM acquisition using an ADXL345 and Hall sensor."
        ],
        "anchor": "data-acquisition"
      },
      {
        "title": "Signal processing",
        "items": [
          "Used RMS, peak and frequency-domain analysis methods to compare vibration against speed."
        ],
        "anchor": "signal-analysis"
      }
    ],
    "validation": [
      "The measurement approach pairs acceleration with motor speed to compare response across mounts."
    ],
    "result": "Ongoing study. I have not published comparative results, sampling settings or a best-performing mount. Response amplitude alone does not establish transmissibility.",
    "iteration": [
      "Consistent excitation, sensor placement, speed, acquisition settings and mounting boundary conditions are essential to a defensible comparison."
    ],
    "takeaway": [
      "The project connects mechanical test setup with instrumentation and signal analysis."
    ]
  },
  "hybrid-health-supply-network": {
    "problem": [
      "Develop a mechanical payload interface for a drone-enabled medical-supply concept, not a deployed delivery network."
    ],
    "ownership": [
      "I led the mechanical work in a four-member team, defined requirements, fabricated polymer structural prototypes, evaluated loading and redesigned the underside mount."
    ],
    "requirements": [
      {
        "check": "Design criteria",
        "specification": "7 measurable requirements",
        "basis": "Mechanical and usability scope"
      },
      {
        "check": "Structural loading",
        "specification": "Upward and downward",
        "basis": "Test directions"
      },
      {
        "check": "Mounting strategy",
        "specification": "Two support legs, then four mounting points",
        "basis": "Design revision"
      }
    ],
    "steps": [
      {
        "title": "Select a concept",
        "items": [
          "I translated system needs into measurable requirements and used a weighted decision matrix for concept selection."
        ]
      },
      {
        "title": "Prototype the interface",
        "items": [
          "I fabricated 3D-printed structural prototypes using multiple polymer materials."
        ],
        "anchor": "prototype"
      },
      {
        "title": "Evaluate structural behavior",
        "items": [
          "I evaluated upward and downward loading to identify structural failure limits."
        ]
      },
      {
        "title": "Revise the load path",
        "items": [
          "After overload failure, I replaced two support legs with four mounting points to distribute load more evenly across the drone structure."
        ],
        "anchor": "redesign"
      }
    ],
    "validation": [
      "Structural prototypes were evaluated under upward and downward loading. Overload failure motivated the geometry change."
    ],
    "result": "A comparable post-redesign load test is needed before claiming increased load capacity.",
    "iteration": [
      "Actual load distribution depends on stiffness, contact and boundary conditions; equal load sharing is not assumed."
    ],
    "takeaway": [
      "An observed failure can drive a concrete geometry decision, but the revised design still needs comparable verification."
    ]
  },
  "f-race": {
    "problem": [
      "Communicate fabrication intent through part and assembly drawings and support structural design updates."
    ],
    "ownership": [
      "I produced AutoCAD drawings, maintained revisions and supported technical specialists using SolidWorks Simulation. The complete vehicle and analysis were collaborative work."
    ],
    "requirements": [
      {
        "check": "Documentation",
        "specification": "Part and assembly drawings",
        "basis": "Fabrication communication"
      },
      {
        "check": "Analysis",
        "specification": "SolidWorks Simulation / FEA",
        "basis": "Analysis support"
      }
    ],
    "steps": [
      {
        "title": "Prepare drawings",
        "items": [
          "I produced AutoCAD part and assembly drawings and maintained revisions."
        ],
        "anchor": "documentation"
      },
      {
        "title": "Support analysis",
        "items": [
          "I worked with technical specialists on structural simulation and design improvement."
        ],
        "anchor": "correlation"
      },
      {
        "title": "Apply design changes",
        "items": [
          "I implemented updates informed by analysis and trial observations."
        ]
      }
    ],
    "validation": [
      "Trial observations and structural analysis supported design updates; a quantitative simulation-to-test comparison is not published."
    ],
    "result": "My contribution focused on drawings, revision control and analysis support. I do not claim a quantified reduction in performance issues.",
    "iteration": [
      "Drawing revisions communicated design changes to the team."
    ],
    "takeaway": [
      "Clear revision control helps connect analysis findings to the physical build."
    ]
  },
  "bridge-building-competition": {
    "problem": [
      "Develop a competition bridge model and evaluate structural behavior through simulation and physical loading."
    ],
    "ownership": [
      "I led a five-person team through design and validation. The team's CAD, fabrication and tests were collaborative deliverables."
    ],
    "requirements": [
      {
        "check": "Structural objective",
        "specification": "Load-bearing bridge model",
        "basis": "Competition scope"
      },
      {
        "check": "Analysis",
        "specification": "SolidWorks Simulation",
        "basis": "Stress-guided geometry"
      },
      {
        "check": "Verification",
        "specification": "Physical load tests",
        "basis": "Iterative team testing"
      }
    ],
    "steps": [
      {
        "title": "Develop and analyze geometry",
        "items": [
          "The team used SolidWorks Simulation stress results to inform geometry before load testing."
        ],
        "anchor": "analysis"
      },
      {
        "title": "Build and test",
        "items": [
          "We repeated physical build and load-test cycles."
        ],
        "anchor": "testing"
      },
      {
        "title": "Communicate outcome",
        "items": [
          "I led the team through the competition and presentation."
        ]
      }
    ],
    "validation": [
      "The team used repeated physical load tests to assess the model."
    ],
    "result": "Our five-person team won First Prize among more than 100 teams. A load-test record and competition-average calculation are not published, so I do not present quantified capacity or comparative improvement.",
    "iteration": [
      "Build and load-test cycles guided geometry revisions."
    ],
    "takeaway": [
      "Simulation is useful when its assumptions and predictions can be compared with physical behavior."
    ]
  },
  "formula-sae-quick-jack": {
    "problem": [
      "Improve lifting stability of chassis quick-jack hardware while accounting for vehicle geometry and mechanical interfaces."
    ],
    "ownership": [
      "I redesigned quick-jack components in collaboration with the chassis team. Vehicle and release decisions remain team responsibilities."
    ],
    "requirements": [
      {
        "check": "Vehicle mass",
        "specification": "185 kg",
        "basis": "Design target, not rated or proof-tested load"
      },
      {
        "check": "Mechanical interfaces",
        "specification": "Chassis / jack compatibility",
        "basis": "Geometry and fit constraints"
      },
      {
        "check": "Design objective",
        "specification": "Lifting stability",
        "basis": "Load-path evaluation"
      }
    ],
    "steps": [
      {
        "title": "Evaluate geometry",
        "items": [
          "I considered jack and chassis interfaces and geometry constraints."
        ],
        "anchor": "design"
      },
      {
        "title": "Redesign components",
        "items": [
          "I evaluated mechanical interfaces and load paths with the chassis team."
        ]
      }
    ],
    "validation": [
      "For context, 185 kg corresponds to approximately 1.81 kN total static weight at standard gravity; this reference calculation is not the reaction or rated load at any single jack point."
    ],
    "result": "Design development. Fabrication status, joint stress checks, review approval and proof-load results are not published.",
    "iteration": [
      "The redesign targets lifting stability. Load cases, contact reactions, joint checks and manufacturing tolerances must be evaluated before a capacity claim."
    ],
    "takeaway": [
      "A service tool must be evaluated against actual interface geometry and load paths rather than vehicle mass alone."
    ]
  },
  "kelvin-resistance-method-study": {
    "problem": [
      "Compare two four-wire Kelvin resistance measurement methods and investigate fixture variables that can influence readings."
    ],
    "ownership": [
      "I investigated the methods across 20 terminal-crimp samples and 120 readings, applied paired t-tests and proposed an adjustable fixture concept. This public summary excludes proprietary sample details and internal data."
    ],
    "requirements": [
      {
        "check": "Experimental unit",
        "specification": "20 terminal-crimp samples",
        "basis": "Samples, not independent readings"
      },
      {
        "check": "Measurements",
        "specification": "120 readings",
        "basis": "Repeated observations"
      },
      {
        "check": "Comparison",
        "specification": "Two four-wire methods",
        "basis": "Paired comparison"
      },
      {
        "check": "Fixture variables",
        "specification": "Force / position / measurement length",
        "basis": "Controls targeted by concept"
      }
    ],
    "steps": [
      {
        "title": "Compare measurement setups",
        "items": [
          "I investigated two four-wire Kelvin methods on terminal-crimp samples."
        ],
        "anchor": "measurement-method"
      },
      {
        "title": "Analyze paired measurements",
        "items": [
          "I applied paired t-tests to compare methods. Repeated readings from the same sample are not independent experimental units."
        ]
      },
      {
        "title": "Propose fixture concept",
        "items": [
          "I proposed adjustable control of clamping force, probe positioning and measurement length."
        ]
      }
    ],
    "validation": [
      "A paired mean comparison addresses systematic differences; assessing repeatability also requires within-sample variation."
    ],
    "result": "Method study and fixture proposal. I do not publish Bosch internal readings, effect sizes or confidence intervals, and do not claim quantified improvement in accuracy or repeatability.",
    "iteration": [
      "The proposed fixture targets setup variables. Implementation and comparative retest are not claimed."
    ],
    "takeaway": [
      "Distinguish differences in means from repeatability across repeated observations."
    ]
  },
  "aluminum-potting-fixture": {
    "problem": [
      "Develop an aluminum fixture concept around specimen positioning and operator ergonomics for laboratory potting work."
    ],
    "ownership": [
      "I designed the fixture around Test Engineer requirements and coordinated feasibility and quotations with an external supplier. Proprietary geometry and customer details are excluded."
    ],
    "requirements": [
      {
        "check": "Payload",
        "specification": "10 kg",
        "basis": "Design target"
      },
      {
        "check": "Material",
        "specification": "Aluminum",
        "basis": "Fixture concept"
      },
      {
        "check": "Function",
        "specification": "Specimen positioning / ergonomics",
        "basis": "Design requirements"
      },
      {
        "check": "Manufacturing",
        "specification": "Supplier feasibility and quotation",
        "basis": "Fabrication coordination"
      }
    ],
    "steps": [
      {
        "title": "Understand handling requirements",
        "items": [
          "I addressed specimen positioning and operator ergonomics based on Test Engineer requirements."
        ]
      },
      {
        "title": "Develop fixture concept",
        "items": [
          "I designed an aluminum fixture concept for the target payload."
        ],
        "anchor": "fixture-design"
      },
      {
        "title": "Coordinate fabrication",
        "items": [
          "I discussed manufacturing feasibility and quotations with an external supplier."
        ]
      }
    ],
    "validation": [
      "For context, a 10 kg mass corresponds to approximately 98.1 N static weight at standard gravity; this is not a proof-load result."
    ],
    "result": "Design and supplier-coordination stage. Fabrication, implementation, verified load capacity and ergonomic improvement measurements are not claimed.",
    "iteration": [
      "A released design requires applicable structural, manufacturing and usability checks."
    ],
    "takeaway": [
      "A fixture connects operator needs with mechanical constraints and realistic fabrication feasibility."
    ]
  }
};
export function getCaseDetails(project:Project):CaseDetails|undefined {const e=entries[project.slug];return e?{problem:e.problem,requirements:e.requirements,ownership:e.ownership,decisions:[],build:[],validation:e.validation,iteration:e.iteration,takeaway:e.takeaway,evidence:[],resultNote:e.result}:undefined;}
export function getProjectWorkflow(project:Project):WorkflowStep[]{return entries[project.slug]?.steps??[];}
