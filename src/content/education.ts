/**
 * EDUCATION — only facts supplied in the CV. No grades or graduation dates.
 */

export interface EducationEntry {
  qualification: string
  institution: string
  location?: string
  period: string
  status: 'In progress' | 'Completed'
}

export const education: EducationEntry[] = [
  {
    qualification: 'Bachelor of Science in Computer Science',
    institution: 'Mohammad Ali Jinnah University',
    location: 'Karachi',
    period: '2024 – Present',
    status: 'In progress',
  },
  {
    qualification: 'Matriculation & Intermediate',
    institution: 'Usman Public School / College System',
    period: '2021 – 2024',
    status: 'Completed',
  },
]
