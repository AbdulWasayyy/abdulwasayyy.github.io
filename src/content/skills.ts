/**
 * SKILLS — grouped by category. No proficiency ratings, on purpose.
 *
 * `usedIn` links a skill to project slugs from projects.ts. Only add a link
 * when the project genuinely uses that skill.
 */

export interface Skill {
  name: string
  /** Optional clarification shown after the name, e.g. which APIs. */
  note?: string
  /** Project slugs (see projects.ts) where this skill is used. */
  usedIn?: string[]
}

export interface SkillCategory {
  id: string
  label: string
  /** One-line description of the category. */
  blurb: string
  skills: Skill[]
}

const MANGA = 'manga-reading-order-assistant'
const VOICE = 'local-ai-voice-assistant'
const AUTO = 'autoapply-linkedin'

export const skillCategories: SkillCategory[] = [
  {
    id: 'ai',
    label: 'AI & Generative AI',
    blurb: 'Building applications on top of language models.',
    skills: [
      { name: 'LLM APIs', note: 'Google Gemini, Ollama / LLaMA', usedIn: [VOICE] },
      { name: 'Prompt Engineering' },
      { name: 'Function & Tool Calling', usedIn: [MANGA] },
      { name: 'Embeddings', usedIn: [MANGA] },
      { name: 'Retrieval-Augmented Generation (RAG)', usedIn: [MANGA] },
      { name: 'LangChain', note: 'Agents, Memory, Multi-Step Tool Chaining', usedIn: [MANGA] },
      { name: 'ChromaDB', usedIn: [MANGA] },
      { name: 'Automated Evaluations', usedIn: [MANGA] },
    ],
  },
  {
    id: 'ml',
    label: 'Data Science & ML',
    blurb: 'Working with data, models and images in Python.',
    skills: [
      { name: 'NumPy' },
      { name: 'Pandas' },
      { name: 'Matplotlib' },
      { name: 'Seaborn' },
      { name: 'Scikit-learn' },
      { name: 'OpenCV' },
    ],
  },
  {
    id: 'languages',
    label: 'Languages',
    blurb: 'The languages I write code in.',
    skills: [
      { name: 'Python', usedIn: [MANGA, VOICE, AUTO] },
      { name: 'C++' },
      { name: 'SQL' },
    ],
  },
  {
    id: 'web',
    label: 'Web & Automation',
    blurb: 'Serving, scraping and automating the web.',
    skills: [
      { name: 'Flask' },
      { name: 'FastAPI' },
      { name: 'Selenium', usedIn: [AUTO] },
      { name: 'BeautifulSoup', usedIn: [MANGA] },
    ],
  },
  {
    id: 'cs',
    label: 'CS Fundamentals',
    blurb: 'The foundations underneath everything else.',
    skills: [
      { name: 'Data Structures & Algorithms' },
      { name: 'Object-Oriented Programming' },
      { name: 'Design & Analysis of Algorithms' },
    ],
  },
  {
    id: 'tools',
    label: 'Tools',
    blurb: 'Everyday development and deployment tooling.',
    skills: [
      { name: 'Git' },
      { name: 'GitHub' },
      { name: 'Jupyter Notebook' },
      { name: 'Python Virtual Environments' },
      { name: 'Streamlit Community Cloud', usedIn: [MANGA] },
    ],
  },
]
