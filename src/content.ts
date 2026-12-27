// All the words and links on the site live here. Edit this file to update it.

export type Face = "tree" | "ball" | "voice";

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

export type ProjectId = "codeguardian" | "fifa" | "moni";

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
    what: "My final-year project, built in a team of four. It parses source code, flags security and correctness problems, and predicts which files are most likely to break.",
    points: [
      "44 rule checks across Python, C and JavaScript, built on Tree-sitter",
      "An XGBoost model scores quality and points at risk hotspots",
      "Scans GitHub repositories and re-analyses every fix it suggests",
      "119 passing backend tests",
    ],
    stack: ["Python", "FastAPI", "React", "Tree-sitter", "XGBoost", "SQLite"],
    links: [
      { label: "Open the live app", href: "https://codeguardian-frontend-liard.vercel.app/" },
      { label: "Source code", href: "https://github.com/Sahilpatil0008/codeguardian-ai-intelligent-static-code-analysis" },
    ],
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
  moni: {
    name: "Moni AI",
    short: "One assistant for text, images, audio and PDFs",
    face: "voice",
    what: "A multimodal AI workspace. Type a question, show it a photo, play it a recording or hand it a PDF, and it answers in text or out loud.",
    points: [
      "Can run entirely on your own machine, with Ollama models and faster-whisper for speech-to-text",
      "Finds answers in documents using pgvector search",
      "Accounts, conversation history and voice narration, backed by 90 mocked tests",
      "The public demo is a Streamlit version that runs on Gemini",
    ],
    stack: ["Python", "FastAPI", "PostgreSQL", "pgvector", "React", "Tailwind CSS", "Ollama", "Whisper", "Streamlit", "Gemini API"],
    links: [{ label: "Open the live app", href: "https://multi-agentai.streamlit.app" }],
  },
};

export const projectOrder: ProjectId[] = ["codeguardian", "fifa", "moni"];

const C: ProjectId = "codeguardian";
const F: ProjectId = "fifa";
const M: ProjectId = "moni";

// The list after each skill says which projects on this page use it.
export const skills: { group: string; items: [string, ProjectId[]][] }[] = [
  { group: "Languages", items: [["Python", [C, M]], ["TypeScript", [F, M]], ["C++", []], ["SQL", [C, M]]] },
  {
    group: "AI and ML",
    items: [
      ["Machine Learning", [C]], ["Deep Learning", []], ["NLP", [M]], ["LLMs", [F, M]], ["XGBoost", [C]],
      ["Scikit-learn", [C]], ["TensorFlow", []], ["Ollama", [M]], ["Whisper", [M]], ["Prompt Engineering", [F, M]],
      ["Feature Engineering", [C]], ["Statistics", []], ["Linear Algebra", []],
    ],
  },
  {
    group: "Backend and web",
    items: [
      ["FastAPI", [C, M]], ["Flask", []], ["REST APIs", [C, F, M]], ["Next.js", [F]], ["React", [C, F, M]],
      ["Tailwind CSS", [F, M]], ["Streamlit", [M]],
    ],
  },
  {
    group: "Data",
    items: [
      ["NumPy", [C]], ["Pandas", [C]], ["Matplotlib", []], ["Seaborn", []], ["PostgreSQL", [M]],
      ["MySQL", []], ["MongoDB", []], ["SQLite", [C]], ["Redis", []], ["pgvector", [M]],
    ],
  },
  {
    group: "Tools and cloud",
    items: [
      ["Git", [C, F, M]], ["GitHub", [C, F, M]], ["Docker", [C]], ["Hugging Face", []], ["AWS (EC2, S3)", []],
      ["Netlify", [F]], ["OpenAI API", []], ["Gemini API", [M]], ["Google Colab", []],
    ],
  },
];

export const internships = [
  { name: "Google AI-ML", text: "Data preprocessing, model development and evaluation in Python." },
  { name: "AWS AI-ML", text: "Machine learning workflows and cloud-based AI on AWS." },
  { name: "AWS Generative AI", text: "Generative AI, LLM concepts and building AI applications on AWS." },
];
