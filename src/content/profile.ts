/**
 * PROFILE — the single source of truth for personal details.
 *
 * Edit this file to update your name, introduction, links, photo and resume.
 * Fields set to `null` render as clearly labelled placeholders on the site.
 * The phone number is intentionally NOT stored here, so it can never be
 * published by accident.
 */

export const profile = {
  name: 'Abdul Wasay',
  headline: 'Machine Learning & AI Developer',
  location: 'Karachi, Pakistan',

  email: 'abdulwasay003143@gmail.com',
  github: {
    url: 'https://github.com/AbdulWasayyy',
    handle: 'AbdulWasayyy',
  },
  linkedin: {
    url: 'https://linkedin.com/in/abdul-wasay-javed-982b79297',
    handle: 'abdul-wasay-javed',
  },

  /**
   * Profile photo. Put the image in /public (e.g. /public/abdul-wasay.jpg)
   * and set src to '/abdul-wasay.jpg'. A square or 4:5 portrait works best.
   */
  photo: {
    src: '/abdul-wasay.webp' as string | null,
    alt: 'Portrait of Abdul Wasay',
  },

  /**
   * Resume PDF. Put the file at /public/Abdul-Wasay-Resume.pdf and set
   * href to '/Abdul-Wasay-Resume.pdf'. While null, the button is shown
   * as an unavailable placeholder.
   */
  resume: {
    href: '/Abdul-Wasay-Resume.pdf' as string | null,
  },

  /** One or two sentences shown in the hero. */
  heroIntro:
    'I’m a Computer Science student who builds applied AI systems in Python: LLM-powered agents, retrieval-augmented generation pipelines, local AI assistants and automation tools.',

  /** Longer introduction for the About section. One string per paragraph. */
  about: [
    'I’m a Computer Science student at Mohammad Ali Jinnah University in Karachi, and most of what I know I’ve learned by building. My hands-on work is in applied AI and Machine Learning with Python: LLM-powered agents, Retrieval-Augmented Generation (RAG) pipelines, AI-powered applications, a local AI assistant and automation tools.',
    'Along the way I’ve worked across the modern Generative AI ecosystem — LLM APIs, embeddings, vector databases, LangChain agents and deploying applications so that other people can actually use them.',
    'What keeps me interested is understanding how these systems work underneath, then turning that understanding into something practical: an assistant that answers from retrieved information and says so when it doesn’t know, or a language model that runs entirely on my own machine.',
  ],

  /** Short "what I work on" list shown beside the About text. */
  focus: [
    { label: 'LLM agents & tool calling', detail: 'LangChain agents, function calling, multi-step tool chains' },
    { label: 'Retrieval & RAG', detail: 'Chunking, embeddings, ChromaDB, grounded answers' },
    { label: 'Local language models', detail: 'Ollama and LLaMA running on-device' },
    { label: 'Python automation', detail: 'Selenium, BeautifulSoup, scripted workflows' },
  ],
} as const

export type Profile = typeof profile
