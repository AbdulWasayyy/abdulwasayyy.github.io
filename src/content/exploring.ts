/**
 * EXPLORING — areas of active learning, and planned experiments.
 *
 * These are presented as exploration, not as completed work.
 * Future experiments must stay labelled as planned until they exist.
 */

export interface ExploringTopic {
  title: string
  detail: string
}

export const currentlyExploring: ExploringTopic[] = [
  { title: 'Generative AI', detail: 'How generative models are used to build real applications, and where they fall short.' },
  { title: 'LLM applications', detail: 'Turning a language model into a useful product rather than a chat demo.' },
  { title: 'AI agents', detail: 'Agents that choose and chain tools over multiple steps.' },
  { title: 'RAG architectures', detail: 'Different ways to retrieve, rank and ground answers in source material.' },
  { title: 'Local language models', detail: 'Running models on my own hardware: trade-offs in speed, size and capability.' },
  { title: 'Model evaluation', detail: 'Testing what a model says, including whether it admits what it doesn’t know.' },
  { title: 'Practical AI automation', detail: 'Using AI and scripting to remove repetitive steps from real workflows.' },
]

export interface FutureExperiment {
  title: string
  detail: string
  /** Keep 'Planned' until there is a real, finished project to show. */
  status: 'Planned' | 'Exploring'
}

export const futureExperiments: FutureExperiment[] = [
  {
    title: 'ESP32',
    detail: 'Getting hands-on with the ESP32, a low-cost microcontroller with built-in Wi-Fi and Bluetooth, as a way into hardware.',
    status: 'Exploring',
  },
  {
    title: 'Arduino',
    detail: 'Learning microcontroller fundamentals — inputs, outputs and sensors — on the Arduino platform.',
    status: 'Exploring',
  },
]
