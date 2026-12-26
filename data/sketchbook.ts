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
  resume: "/Nehal_Gadhavi_Resume.pdf",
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
  "Four projects from my studies in applied AI, product management and statistics.";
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
    context: ["SAIT", "May to Aug 2026", "Team project with a capstone client"],
    featured: "Featured AI project",
    summary:
      "Support tickets often arrive with half the story missing. Our team built an AI system that helps people write better ones, then labels them and gets them ready for analysis.",
    contribution:
      "I mostly worked on the AI ticket assistant. It talks you through writing a ticket and asks the right follow-up questions, using retrieval-augmented generation (RAG) to look things up in product knowledge and past tickets.",
    details: [
      {
        label: "Objective",
        body: "Help people write clear, complete support tickets, so product and engineering teams get what they need the first time.",
      },
      {
        label: "What I worked on",
        items: [
          "Conversations that notice when something important is missing and ask about it.",
          "Checks that stop the assistant from asking unnecessary or unsafe questions.",
          "Looking up product knowledge and past tickets, so there is useful context while someone is writing.",
          "Turning the chat into a proper ticket: the problem, what happens now, what should happen, who it affects and how much. The person confirms it before it goes anywhere.",
          "Parts of the Next.js front end, the FastAPI back end and the form for submitting a ticket by hand.",
          "Automated tests for safety, for pulling out the right details and for how the assistant behaves.",
        ],
      },
      {
        label: "The wider system",
        body: "The rest of the system labelled tickets automatically, found common themes and fed into writing product requirements.",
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
    context: ["SAIT", "Apr to Aug 2025", "Team project"],
    summary:
      "We looked at what’s missing in Canadian amateur esports and turned it into a product and go-to-market strategy. It’s a proposal, not a launched business.",
    contribution:
      "The original idea was mine, and I focused on the research behind it. I gathered existing data and used it with our own findings to test whether the idea held up. From there we shaped it as a team, with a more experienced teammate leading the project.",
    links: [
      {
        href: "https://coachgg-eight.vercel.app/",
        label: "View team-built website",
      },
    ],
    details: [
      {
        label: "Objective",
        body: "Understand how amateur esports works in Canada, then turn that into a product that could grow and a plan to launch it.",
      },
      {
        label: "Team research",
        items: [
          "We read industry reports, ran surveys and interviewed people to learn what frustrates players and where the market is heading.",
          "Three problems kept coming up: too many separate tools, burnout, and players dropping out.",
          "We sized the market (TAM, SAM, SOM) and mapped where esports software could fit.",
        ],
      },
      {
        label: "Frameworks",
        body: "We used 5 Whys, Jobs To Be Done and opportunity scoring to pin down the problems and decide what to solve first.",
      },
      {
        label: "Team deliverables",
        items: [
          "A product vision and a roadmap in three stages (MVP, MMP, MLP), tied to what users need and how the product would make money.",
          "A clickable prototype that we tested with people, then learned from both their comments and the numbers.",
          "A look at whether AI coaching could help more players while keeping people at the centre.",
          "A business model, pricing and a launch plan with success measures. These are targets, not results.",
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
    context: ["Integrated Artificial Intelligence", "SAIT", "Feb to Apr 2026"],
    summary:
      "A cybersecurity project that uses machine learning to spot attacks on networks of smart devices (IoT). It’s built on RT-IoT2022, a public dataset from UCI.",
    contribution:
      "There were three of us, and I worked a bit everywhere: the machine learning pipeline, the front end, the back-end API and testing.",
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
        body: "Sort network traffic into four groups so attacks can be caught: normal traffic, NMAP scans, ARP poisoning and SYN-flood attacks.",
      },
      {
        label: "Data",
        items: [
          "The original dataset has 123,117 rows and 85 columns.",
          "We removed duplicates, cut the SYN-flood class down to 10,000 rows, grouped similar traffic and dropped two very small classes. That left 37,264 records.",
          "We narrowed the inputs to 17 features using a variance threshold, correlation filtering and mutual information.",
        ],
      },
      {
        label: "What was built",
        items: [
          "Five models, all trained as scikit-learn pipelines: Random Forest, Decision Tree, KNN, SVM and Logistic Regression.",
          "A web app with a back-end API that classifies traffic in real time.",
        ],
      },
      {
        label: "Evaluation",
        items: [
          "We trained on 29,811 records and kept 7,453 aside for testing (a stratified 80/20 split).",
          "Random Forest did best on the test data, with 99.37% accuracy and 0.9999 ROC-AUC (one-vs-rest, macro-averaged). It caught every SYN-flood attack in the test set.",
          "Tuning it with GridSearchCV (5-fold cross-validation) only moved it to 99.40%, so the default settings were already close to the best we could get.",
        ],
      },
      {
        label: "Why SHAP",
        body: "If a model only says “threat”, you have to take its word for it. We added SHAP so you can see what led to each result, which a security analyst would want to know before relying on it.",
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
    context: ["H. L. College of Commerce", "Jan to Apr 2024"],
    summary:
      "Do vehicles idling at traffic lights make a real difference to carbon emissions? We surveyed more than 850 people at busy intersections to find out.",
    details: [
      {
        label: "Method",
        items: [
          "A survey about wait times, whether drivers switch off their engines, vehicle type, fuel type and distance travelled.",
          "T-tests, chi-square, ANOVA and regression to see how it all connects.",
        ],
      },
      {
        label: "Findings",
        items: [
          "57% of drivers switch off their engines at the lights.",
          "Two-wheelers made up 83% of traffic, and 92% ran on petrol.",
          "The type of vehicle was the strongest predictor of emissions.",
          "Men and women travelled similar distances, with no significant difference.",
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
    body: "I start with how the work really happens today: who does what, in what order, and where it slows down.",
  },
  {
    title: "Identify the actual problem",
    sketch: "Find the friction",
    body: "The first problem people mention is often just a symptom, so I keep asking why until I can write the real one down.",
  },
  {
    title: "Explore options",
    sketch: "Explore a solution",
    body: "I sketch a few ways to solve it, including the simple ones that don’t need any new technology.",
  },
  {
    title: "Decide where AI helps",
    sketch: "Decide whether AI helps",
    body: "AI has to earn its place by removing a real step or helping with a real decision. My background in statistics and applied AI helps me tell early on what’s doable.",
  },
  {
    title: "Evaluate the solution",
    sketch: "Evaluate",
    body: "Before we build, I agree with everyone on what “better” means. Afterwards, I check whether we got there.",
  },
];
export const experience = {
  role: "Forward Deployed Product Manager",
  meta: ["Thrive Creative Inc.", "Sep 2026 to present", "Calgary, Alberta"],
  // NDA: role summary only. Do not add clients, projects or metrics here.
  body: [
    "Thrive Creative is a digital consultancy. “Forward deployed” means I work right alongside clients. I turn their business problems into clear product requirements, user stories and acceptance criteria, then work with engineers until it’s delivered.",
    "My background in statistics and applied AI helps me scope technical work and spot early on what’s doable.",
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
    meta: "Columbia+ · Two parts, Jul 2025 and Jul 2026",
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
    meta: "Jul 2025 to Aug 2026",
  },
  {
    title: "Event Volunteer, YYC Data Society",
    meta: "Sep 2026",
  },
  {
    title: "Art Club Head, H. L. College of Commerce",
    meta: "Jun 2023 to Apr 2024",
  },
  {
    title: "Art Club Member, H. L. College of Commerce",
    meta: "Aug 2021 to May 2023",
  },
];
export const languages = ["English", "Gujarati", "Hindi"];
export const drawings: { src: string; alt: string }[] = [];
