/**
 * HOW I BUILD AI SYSTEMS — a general approach, not a fixed recipe.
 * `example` points at where a step shows up in a real project.
 */

export interface ProcessStep {
  title: string
  detail: string
  example?: { text: string; projectSlug: string }
}

export const processIntro =
  'This is the general shape of how I approach an AI project. It isn’t a fixed recipe: every project weighs these steps differently, and some steps get revisited more than once.'

export const processSteps: ProcessStep[] = [
  {
    title: 'Understand the problem',
    detail: 'Work out what the system actually needs to do, and what a wrong answer would cost, before choosing any tools.',
  },
  {
    title: 'Collect & prepare data',
    detail: 'Gather the information the system should rely on and shape it into a form the model can use.',
    example: { text: 'Scraping structured data with BeautifulSoup', projectSlug: 'manga-reading-order-assistant' },
  },
  {
    title: 'Select models & tools',
    detail: 'Pick the model, libraries and infrastructure that fit the constraints — cost, privacy, hardware, deployment.',
    example: { text: 'Running LLaMA 3.2 locally through Ollama', projectSlug: 'local-ai-voice-assistant' },
  },
  {
    title: 'Build the workflow',
    detail: 'Connect the pieces into an application: retrieval, tools, memory, interfaces and automation steps.',
    example: { text: 'A LangChain agent with retrieval tools', projectSlug: 'manga-reading-order-assistant' },
  },
  {
    title: 'Test & evaluate',
    detail: 'Check outputs deliberately rather than by feel — including how the system behaves when it should not answer.',
    example: { text: 'An automated suite for correctness and honesty', projectSlug: 'manga-reading-order-assistant' },
  },
  {
    title: 'Deploy',
    detail: 'Put the application where people can use it, or package it so it runs reliably where it is needed.',
    example: { text: 'A public interface on Streamlit Community Cloud', projectSlug: 'manga-reading-order-assistant' },
  },
]
