export type ExpertId = 'MELCHIOR' | 'BALTHASAR' | 'CASPER'

export interface ExpertReview {
  id: ExpertId
  specialty: string
  score: number
  status: 'complete' | 'processing'
  summary: string
  strengths: string[]
  risks: string[]
  recommendations: string[]
}

export interface Evaluation {
  id: string
  projectName: string
  category: string
  description: string
  createdAt: string
  score: number
  verdict: string
  executiveSummary: string
  experts: ExpertReview[]
}

export interface ProjectSubmission {
  projectName: string
  category: string
  description: string
  audience: string
}
