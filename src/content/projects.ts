/**
 * PROJECTS — everything shown on the project showcases and detail pages.
 *
 * Accuracy rule: describe only what the project actually does. Where a
 * value is unknown (e.g. the live URL), leave it null — the site shows a
 * labelled placeholder instead of inventing one.
 */

import type { Diagram } from './diagram-types'

export interface ProjectSection {
  id: string
  title: string
  paragraphs: string[]
  bullets?: string[]
  /** Render the architecture diagram inside this section. */
  showDiagram?: boolean
  /** Visible "to be added" note for information that still needs supplying. */
  placeholder?: string
}

export interface Project {
  slug: string
  index: string
  title: string
  subtitle: string
  category: string
  /** One sentence for cards, link previews and the terminal. */
  summary: string
  stack: string[]
  /** The implementation points, exactly as supplied. */
  highlights: string[]
  /** Key facts shown as a small spec table. Only verified facts. */
  specs: { k: string; v: string }[]
  github: string
  /** Optional live demo link. Leave out to show no demo button. */
  live?: { url: string; label: string }
  /** A reported result, with its source made explicit. */
  result?: { before: string; after: string; caption: string }
  diagram: Diagram
  sections: ProjectSection[]
  /** Optional responsible-use note shown on the detail page. */
  note?: string
}

/* ------------------------------------------------------------------ */
/* 1 — Manga Reading Order Assistant                                   */
/* ------------------------------------------------------------------ */

const manga: Project = {
  slug: 'manga-reading-order-assistant',
  index: '01',
  title: 'Manga Reading Order Assistant',
  subtitle: 'AI Agent + RAG Pipeline',
  category: 'Retrieval-Augmented Generation',
  summary:
    'A RAG pipeline and LangChain agent that answers manga reading-order questions from retrieved information — and refuses when that information isn’t available.',
  stack: ['Python', 'BeautifulSoup', 'Embeddings', 'ChromaDB', 'LangChain', 'Automated evals', 'Streamlit'],
  highlights: [
    'Scraped structured data using BeautifulSoup.',
    'Chunked and embedded the collected information.',
    'Stored embeddings in a persistent ChromaDB vector database.',
    'Developed a LangChain agent with retrieval tools.',
    'Designed the assistant to answer from retrieved information rather than unsupported guesses.',
    'Implemented refusal behaviour when the required information is unavailable.',
    'Created an automated evaluation suite to test answer correctness and the agent’s honesty behaviour.',
    'Deployed a public interface on Streamlit Community Cloud.',
  ],
  specs: [
    { k: 'pattern', v: 'RAG + tool-using agent' },
    { k: 'retrieval', v: 'ChromaDB (persistent)' },
    { k: 'agent', v: 'LangChain + retrieval tools' },
    { k: 'honesty', v: 'Refuses when info is missing' },
    { k: 'evaluation', v: 'Correctness + honesty suite' },
    { k: 'deployed', v: 'Streamlit Community Cloud' },
  ],
  github: 'https://github.com/AbdulWasayyy/ai-engineer-30-days',
  diagram: {
    title: 'Manga Reading Order Assistant — system architecture',
    caption:
      'Ingestion runs ahead of time; at question time the agent retrieves from ChromaDB and either answers from what it finds or refuses. The evaluation suite checks both outcomes.',
    cols: 5,
    rows: 3,
    groups: [
      { label: 'Ingestion', from: [0, 0], to: [4, 0] },
      { label: 'Question time', from: [0, 1], to: [4, 2] },
    ],
    nodes: [
      { id: 'source', label: 'Data source', sub: 'structured web data', at: [0, 0], tone: 'muted' },
      { id: 'scrape', label: 'Scraping', sub: 'BeautifulSoup', at: [1, 0] },
      { id: 'chunk', label: 'Chunking', sub: 'split into passages', at: [2, 0] },
      { id: 'embed', label: 'Embeddings', sub: 'text → vectors', at: [3, 0] },
      { id: 'store', label: 'ChromaDB', sub: 'persistent vector store', at: [4, 0], tone: 'store' },
      { id: 'question', label: 'User question', sub: 'reading-order query', at: [0, 1], tone: 'muted' },
      { id: 'ui', label: 'Streamlit UI', sub: 'Community Cloud', at: [1, 1] },
      { id: 'agent', label: 'LangChain agent', sub: 'with retrieval tools', at: [2, 1], tone: 'model' },
      { id: 'answer', label: 'Retrieved answer', sub: 'grounded in sources', at: [4, 1], tone: 'output' },
      { id: 'refuse', label: 'Refusal', sub: 'info unavailable', at: [4, 2], tone: 'refuse' },
      { id: 'evals', label: 'Evaluation suite', sub: 'correctness + honesty', at: [2, 2], tone: 'muted' },
    ],
    edges: [
      { from: 'source', to: 'scrape' },
      { from: 'scrape', to: 'chunk' },
      { from: 'chunk', to: 'embed' },
      { from: 'embed', to: 'store' },
      { from: 'question', to: 'ui' },
      { from: 'ui', to: 'agent' },
      { from: 'store', to: 'agent', route: 'v', label: 'retrieval tool', both: true },
      { from: 'agent', to: 'answer', label: 'info found' },
      { from: 'agent', to: 'refuse', route: 'h', label: 'info missing' },
      { from: 'evals', to: 'agent', dashed: true, label: 'tests' },
    ],
    sequence: ['source', 'scrape', 'chunk', 'embed', 'store', 'question', 'ui', 'agent', ['answer', 'refuse'], 'evals'],
  },
  sections: [
    {
      id: 'overview',
      title: 'Project overview',
      paragraphs: [
        'The Manga Reading Order Assistant answers questions about manga reading orders. Instead of relying on whatever a language model happens to remember, it retrieves structured information collected for the project and answers from that.',
        'It is built as a Retrieval-Augmented Generation (RAG) pipeline with a LangChain agent on top, tested by an automated evaluation suite, and deployed publicly on Streamlit Community Cloud.',
      ],
    },
    {
      id: 'problem',
      title: 'The problem',
      paragraphs: [
        'Reading-order questions depend on specific facts. A general-purpose language model answering from memory alone can fill gaps with answers that sound plausible but aren’t supported by anything.',
        'The aim was an assistant that grounds its answers in retrieved information — and that clearly declines to answer when the information it needs isn’t there.',
      ],
    },
    {
      id: 'architecture',
      title: 'System architecture',
      paragraphs: [
        'The system has two halves. An ingestion pipeline collects the data, splits it into chunks, embeds them and stores them in ChromaDB. At question time, a LangChain agent uses retrieval tools to query that store, then either answers from what it finds or refuses. An automated evaluation suite sits alongside and tests both behaviours.',
      ],
      showDiagram: true,
    },
    {
      id: 'data-collection',
      title: 'Data collection & scraping',
      paragraphs: [
        'The structured data the assistant answers from was scraped using BeautifulSoup, a Python library for reading and extracting information from HTML pages.',
        'This step defines what the assistant is allowed to know. Everything downstream — chunks, embeddings, retrieval and answers — can only be as good as the data collected here.',
      ],
    },
    {
      id: 'chunking-embedding',
      title: 'Chunking & embedding',
      paragraphs: [
        'The collected information is split into chunks: smaller pieces that can be retrieved independently. Each chunk is then converted into an embedding — a list of numbers that represents its meaning, so that pieces of text about similar things end up close together.',
        'Chunking matters because retrieval returns chunks, not whole documents. A chunk needs to be small enough to be specific, but large enough to still make sense on its own.',
      ],
    },
    {
      id: 'vector-retrieval',
      title: 'Vector database & retrieval',
      paragraphs: [
        'The embeddings are stored in a persistent ChromaDB vector database. “Persistent” means the store is saved to disk, so it doesn’t need to be rebuilt every time the application starts.',
        'A vector database is built for similarity search: given a question, it finds the stored chunks whose meaning is closest to it. Those chunks become the evidence the agent works from.',
      ],
    },
    {
      id: 'agent-workflow',
      title: 'LangChain agent workflow',
      paragraphs: [
        'Retrieval is given to a LangChain agent as tools. Instead of following a fixed script, the agent decides when to use its retrieval tools and works from what they return.',
        'The agent was designed with one rule at its centre: answer using retrieved information rather than unsupported guesses, and refuse when the required information is unavailable.',
      ],
      bullets: [
        'A question arrives through the Streamlit interface.',
        'The agent calls its retrieval tools against ChromaDB.',
        'Relevant chunks come back as evidence.',
        'The agent answers from that evidence — or refuses if it isn’t enough.',
      ],
    },
    {
      id: 'evaluation',
      title: 'Evaluation approach',
      paragraphs: [
        'An automated evaluation suite tests two separate things: whether the answers are correct, and whether the agent behaves honestly — declining to answer rather than inventing one when the information isn’t available.',
        'Testing refusals matters as much as testing correct answers. An assistant that never says “I don’t know” will eventually say something false with confidence.',
      ],
    },
    {
      id: 'deployment',
      title: 'Deployment',
      paragraphs: [
        'A public interface is deployed on Streamlit Community Cloud, a free hosting service that runs Streamlit apps directly from a GitHub repository. That turns the pipeline from a local script into something anyone can try in a browser.',
      ],
    },
    {
      id: 'lessons',
      title: 'Challenges & lessons learned',
      paragraphs: [
        'The design of this project reflects a few principles that carry over to any RAG system:',
      ],
      bullets: [
        'Grounding beats recall — answers are only as trustworthy as the information retrieved for them.',
        'Refusal is a feature — knowing when not to answer is part of the system, not a failure of it.',
        'Evaluate behaviour, not just answers — honesty needs its own tests alongside correctness.',
        'Data quality is upstream of everything — scraping and chunking decisions shape every answer.',
      ],
      placeholder: 'Personal notes on the hardest parts of building this project — to be added.',
    },
  ],
}

/* ------------------------------------------------------------------ */
/* 2 — Local AI Voice Assistant                                        */
/* ------------------------------------------------------------------ */

const voice: Project = {
  slug: 'local-ai-voice-assistant',
  index: '02',
  title: 'Local AI Voice Assistant',
  subtitle: 'Offline LLM + Speech',
  category: 'Local language models',
  summary:
    'A fully offline voice assistant running Meta’s LLaMA 3.2 locally through Ollama — offline speech recognition, conversation memory and spoken replies, with no cloud APIs, API keys or per-request costs.',
  stack: ['Python', 'Ollama', 'LLaMA 3.2', 'Offline speech recognition', 'Offline TTS'],
  highlights: [
    'Local model execution using Ollama.',
    'Conversational interaction through offline speech recognition.',
    'Conversation memory.',
    'Offline text-to-speech integration.',
    'Spoken responses from the assistant.',
  ],
  specs: [
    { k: 'model', v: 'LLaMA 3.2 (Meta)' },
    { k: 'runtime', v: 'Ollama, on-device' },
    { k: 'speech in', v: 'Offline speech recognition' },
    { k: 'speech out', v: 'Offline text-to-speech' },
    { k: 'memory', v: 'Conversation history' },
    { k: 'cloud APIs', v: 'None — no keys, no per-request cost' },
  ],
  github: 'https://github.com/AbdulWasayyy/llama-voice-assistant',
  diagram: {
    title: 'Local AI Voice Assistant — system architecture',
    caption:
      'Every stage runs on the local machine: offline speech recognition turns speech into text, the Python app sends the conversation to LLaMA 3.2 through Ollama, and offline text-to-speech speaks the reply.',
    cols: 5,
    rows: 2,
    groups: [{ label: 'Runs entirely on your machine · no cloud API', from: [1, 0], to: [4, 1] }],
    nodes: [
      { id: 'user', label: 'You speak', sub: 'voice input', at: [0, 0], tone: 'muted' },
      { id: 'stt', label: 'Speech recognition', sub: 'offline · speech → text', at: [1, 0] },
      { id: 'app', label: 'Python app', sub: 'conversation loop', at: [2, 0] },
      { id: 'ollama', label: 'Ollama', sub: 'local model runtime', at: [3, 0], tone: 'store' },
      { id: 'llama', label: 'LLaMA 3.2', sub: 'runs on-device', at: [4, 0], tone: 'model' },
      { id: 'memory', label: 'Conversation memory', sub: 'earlier turns', at: [3, 1], tone: 'muted' },
      { id: 'tts', label: 'Text-to-speech', sub: 'offline', at: [1, 1] },
      { id: 'reply', label: 'Spoken reply', sub: 'audio output', at: [0, 1], tone: 'output' },
    ],
    edges: [
      { from: 'user', to: 'stt' },
      { from: 'stt', to: 'app' },
      { from: 'app', to: 'ollama', both: true },
      { from: 'ollama', to: 'llama', both: true },
      { from: 'app', to: 'memory', route: 'v', both: true, dashed: true },
      { from: 'app', to: 'tts', route: 'v' },
      { from: 'tts', to: 'reply' },
    ],
    sequence: ['user', 'stt', 'app', 'memory', 'ollama', 'llama', 'tts', 'reply'],
  },
  sections: [
    {
      id: 'overview',
      title: 'Project overview',
      paragraphs: [
        'This is a conversational AI assistant that runs Meta’s LLaMA 3.2 language model locally on my own computer through Ollama. You talk to it, it recognises what you said, generates a reply with the local model and speaks that reply back — with speech recognition, the model and text-to-speech all running offline.',
        'It works without cloud APIs, API keys or per-request cloud costs.',
      ],
      showDiagram: true,
    },
    {
      id: 'why-local',
      title: 'Why run AI models locally?',
      paragraphs: [
        'Most AI applications send every request to a model hosted by a cloud provider. Running the model locally changes that relationship:',
      ],
      bullets: [
        'Privacy — your voice and the conversation are processed on your own machine.',
        'No API keys — nothing to sign up for, store or accidentally leak.',
        'No per-request costs — using it more doesn’t cost more.',
        'Works offline — once Ollama and the model are installed, no internet connection is needed.',
      ],
    },
    {
      id: 'ollama',
      title: 'How Ollama and the local model fit in',
      paragraphs: [
        'Ollama is a tool for downloading and running open language models on your own computer. It acts as the local runtime: the model lives on the machine, and Ollama serves it so that other programs can use it.',
        'In this project, the Python application handles the conversation, and Ollama runs LLaMA 3.2. The application sends the conversation to the model through Ollama and gets the generated reply back — the same pattern as calling a cloud API, but entirely on-device.',
      ],
    },
    {
      id: 'memory',
      title: 'How conversation memory works',
      paragraphs: [
        'A language model doesn’t remember earlier messages by itself — each request is independent. Conversation memory is what lets the assistant keep track of what has already been said.',
        'At a high level, the application holds on to the exchange so far and makes it available as context for each new turn, so the assistant can follow up on earlier questions instead of starting from zero every time.',
      ],
    },
    {
      id: 'speech',
      title: 'The role of speech',
      paragraphs: [
        'Speech is what turns a text chatbot into an assistant you can talk to. On the way in, offline speech recognition converts what you say into text the model can read. On the way out, offline text-to-speech turns the model’s reply into audio, so the assistant answers out loud.',
        'Because both speech steps also run locally, the whole loop — listening, thinking and speaking — works without sending audio or text to a cloud service.',
      ],
    },
    {
      id: 'tradeoffs',
      title: 'Benefits and limitations of offline AI',
      paragraphs: [
        'Running locally has real benefits, and real costs. Both are worth being honest about:',
      ],
      bullets: [
        'Benefit — privacy, no API keys and no per-request costs, as above.',
        'Limitation — speed depends on your own hardware rather than a data centre.',
        'Limitation — models small enough to run on a personal computer are generally less capable than the largest cloud-hosted models.',
        'Limitation — a local model only knows what it learned during training; it has no live access to new information.',
        'Limitation — it needs setup: installing Ollama and downloading the model before first use.',
      ],
    },
  ],
}

/* ------------------------------------------------------------------ */
/* 3 — AutoApplyLinkedIn                                               */
/* ------------------------------------------------------------------ */

const autoApply: Project = {
  slug: 'autoapply-linkedin',
  index: '03',
  title: 'AutoApplyLinkedIn',
  subtitle: 'Python Automation',
  category: 'Browser automation',
  summary:
    'A Selenium-based tool that scrapes live LinkedIn job listings and submits applications automatically — reported to cut manual application time from 30+ minutes to under 2 minutes per session.',
  stack: ['Python', 'Selenium'],
  highlights: [
    'Scrapes live job listings.',
    'Automatically submits applications.',
    'Reduced manual application time from more than 30 minutes to under 2 minutes per session (as reported on CV).',
  ],
  specs: [
    { k: 'language', v: 'Python' },
    { k: 'automation', v: 'Selenium (browser control)' },
    { k: 'input', v: 'Live LinkedIn job listings' },
    { k: 'output', v: 'Submitted applications' },
  ],
  github: 'https://github.com/AbdulWasayyy/PythonProjects',
  result: {
    before: '30+ min',
    after: '< 2 min',
    caption: 'Manual application time per session, before and after — as reported on my CV.',
  },
  diagram: {
    title: 'AutoApplyLinkedIn — automation workflow',
    caption:
      'A Python script drives a real browser through Selenium: it reads live job listings, then submits applications — the same steps a person would take, without the repetition.',
    cols: 5,
    rows: 1,
    nodes: [
      { id: 'script', label: 'Python script', sub: 'starts a session', at: [0, 0], tone: 'muted' },
      { id: 'selenium', label: 'Selenium', sub: 'drives the browser', at: [1, 0], tone: 'model' },
      { id: 'listings', label: 'Live listings', sub: 'LinkedIn jobs', at: [2, 0] },
      { id: 'scrape', label: 'Scrape details', sub: 'read each listing', at: [3, 0] },
      { id: 'apply', label: 'Submit', sub: 'application sent', at: [4, 0], tone: 'output' },
    ],
    edges: [
      { from: 'script', to: 'selenium' },
      { from: 'selenium', to: 'listings' },
      { from: 'listings', to: 'scrape' },
      { from: 'scrape', to: 'apply' },
    ],
    sequence: ['script', 'selenium', 'listings', 'scrape', 'apply'],
  },
  sections: [
    {
      id: 'overview',
      title: 'Project overview',
      paragraphs: [
        'AutoApplyLinkedIn is a Python tool that automates a repetitive part of job hunting. Using Selenium, it scrapes live job listings on LinkedIn and submits applications automatically.',
      ],
    },
    {
      id: 'problem',
      title: 'The problem',
      paragraphs: [
        'Applying for jobs one by one means repeating the same steps over and over: finding listings, opening them, and working through each application. It is slow, and almost entirely mechanical — which makes it a good candidate for automation.',
      ],
    },
    {
      id: 'workflow',
      title: 'Automation workflow',
      paragraphs: [
        'The tool works the way a person would, just faster: it opens a browser session, reads the live listings, and works through the applications.',
      ],
      showDiagram: true,
    },
    {
      id: 'technologies',
      title: 'Technologies used',
      paragraphs: [
        'Python ties the workflow together. Selenium is a browser-automation library: it controls a real web browser from code — opening pages, reading what is on them, clicking and filling in forms — which is what makes it possible to automate a workflow that normally happens by hand.',
      ],
    },
    {
      id: 'result',
      title: 'Reported time saving',
      paragraphs: [
        'As reported on my CV, the tool reduced manual application time from more than 30 minutes to under 2 minutes per session.',
      ],
    },
    {
      id: 'learning',
      title: 'What this project demonstrates',
      paragraphs: [],
      bullets: [
        'Browser automation with Selenium on a live, dynamic website.',
        'Scraping information from web pages as part of a larger workflow.',
        'Turning a repetitive manual process into a script.',
        'Measuring an automation by the time it actually saves.',
      ],
    },
  ],
  note:
    'This is a personal productivity project. It automates steps a user would otherwise take by hand in their own browser session; it is not designed to bypass platform security or restrictions. Anyone automating activity on a platform should follow that platform’s terms of use.',
}

export const projects: Project[] = [manga, voice, autoApply]

export const getProject = (slug: string) => projects.find((p) => p.slug === slug)
