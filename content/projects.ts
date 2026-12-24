import type { Project, ProjectMedia } from "@/types/portfolio";

const poster = (name: string, alt: string): ProjectMedia => ({
  src: `/images/projects/${name}.svg`, alt, width: 1200, height: 750,
  caption: "Original editorial illustration; not a product screenshot or evidence of deployment.",
});

// Published means visible, not production-deployed. Keep unverified dates, roles,
// results and external URLs null; sample entries are explicitly fictional studies.
export const projects: readonly Project[] = [
  {
    "id": "drone",
    "slug": "drone",
    "title": "Drones",
    "category": "Aerial robotics",
    "publicationStatus": "published",
    "description": "I built hexacopters and quadcopters for two different jobs: monitoring crops from above and flying autonomous missions.",
    "visualMode": "drone",
    "featured": true,
    "featuredOrder": 1,
    "image": {
      "src": "/images/projects/drone/cover.webp",
      "alt": "Three views of the drones build",
      "width": 1500,
      "height": 840
    },
    "gallery": [
      {
        "src": "/images/projects/drone/3.webp",
        "alt": "Drones build photograph 3",
        "width": 941,
        "height": 705
      },
      {
        "src": "/images/projects/drone/1.webp",
        "alt": "Drones build photograph 1",
        "width": 960,
        "height": 1280
      },
      {
        "src": "/images/projects/drone/2.webp",
        "alt": "Drones build photograph 2",
        "width": 960,
        "height": 1280
      }
    ],
    "videos": [
      {
        "src": "/images/projects/drone/demo.mp4",
        "title": "Drones demonstration",
        "poster": "/images/projects/drone/3.webp"
      }
    ],
    "technologies": [
      "Hexacopter",
      "Quadcopter",
      "Thermal imaging",
      "Raspberry Pi"
    ],
    "year": null,
    "role": null,
    "github": null,
    "liveDemo": null,
    "caseStudy": {
      "overview": "We developed the agricultural hexacopter for field surveillance, pest scouting and targeted spraying. Thermal cameras give us another view of crop conditions when inspecting a field.",
      "approach": "On the quadcopter, I focused on automatic flight missions and precision landing. An onboard camera and Raspberry Pi support real-time visual tracking.",
      "challenge": null,
      "outcome": null
    }
  },
  {
    "id": "land-rover",
    "slug": "land-rover",
    "title": "Agricultural Rover",
    "category": "Agricultural robotics",
    "publicationStatus": "published",
    "description": "I built a rover to check soil nutrients, moisture and plant condition as it moves through a farm.",
    "visualMode": "robotics",
    "featured": true,
    "featuredOrder": 2,
    "image": {
      "src": "/images/projects/land-rover/cover.webp",
      "alt": "Three views of the land rover build",
      "width": 1500,
      "height": 840
    },
    "gallery": [
      {
        "src": "/images/projects/land-rover/1.webp",
        "alt": "Land Rover build photograph 1",
        "width": 1461,
        "height": 1920
      },
      {
        "src": "/images/projects/land-rover/2.webp",
        "alt": "Land Rover build photograph 2",
        "width": 1080,
        "height": 1920
      },
      {
        "src": "/images/projects/land-rover/3.webp",
        "alt": "Land Rover build photograph 3",
        "width": 1080,
        "height": 1920
      }
    ],
    "videos": [
      {
        "src": "/images/projects/land-rover/demo.mp4",
        "title": "Land Rover demonstration",
        "poster": "/images/projects/land-rover/1.webp"
      }
    ],
    "technologies": [
      "Soil NPK sensing",
      "Soil moisture",
      "Camera"
    ],
    "year": null,
    "role": null,
    "github": null,
    "liveDemo": null,
    "caseStudy": {
      "overview": "The rover collects nitrogen, phosphorus and potassium (NPK) readings alongside soil moisture. Comparing readings across the field helps identify areas that may need fertilizer or irrigation.",
      "approach": "An onboard camera gives a close-up view of plants for early pest scouting. The images add context to the soil readings when assessing crop condition.",
      "challenge": null,
      "outcome": null
    }
  },
  {
  "id": "ganpati-steel",
  "slug": "ganpati-steel",
  "title": "Ganpati Steel",
  "category": "Industrial website",
  "description": "Explore steel sheets, coils and sections by product type, then estimate material weight before requesting a quote.",
  "technologies": [
    "Python",
    "JavaScript",
    "CSS"
  ],
  "publicationStatus": "published",
  "visualMode": "software",
  "featured": false,
  "featuredOrder": 3,
  "year": null,
  "role": null,
  "github": null,
  "liveDemo": "https://ganpati-steel.vercel.app",
  "image": {
    "src": "/images/projects/ganpati-steel/live.jpg",
    "alt": "Ganpati Steel — Homepage",
    "caption": "Homepage",
    "width": 1440,
    "height": 900
  },
  "gallery": [
    {
      "src": "/images/projects/ganpati-steel/view-2.webp",
      "alt": "Ganpati Steel — Product catalogue",
      "caption": "Product catalogue",
      "width": 1440,
      "height": 900
    },
    {
      "src": "/images/projects/ganpati-steel/view-3.webp",
      "alt": "Ganpati Steel — Steel weight calculator",
      "caption": "Steel weight calculator",
      "width": 1440,
      "height": 900
    },
    {
      "src": "/images/projects/ganpati-steel/view-4.webp",
      "alt": "Ganpati Steel — Company profile",
      "caption": "Company profile",
      "width": 1440,
      "height": 900
    }
  ],
  "caseStudy": {
    "overview": "The catalogue connects product specifications, a steel weight calculator and the quotation workflow.",
    "approach": null,
    "outcome": null,
    "challenge": null
  }
},
  {
  "id": "asterune",
  "slug": "asterune",
  "videos": [{ "src": "/images/projects/asterune/demo.webm", "title": "Lyric playback and scene controls", "poster": "/images/projects/asterune/view-1.webp" }],
  "title": "Asterune",
  "category": "Music software",
  "description": "A desktop lyric visualiser for timing words to music and shaping how they move on screen.",
  "technologies": [
    "JavaScript",
    "Python",
    "Canvas"
  ],
  "publicationStatus": "published",
  "visualMode": "software",
  "featured": false,
  "featuredOrder": 4,
  "year": null,
  "role": null,
  "github": null,
  "liveDemo": null,
  "image": {
    "src": "/images/projects/asterune/view-1.webp",
    "alt": "Asterune — Playback workspace",
    "caption": "Playback workspace",
    "width": 1440,
    "height": 900
  },
  "gallery": [
    {
      "src": "/images/projects/asterune/view-2.webp",
      "alt": "Asterune — Lyric timing tools",
      "caption": "Lyric timing tools",
      "width": 1440,
      "height": 900
    },
    {
      "src": "/images/projects/asterune/view-3.webp",
      "alt": "Asterune — Visual controls",
      "caption": "Visual controls",
      "width": 1440,
      "height": 900
    },
    {
      "src": "/images/projects/asterune/view-4.webp",
      "alt": "Asterune — Scene controls",
      "caption": "Scene controls",
      "width": 1440,
      "height": 900
    }
  ],
  "caseStudy": {
    "overview": "Asterune combines audio playback, editable lyric timing and visual scenes. Enhanced LRC files supply word timestamps, while tap timing supports manual corrections.",
    "approach": null,
    "outcome": null,
    "challenge": null
  }
},
  {
  "id": "aeris",
  "slug": "aeris",
  "title": "AERIS",
  "category": "Environmental intelligence",
  "description": "Explore synthetic hazard reports across incident review, analytics, and simulation dashboards.",
  "technologies": [
    "React",
    "TypeScript",
    "Python"
  ],
  "publicationStatus": "published",
  "visualMode": "software",
  "featured": true,
  "featuredOrder": 5,
  "year": null,
  "role": null,
  "github": null,
  "liveDemo": "https://aeris-environmental-demo.vercel.app",
  "image": {
    "src": "/images/projects/aeris/homepage.jpg",
    "alt": "AERIS environmental intelligence homepage",
    "caption": "Public homepage",
    "width": 1280,
    "height": 800
  },
  "gallery": [
    { "src": "/images/projects/aeris/interface.jpg", "alt": "AERIS operational dashboard with synthetic records", "width": 1280, "height": 800, "caption": "The deployed frontend preview" },
    {
      "src": "/images/projects/aeris/view-2.webp",
      "alt": "AERIS — Evidence workflow",
      "caption": "Evidence workflow",
      "width": 1440,
      "height": 900
    },
    {
      "src": "/images/projects/aeris/view-3.webp",
      "alt": "AERIS — Software and proposed hardware",
      "caption": "Software and proposed hardware",
      "width": 1440,
      "height": 900
    },
    {
      "src": "/images/projects/aeris/view-4.webp",
      "alt": "AERIS — Proposed aerial roles",
      "caption": "Proposed aerial roles",
      "width": 1440,
      "height": 900
    }
  ],
  "caseStudy": {
    "overview": "The software connects observations, rule-based incident verification and simulated response workflows. Physical sensing and aerial integration are planned stages.",
    "approach": null,
    "outcome": null,
    "challenge": null
  }
},
  {
  "id": "pepsi-3d",
  "slug": "pepsi-3d",
  "title": "Pepsi 3D",
  "category": "Interactive product design",
  "publicationStatus": "published",
  "visualMode": "software",
  "featured": true,
  "featuredOrder": 6,
  "description": "A scroll-driven cola can that rotates, opens, and changes color across five Pepsi varieties.",
  "technologies": [
    "React",
    "Three.js",
    "GSAP",
    "TypeScript"
  ],
  "year": null,
  "role": null,
  "github": null,
  "liveDemo": "https://pepsi-3d.vercel.app",
  "image": {
    "src": "/images/projects/pepsi-3d/homepage.jpg",
    "alt": "Pepsi 3D product experience in electric blue",
    "width": 1280,
    "height": 800
  },
  "gallery": [],
  "caseStudy": {
    "overview": "An independent product interaction study built around one can and five flavor identities.",
    "approach": "The flavor selector swaps the printed label and surrounding light. A vector fallback provides the same selection controls on devices without WebGL.",
    "challenge": null,
    "outcome": null
  }
},
  {
    "id": "robotic-arm",
    "slug": "robotic-arm",
    "title": "Robotic Arm",
    "category": "Robotics",
    "publicationStatus": "published",
    "description": "I built a robotic arm that uses ultrasonic sensors and a microphone as inputs for autonomous movement.",
    "visualMode": "robotics",
    "featured": false,
    "featuredOrder": 4,
    "image": {
      "src": "/images/projects/robotic-arm/cover.webp",
      "alt": "Three views of the robotic arm build",
      "width": 1500,
      "height": 840
    },
    "gallery": [
      {
        "src": "/images/projects/robotic-arm/1.webp",
        "alt": "Robotic Arm build photograph 1",
        "width": 1440,
        "height": 1920
      },
      {
        "src": "/images/projects/robotic-arm/2.webp",
        "alt": "Robotic Arm build photograph 2",
        "width": 1440,
        "height": 1920
      },
      {
        "src": "/images/projects/robotic-arm/3.webp",
        "alt": "Robotic Arm build photograph 3",
        "width": 1080,
        "height": 1920
      }
    ],
    "videos": [
      {
        "src": "/images/projects/robotic-arm/demo.mp4",
        "title": "Robotic Arm demonstration",
        "poster": "/images/projects/robotic-arm/1.webp"
      }
    ],
    "technologies": [
      "Ultrasonic sensing",
      "Microphone",
      "Robotics"
    ],
    "year": null,
    "role": null,
    "github": null,
    "liveDemo": null,
    "caseStudy": {
      "overview": "The ultrasonic sensors provide distance information about nearby objects. The microphone adds sound as a second input for the arm.",
      "approach": "The build brings sensing and movement together so the arm can respond to its surroundings.",
      "challenge": null,
      "outcome": null
    }
  },
  {
    "publicationStatus": "published",
    "featured": false,
    "year": null,
    "role": null,
    "github": null,
    "liveDemo": null,
    "gallery": [],
      "id": "zeroday",
  "slug": "zeroday",
  "title": "ZERODAY",
  "category": "AI & computer vision",
  "visualMode": "vision",
  "image": {
    "src": "/images/projects/zeroday-site.webp",
    "alt": "ZERODAY livestock breed identification website",
    "width": 1179,
    "height": 541
  },
  "description": "I built an AI model to classify 41+ Indian cattle and buffalo breeds from images, helping farmers identify livestock breeds more easily.",
  "technologies": [
    "PyTorch",
    "ResNet",
    "Albumentations",
    "Flask",
    "ONNX",
    "CUDA"
  ],
  "caseStudy": {
    "overview": "ZERODAY is an image-based classification project covering 41+ Indian cattle and buffalo breeds. I built it to make breed identification easier for farmers and people working with livestock.",
    "challenge": "Animal photographs vary in lighting, background and viewpoint. Closely related breeds can also have similar visual features, making image classification challenging.",
    "approach": "I used PyTorch and ResNet for breed classification, with Albumentations for image augmentation. The model connects to a web application so users can access the classification workflow through an interface. Flask, ONNX and CUDA are part of the project stack.",
    "outcome": null
  }
},
  {
  "id": "puc-management",
  "slug": "puc-management",
  "title": "PUC Management System",
  "category": "Business software",
  "description": "An offline workspace for recording PUC entries, reconciling fees and reviewing a centre’s ledger.",
  "technologies": [
    "Electron",
    "Next.js",
    "Prisma",
    "SQLite"
  ],
  "publicationStatus": "published",
  "visualMode": "software",
  "featured": false,
  "year": null,
  "role": null,
  "github": null,
  "liveDemo": null,
  "image": {
    "src": "/images/projects/puc-management/view-1.webp",
    "alt": "PUC Management System — Centre dashboard",
    "caption": "Centre dashboard",
    "width": 1440,
    "height": 900
  },
  "gallery": [
    {
      "src": "/images/projects/puc-management/view-2.webp",
      "alt": "PUC Management System — New entry form",
      "caption": "New entry form",
      "width": 1440,
      "height": 900
    },
    {
      "src": "/images/projects/puc-management/view-3.webp",
      "alt": "PUC Management System — Ledger",
      "caption": "Ledger",
      "width": 1440,
      "height": 900
    },
    {
      "src": "/images/projects/puc-management/view-4.webp",
      "alt": "PUC Management System — Reports",
      "caption": "Reports",
      "width": 1440,
      "height": 900
    }
  ],
  "caseStudy": {
    "overview": "A local database keeps entries, recharge records and reports together on one computer. The screenshots show a separate demonstration workspace.",
    "approach": null,
    "outcome": null,
    "challenge": null
  }
},
  {
    "publicationStatus": "published",
    "featured": false,
    "year": null,
    "role": null,
    "github": null,
    "liveDemo": null,
    "gallery": [],
      "id": "bug-busters",
  "slug": "bug-busters",
  "title": "Bug Busters",
  "category": "AI & language translation",
  "visualMode": "software",
  "image": {
    "src": "/images/projects/bug-busters.webp",
    "alt": "Bug Busters translation interface showing Nepali and English",
    "width": 1600,
    "height": 761
  },
  "description": "I built a translation model for low-resource languages using a 10 lakh-line dataset, with the aim of helping people and government services communicate across language barriers.",
  "technologies": [
    "Machine translation",
    "Low-resource languages",
    "Natural language processing",
    "Dataset preparation"
  ],
  "caseStudy": {
    "overview": "Bug Busters focuses on low-resource languages, where access to language technology can be limited. I built the translation model using a dataset of 10 lakh lines to help make information easier to access across languages.",
    "challenge": "Working with a dataset of 10 lakh lines required attention to the training data as well as the model and its integration into an application.",
    "approach": "The project connects the translation model to a web interface for entering text and selecting languages. Its intended uses include everyday communication and helping government services make information accessible to speakers of underserved languages. The supplied interface illustrates Nepali-to-English translation.",
    "outcome": null
  }
},
  {
    id: "software-workbench", slug: "software-workbench", publicationStatus: "draft",
    title: "Software Workbench", subtitle: "A sample study in explicit system boundaries.",
    category: "Software", visualMode: "software",
    description: "Sample concept: tracing a request across an interface, service and data boundary. An illustrative software study, not a shipped application or a claim of work by Ansh.",
    technologies: [], year: null, role: null, image: null,
    poster: poster("software-workbench", "Three abstract software modules connected as an interface, service and data flow on a dark drafting plane."),
    gallery: [],     github: null, liveDemo: null, featured: false, featuredOrder: 3,
    relatedProjects: ["zeroday", "emergency-department-command-centre"],
    caseStudy: {
      overview: "A fictional software concept for exploring readable system boundaries. The diagram is an original editorial illustration, not a representation of an existing repository or running service.",
      challenge: "A system can appear simple from the outside while hiding unclear responsibilities. This study asks how the interface, business logic and persistence layers could communicate through explicit contracts.",
      approach: "The concept draws a request as a path through separate modules, with the return path made visible. This provides a starting point for discussing validation, error handling and the ownership of state.",
      outcome: null,
      decisions: "A future implementation would need to choose contracts, persistence, authentication and testing strategies based on real requirements. No framework or infrastructure choice is asserted by this sample.",
      limitations: "No implementation, benchmark, customer, repository or deployment is claimed. This sample should be replaced by a documented project when source material is available.",
    },
  },
  {
    id: "robotics-field-notes", slug: "robotics-field-notes", publicationStatus: "draft",
    title: "Robotics Field Notes", subtitle: "A sample study from sensing to movement.",
    category: "Robotics", visualMode: "robotics",
    description: "Sample concept: a rover platform viewed as a sensing, control and actuation system. Original schematic artwork—not a tested robot or a claim of work by Ansh.",
    technologies: [], year: null, role: null, image: null,
    poster: poster("robotics-field-notes", "An original top-view rover schematic with four wheels, a central electronics bay and a sensor field."),
    gallery: [], github: null, liveDemo: null, featured: false, featuredOrder: 2,
    relatedProjects: ["robotic-arm", "software-workbench"],
    caseStudy: {
      overview: "A fictional rover study that makes the relationship between sensing and movement visible. It is a conceptual example only and does not document a physical build by Ansh.",
      challenge: "Even a simple mobile platform raises questions about sensing limits, power, terrain and safe stopping. A diagram can expose these questions, but cannot prove that a robot answers them.",
      approach: "The visual places sensing, a central control bay and the wheels in a single top-view schematic. The emphasis is on understandable subsystem relationships rather than photorealistic hardware or invented specifications.",
      outcome: null,
      constraints: "A real build would require component selection, electrical protection, a tested stop mechanism and staged testing in a controlled environment.",
      limitations: "There is no verified bill of materials, autonomy stack, prototype or test record behind this sample. The sensor field is illustrative, not measured coverage.",
    },
  },
  {
    id: "edge-vision-kit", slug: "edge-vision-kit", publicationStatus: "draft",
    title: "Edge Vision Kit", subtitle: "A sample study in practical inference.",
    category: "AI & computer vision", visualMode: "vision",
    description: "Sample concept: a compact vision pipeline designed around constrained hardware, clear feedback and explainable inference boundaries.",
    technologies: ["Python", "PyTorch", "ONNX", "OpenCV"], year: "2026", role: "Prototype team", image: null,
    poster: poster("vision-pipeline", "A sample computer-vision pipeline moving from camera input through preprocessing to inference."),
    gallery: [], github: null, liveDemo: null, featured: false, relatedProjects: ["zeroday", "software-workbench"],
    caseStudy: {
      overview: "A placeholder case study for an edge-deployed vision system.",
      challenge: "Useful inference must balance accuracy, latency, power and understandable feedback.",
      approach: "The study separates capture, preprocessing, inference and review so each boundary can be tested independently.",
      outcome: null, architecture: "Camera input flows through preprocessing into an optimized model and a small review interface.",
      limitations: "This is a sample concept without hardware, benchmarks, dataset or deployment evidence.",
    },
  },
  {
    id: "operations-dashboard", slug: "operations-dashboard", publicationStatus: "draft",
    title: "Operations Dashboard", subtitle: "A sample study in calm, useful visibility.",
    category: "Software", visualMode: "dashboard",
    description: "Sample concept: a team dashboard that turns system signals into decisions without hiding uncertainty or ownership.",
    technologies: ["TypeScript", "Next.js", "API design", "Observability"], year: "2026", role: "Product team", image: null,
    poster: poster("command-centre", "A sample operational dashboard showing abstract queues, status and handoff lanes."),
    gallery: [], github: null, liveDemo: null, featured: false, relatedProjects: ["software-workbench", "emergency-department-command-centre"],
    caseStudy: {
      overview: "A placeholder operations interface focused on prioritisation and shared context.",
      challenge: "Teams need enough signal to act, but not so much noise that important work disappears.",
      approach: "The concept groups work by urgency, owner and next action, with a deliberate path to the underlying evidence.",
      outcome: null, architecture: "Events are normalised into a service layer before being presented as team-owned work lanes.",
      limitations: "This is a sample interface study with no production data source or operational metrics.",
    },
  },
  {
    id: "connected-field-node", slug: "connected-field-node", publicationStatus: "draft",
    title: "Connected Field Node", subtitle: "A sample study in resilient IoT.",
    category: "IoT & systems", visualMode: "robotics",
    description: "Sample concept: a small sensing node that records local conditions, communicates selectively and remains useful when connectivity is unreliable.",
    technologies: ["IoT", "Sensors", "MQTT", "Embedded systems"], year: "2026", role: "Systems team", image: null,
    poster: poster("robotics-field-notes", "A sample field-node schematic connecting sensors, local processing and an uplink."),
    gallery: [], github: null, liveDemo: null, featured: false, relatedProjects: ["robotics-field-notes", "robotic-arm"],
    caseStudy: {
      overview: "A placeholder IoT study about designing for the edge rather than assuming a perfect network.",
      challenge: "Field systems must handle missing connectivity, limited power and incomplete observations.",
      approach: "The concept keeps local collection and validation close to the sensor while treating the uplink as opportunistic.",
      outcome: null, architecture: "Sensors feed a local controller, durable buffer and selectively transmitted event stream.",
      limitations: "No hardware bill, radio measurements, firmware or field test is claimed.",
    },
  },
  {
  "id": "coca-cola-3d",
  "slug": "coca-cola-3d",
  "videos": [{ "src": "/images/projects/coca-cola-3d/demo.webm", "title": "Scrolling through the 3D product story", "poster": "/images/projects/coca-cola-3d/view-1.webp" }],
  "title": "Coca-Cola 3D",
  "category": "Interactive web concept",
  "description": "A scroll-driven product study exploring how a 3D can, typography and colour can move together.",
  "technologies": [
    "React",
    "Three.js",
    "GSAP",
    "TypeScript"
  ],
  "publicationStatus": "published",
  "visualMode": "software",
  "featured": false,
  "year": null,
  "role": null,
  "github": null,
  "liveDemo": null,
  "image": {
    "src": "/images/projects/coca-cola-3d/view-1.webp",
    "alt": "Coca-Cola 3D — Opening scene",
    "caption": "Opening scene",
    "width": 1440,
    "height": 900
  },
  "gallery": [
    {
      "src": "/images/projects/coca-cola-3d/view-2.webp",
      "alt": "Coca-Cola 3D — Product story",
      "caption": "Product story",
      "width": 1440,
      "height": 900
    },
    {
      "src": "/images/projects/coca-cola-3d/view-3.webp",
      "alt": "Coca-Cola 3D — Midway through the scroll",
      "caption": "Midway through the scroll",
      "width": 1440,
      "height": 900
    },
    {
      "src": "/images/projects/coca-cola-3d/view-4.webp",
      "alt": "Coca-Cola 3D — Closing product sequence",
      "caption": "Closing product sequence",
      "width": 1440,
      "height": 900
    }
  ],
  "caseStudy": {
    "overview": "An independent visual concept combining a product scene with scroll-linked transitions and editorial sections.",
    "approach": null,
    "outcome": null,
    "challenge": null
  }
},

{
  "id": "thebababean",
  "slug": "thebababean",
  "title": "The Baba Bean",
  "category": "Caf\u00e9 website",
  "publicationStatus": "published",
  "visualMode": "software",
  "featured": true,
  "featuredOrder": 7,
  "description": "A visual introduction to the food and coffee at The Baba Bean in Sector 104, Noida.",
  "technologies": [
    "HTML",
    "CSS",
    "JavaScript"
  ],
  "year": null,
  "role": null,
  "github": null,
  "liveDemo": "https://thebababean.vercel.app",
  "image": {
    "src": "/images/projects/thebababean/live.jpg",
    "alt": "Homepage of The Baba Bean caf\u00e9 website",
    "width": 1440,
    "height": 900
  },
  "gallery": [],
  "caseStudy": {
    "overview": "A caf\u00e9 website pairing food photography with typography and motion.",
    "approach": null,
    "challenge": null,
    "outcome": null
  }
},
];

export const visibleProjects = projects.filter((project) => project.publicationStatus !== "draft");
export const getVisibleProject = (slug: string) => visibleProjects.find((project) => project.slug === slug);
