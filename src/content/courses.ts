/**
 * COURSES & CERTIFICATIONS — courses completed, as listed on the CV.
 * To add one, copy an entry and change the fields.
 */

export interface Course {
  id: string
  title: string
  provider: string
  platform: string
}

export const courses: Course[] = [
  {
    id: 'ml-specialization',
    title: 'Machine Learning Specialization',
    provider: 'Stanford Online',
    platform: 'Coursera',
  },
  {
    id: 'ai-for-everyone',
    title: 'AI For Everyone',
    provider: 'DeepLearning.AI',
    platform: 'Coursera',
  },
]
