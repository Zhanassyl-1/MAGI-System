import type { Evaluation, ProjectSubmission } from '../types'
import { demoEvaluation } from './mockFixtures'

/** UI-facing boundary. Replace this adapter once Backend publishes its API contract. */
export interface EvaluationGateway {
  listEvaluations(): Promise<Evaluation[]>
  submitProject(input: ProjectSubmission): Promise<Evaluation>
  getEvaluation(id: string): Promise<Evaluation | undefined>
}

/** Local demo adapter. It intentionally performs no real AI analysis or network calls. */
export const mockEvaluationGateway: EvaluationGateway = {
  async listEvaluations() {
    return [demoEvaluation]
  },
  async submitProject(input) {
    return {
      ...demoEvaluation,
      id: `MAGI-${Math.floor(1000 + Math.random() * 9000)}`,
      projectName: input.projectName,
      category: input.category,
      description: input.description,
      createdAt: new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date()),
    }
  },
  async getEvaluation(id) {
    return id === demoEvaluation.id ? demoEvaluation : undefined
  },
}
