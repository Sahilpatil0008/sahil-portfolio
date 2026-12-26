// All the words and links on the site live here. Edit this file to update it.

export type Face = "tree" | "ball" | "price";

export const person = {
  name: "Sahil Patil",
  email: "sahilpatil8205@gmail.com",
  phone: "+91 93090 62874",
  phoneHref: "tel:+919309062874",
  city: "Pune, India",
  github: "https://github.com/Sahilpatil0008",
  linkedin: "https://www.linkedin.com/in/sahil-patil-230b82347",
  resume: "/Sahil-Patil-Resume.pdf",
  photo: "/sahil.webp",
};

export type ProjectId = "codeguardian" | "fifa" | "pricing";

export const projects: Record<
  ProjectId,
  {
    name: string;
    short: string;
    face: Face;
    what: string;
    points: string[];
    stack: string[];
    links: { label: string; href: string }[];
  }
> = {
  codeguardian: {
    name: "CodeGuardian AI",
    short: "Finds bugs before you ship them",
    face: "tree",
    what: "My final-year project. It parses source code, flags security and correctness problems, and predicts which files are most likely to break.",
    points: [
      "44 rule checks across Python, C and JavaScript, built on Tree-sitter",
      "An XGBoost model scores quality and points at risk hotspots",
      "Scans GitHub repositories and re-analyses every fix it suggests",
      "119 passing backend tests",
    ],
    stack: ["Python", "FastAPI", "React", "Tree-sitter", "XGBoost", "SQLite"],
    links: [],
  },
  fifa: {
    name: "FIFA World Cup 2026",
    short: "A tournament hub with an AI analyst",
    face: "ball",
    what: "A full tournament site: group tables, a bracket you can simulate, squads, venues, and an AI analyst you can ask about any match.",
    points: [
      "All 48 teams and 16 venues, with search across teams, players and matches",
      "Match predictions and player analysis from the Claude API, with a fallback when it is offline",
      "Scores refresh every 60 seconds and are never served from a stale cache",
      "Deployed on Netlify with continuous delivery",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Claude API", "football-data.org"],
    links: [
      { label: "Open the live site", href: "https://fifa-by-sahilpatil.netlify.app" },
      { label: "Source code", href: "https://github.com/Sahilpatil0008/FIFA-2026" },
    ],
  },
  pricing: {
    name: "AI Smart Pricing",
    short: "A shop that haggles back",
    face: "price",
    what: "A storefront where you can make an offer on any product. It works out an acceptable price range and tells you whether you have a deal.",
    points: [
      "Suggests a price and a negotiation range for each product",
      "Accepts, rejects or tells you that you are overpaying",
      "Runs in Docker on Hugging Face Spaces",
    ],
    stack: ["Python", "Streamlit", "Pandas", "Docker", "Hugging Face"],
    links: [
      { label: "Open the live app", href: "https://huggingface.co/spaces/sahilpatil8205/ai-smart-pricing" },
      { label: "Source code", href: "https://github.com/Sahilpatil0008/ai-price-analysis-for-e-commers" },
    ],
  },
};

export const projectOrder: ProjectId[] = ["codeguardian", "fifa", "pricing"];

const C: ProjectId = "codeguardian";
const F: ProjectId = "fifa";
const P: ProjectId = "pricing";

// The list after each skill says which projects on this page use it.
export const skills: { group: string; items: [string, ProjectId[]][] }[] = [
  { group: "Languages", items: [["Python", [C, P]], ["TypeScript", [F]], ["C++", []], ["SQL", [C]]] },
  {
    group: "AI and ML",
    items: [
      ["Machine Learning", [C]], ["Deep Learning", []], ["NLP", []], ["LLMs", [F]], ["XGBoost", [C]],
      ["Scikit-learn", []], ["TensorFlow", []], ["Prompt Engineering", [F]], ["Feature Engineering", [C]],
      ["Statistics", []], ["Linear Algebra", []],
    ],
  },
  {
    group: "Backend and web",
    items: [
      ["FastAPI", [C]], ["Flask", []], ["REST APIs", [C, F]], ["Next.js", [F]], ["React", [C, F]],
      ["Tailwind CSS", [F]], ["Streamlit", [P]],
    ],
  },
  {
    group: "Data",
    items: [
      ["NumPy", []], ["Pandas", [P]], ["Matplotlib", []], ["Seaborn", []], ["PostgreSQL", []],
      ["MySQL", []], ["MongoDB", []], ["SQLite", [C]], ["Redis", []],
    ],
  },
  {
    group: "Tools and cloud",
    items: [
      ["Git", [C, F, P]], ["GitHub", [C, F, P]], ["Docker", [P]], ["Hugging Face", [P]], ["AWS (EC2, S3)", []],
      ["Netlify", [F]], ["OpenAI API", []], ["Gemini API", []], ["Google Colab", []],
    ],
  },
];

export const internships = [
  { name: "Google AI-ML", text: "Data preprocessing, model development and evaluation in Python." },
  { name: "AWS AI-ML", text: "Machine learning workflows and cloud-based AI on AWS." },
  { name: "AWS Generative AI", text: "Generative AI, LLM concepts and building AI applications on AWS." },
];
