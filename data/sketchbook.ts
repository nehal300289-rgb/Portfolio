/**
 * Content for the sketchbook site.
 *
 * Source of truth: PROFILE.md (Nov 2026, updated with Nehal's 17 Nov 2026
 * corrections to Tagmatic and CoachGG) plus her written corrections, and
 * her public LinkedIn profile as read on 25 Dec 2026 (Tagmatic, skills,
 * volunteering dates, languages, GPA).
 * Nothing here should go beyond those sources. In particular:
 *  - the Thrive Creative role is under NDA: role summary only, no client
 *    work, metrics or case study;
 *  - every project is academic or capstone work and is labelled that way;
 *  - Tagmatic: the capstone client is under NDA. Never name it or show its
 *    data, documents or screenshots;
 *  - no "open to work" / student wording, no phone number.
 * If a fact is not in the source it is left out rather than guessed.
 */

export const links = {
  email: "nehal982003@gmail.com",
  linkedin: "https://www.linkedin.com/in/nehal-gadhavi/",
  github: "https://github.com/nehal300289-rgb",
};
export const navItems = [
  {
    href: "#experience",
    label: "Experience",
  },
  {
    href: "#projects",
    label: "Projects",
  },
  {
    href: "#process",
    label: "Process",
  },
  {
    href: "#about",
    label: "About",
  },
  {
    href: "#contact",
    label: "Contact",
  },
];
export const projectsIntro =
  "Selected projects from my studies in applied AI, product management, and statistics.";
export type ProjectDetail = { label: string; body?: string; items?: string[] };

export type Project = {
  id: string;
  name: string;
  kind: string;
  context: string[];
  featured?: string;
  summary: string;
  contribution?: string;
  facts?: { value: string; label: string }[];
  links?: { href: string; label: string }[];
  details?: ProjectDetail[];
  tools?: string[];
  toolsLabel?: string;
  surface: "glass" | "paper";
};

export const projects: Project[] = [
  {
    // NDA with the capstone client: never name the client or show its data,
    // documents, screenshots or examples. Keep this high-level.
    id: "tagmatic",
    name: "Tagmatic",
    kind: "Integrated Artificial Intelligence capstone",
    context: ["SAIT", "May – Aug 2026", "Team project with a capstone client"],
    featured: "Featured AI project",
    summary:
      "An AI-powered system that improves how support tickets are created, structured, labelled and prepared for analysis.",
    contribution:
      "My main focus was the AI ticket assistant. It guides people through writing a better support ticket, using retrieval-augmented generation (RAG) over product knowledge and past tickets to ask the right follow-up questions.",
    details: [
      {
        label: "Objective",
        body: "Help people write clearer, more complete support tickets, so that product and engineering teams receive a structured handoff.",
      },
      {
        label: "What I worked on",
        items: [
          "Conversation flows that spot missing high-impact information and ask targeted follow-up questions.",
          "Completeness and safety logic that prevents unnecessary or unsafe questions.",
          "Product-knowledge RAG and retrieval of past tickets, to give context while a ticket is being written.",
          "Turning conversations into standard ticket fields, such as the problem, current and expected behaviour, affected users and impact, with a confirmation step before handoff.",
          "The Next.js front end, the FastAPI back end and the manual ticket submission workflow.",
          "Automated tests for conversation safety, information extraction and the assistant’s behaviour.",
        ],
      },
      {
        label: "The wider system",
        body: "The team’s system also supported automated ticket labelling, theme discovery and product-requirement workflows further down the line.",
      },
    ],
    tools: [
      "Python",
      "FastAPI",
      "Next.js",
      "TypeScript",
      "RAG",
      "LLMs",
      "Azure",
      "GitHub",
    ],
    toolsLabel: "Stack",
    surface: "glass",
  },
  {
    id: "coachgg",
    name: "CoachGG",
    kind: "Product Management capstone",
    context: ["SAIT", "Apr – Aug 2025", "Team project"],
    summary:
      "A market and product strategy capstone on the structural gaps in Canadian amateur esports, turned into a product and go-to-market strategy. It is a strategy proposal, not a launched business.",
    contribution:
      "I proposed the initial concept and focused on the project’s research and evidence. I gathered secondary data and drew insights from primary and secondary research to assess and support the idea. Our team then iterated on the concept together, with a more experienced teammate taking the project lead.",
    links: [
      {
        href: "https://coachgg-eight.vercel.app/",
        label: "View team-built website",
      },
    ],
    details: [
      {
        label: "Objective",
        body: "Analyse the Canadian amateur esports ecosystem and translate the insights into a scalable product and go-to-market strategy.",
      },
      {
        label: "Team research",
        items: [
          "The team combined secondary research, such as industry reports, with primary research, such as surveys and interviews, to understand user pain points, market dynamics and growth opportunities.",
          "Core issues identified: tool fragmentation, burnout and low retention among amateur players.",
          "Market sizing (TAM, SAM, SOM) and ecosystem analysis for esports SaaS opportunities.",
        ],
      },
      {
        label: "Frameworks",
        body: "5 Whys, Jobs To Be Done and opportunity scoring were used to define the problem statements and prioritise solutions.",
      },
      {
        label: "Team deliverables",
        items: [
          "A product vision and roadmap (MVP → MMP → MLP) aligned to user needs and a monetisation strategy.",
          "A clickable prototype, designed and tested, with the qualitative and quantitative feedback analysed.",
          "An evaluation of AI-enabled coaching as a scalable, human-centred solution.",
          "A business model, pricing strategy and go-to-market plan with proposed success metrics — targets, not achieved results.",
        ],
      },
    ],
    // From PROFILE.md: what the team used on this project.
    tools: [
      "User research",
      "Market sizing",
      "Jobs To Be Done",
      "Opportunity scoring",
      "Prototyping",
      "Go-to-market",
      "Jira",
    ],
    toolsLabel: "Team methods and tools",
    surface: "glass",
  },
  {
    id: "netsievex",
    name: "NetSieveX.io",
    kind: "Predictive Analysis course project",
    context: ["Integrated Artificial Intelligence", "SAIT", "Feb – Apr 2026"],
    summary:
      "A cybersecurity platform that uses machine learning to detect network intrusions in IoT environments, built on the public RT-IoT2022 dataset (UCI).",
    contribution:
      "On a cross-functional team of three, I contributed across the ML pipeline, the front end, the back-end API and testing.",
    facts: [
      {
        value: "99.37%",
        label: "test accuracy, Random Forest",
      },
      {
        value: "0.9999",
        label: "ROC-AUC (macro), Random Forest",
      },
      {
        value: "5",
        label: "classification models compared",
      },
    ],
    // The repository holds the ML models only, not the website, API or deployment.
    links: [
      {
        href: "https://github.com/nehal300289-rgb/NetSieveX-ML-Models",
        label: "View ML model repository",
      },
    ],
    details: [
      {
        label: "Objective",
        body: "Classify IoT network traffic into four groups — normal traffic, NMAP reconnaissance scans, ARP poisoning and SYN-flood denial of service — so that intrusions can be detected.",
      },
      {
        label: "Data",
        items: [
          "The original RT-IoT2022 dataset has 123,117 rows and 85 columns.",
          "After removing duplicates, downsampling the SYN-flood class to 10,000 rows, grouping related traffic types and dropping two minority classes, 37,264 records remained.",
          "Feature selection (variance threshold, correlation filtering and mutual information) narrowed the inputs to 17 features.",
        ],
      },
      {
        label: "What was built",
        items: [
          "Five classifiers — Random Forest, Decision Tree, KNN, SVM and Logistic Regression — trained as scikit-learn pipelines.",
          "A web application with a back-end API and a real-time traffic classification interface.",
        ],
      },
      {
        label: "Evaluation",
        items: [
          "A stratified 80/20 split: 29,811 records for training and 7,453 held out for testing.",
          "On the held-out test set, Random Forest reached 99.37% accuracy and 0.9999 ROC-AUC (one-vs-rest, macro-averaged), and every SYN-flood flow in the test set was detected.",
          "Tuning with GridSearchCV (5-fold cross-validation) moved Random Forest only slightly, to 99.40%, so the default settings were already close to optimal.",
        ],
      },
      {
        label: "Why SHAP",
        body: "A classifier that only says “threat” asks to be taken on trust. SHAP explainability was integrated to surface the feature-level reasoning behind each classification — the kind of visibility a security analyst would need before relying on it.",
      },
    ],
    tools: [
      "Python",
      "scikit-learn",
      "Pandas",
      "NumPy",
      "SHAP",
      "Jupyter",
      "GridSearchCV",
      "Flask",
      "React",
      "TypeScript",
      "Azure",
    ],
    toolsLabel: "Stack",
    surface: "paper",
  },
  {
    id: "carbon",
    name: "Carbon emissions at traffic signals",
    kind: "B.Com Statistics graduation project",
    context: ["H. L. College of Commerce", "Jan – Apr 2024"],
    summary:
      "A statistical study of the relationship between vehicle idling at traffic signals and carbon emissions, based on 850+ surveyed respondents at high-traffic intersections.",
    details: [
      {
        label: "Method",
        items: [
          "A survey instrument covering signal wait times, engine on/off behaviour, vehicle type, fuel type and travel distance.",
          "T-tests, chi-square, ANOVA and regression to test the relationships between variables.",
        ],
      },
      {
        label: "Findings",
        items: [
          "57% of drivers switch off their engines at signals.",
          "Two-wheelers made up 83% of traffic, and 92% were petrol-fuelled.",
          "Vehicle type was the strongest predictor of emission patterns.",
          "No significant difference in travel distance by gender.",
        ],
      },
    ],
    tools: ["R", "Tableau"],
    toolsLabel: "Tools",
    surface: "paper",
  },
];
export const processSteps = [
  {
    title: "Understand the workflow",
    sketch: "Understand the workflow",
    body: "I start with how the work actually gets done today: who does what, in what order, and where it slows down.",
  },
  {
    title: "Identify the actual problem",
    sketch: "Find the friction",
    body: "The first problem described is often a symptom, so I keep asking why until the real one is clear enough to write down.",
  },
  {
    title: "Explore options",
    sketch: "Explore a solution",
    body: "I sketch more than one way to solve it, including the plain ones that need no new technology at all.",
  },
  {
    title: "Decide where AI helps",
    sketch: "Decide whether AI helps",
    body: "AI earns its place when it removes a real step or supports a real decision. My statistics and applied-AI background helps me judge feasibility early.",
  },
  {
    title: "Evaluate the solution",
    sketch: "Evaluate",
    body: "I agree what “better” means before building, then check the result against it.",
  },
];
export const experience = {
  role: "Forward Deployed Product Manager",
  meta: ["Thrive Creative Inc.", "Sep 2026 – Present", "Calgary, Alberta"],
  // NDA: role summary only. Do not add clients, projects or metrics here.
  body: [
    "Thrive Creative is a digital consultancy. In a forward-deployed model, I work directly alongside clients to translate business problems into clear product requirements, user stories and acceptance criteria, then partner with engineering through delivery.",
    "My background in statistics and applied AI informs how I scope technical work and assess feasibility early.",
  ],
};
export const education = [
  {
    title: "Postgraduate Certificate, Integrated Artificial Intelligence",
    place: "Southern Alberta Institute of Technology (SAIT)",
    meta: "Completed Aug 2026",
    body: "Machine learning, applied AI systems, data science and responsible AI. 4.0 GPA.",
  },
  {
    title: "Postgraduate Certificate, Product Management",
    place: "Southern Alberta Institute of Technology (SAIT)",
    meta: "Completed Aug 2025",
    body: "Market research, product strategy, go-to-market, user research and agile delivery.",
  },
  {
    title: "Bachelor of Commerce, Statistics",
    place: "H. L. College of Commerce",
    meta: "Completed Apr 2024",
    body: "First Class Distinction.",
  },
];
export const certifications = [
  {
    title: "Prompt Engineering & Programming with OpenAI",
    meta: "Columbia+ · Jul 2025",
  },
  {
    title: "Product Management",
    meta: "SAIT · Aug 2025",
  },
  {
    title: "Product Marketing Go-to-Market Strategy International",
    meta: "SAIT · Jul 2025",
  },
  {
    title: "Product Marketing Fundamental International",
    meta: "SAIT · Jul 2025",
  },
  {
    title: "Programming Foundations: Fundamentals",
    meta: "LinkedIn · Jan 2026",
  },
  {
    title: "Introduction to Career Skills in Data Analytics",
    meta: "LinkedIn · Mar 2025",
  },
  {
    title: "Statistical Analysis Through Software",
    meta: "R. J. Tibrewal Commerce College · Jan 2024",
  },
];
export const skills = [
  {
    title: "Product",
    items: [
      "Product Management",
      "Product Strategy",
      "Go-to-Market Strategy",
      "User Research",
      "Market Research",
      "Agile Methodologies",
      "Requirements Gathering",
      "Strategic Analysis",
      "Product Discovery",
      "Backlog Management",
      "User Stories",
      "Acceptance Testing",
      "Stakeholder Management",
      "Client Relations",
      "Project Management",
    ],
  },
  {
    title: "AI and data",
    items: [
      "Machine Learning",
      "Retrieval-Augmented Generation (RAG)",
      "Large Language Models (LLMs)",
      "Prompt Engineering",
      "Responsible AI",
      "AI for Product Development",
      "Statistics",
      "Data Analytics",
    ],
  },
  {
    title: "Tools",
    items: [
      "Python",
      "scikit-learn",
      "SHAP",
      "Pandas",
      "NumPy",
      "R",
      "Tableau",
      "TypeScript",
      "React.js",
      "Next.js",
      "FastAPI",
      "Flask",
      "Azure",
      "GitHub",
      "Jira",
    ],
  },
];
export const volunteering = [
  {
    title: "Volunteer, SAITSA",
    meta: "Jul 2025 – Aug 2026",
  },
  {
    title: "Event Volunteer, YYC Data Society",
    meta: "Sep 2026",
  },
  {
    title: "Art Club Head, H. L. College of Commerce",
    meta: "Jun 2023 – Apr 2024",
  },
  {
    title: "Art Club Member, H. L. College of Commerce",
    meta: "Aug 2021 – May 2023",
  },
];
export const languages = ["English", "Gujarati", "Hindi"];
export const drawings: { src: string; alt: string }[] = [];
