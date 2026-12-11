export type QuestionType = 'single' | 'multiple' | 'judge'

export type Difficulty = 'easy' | 'medium' | 'hard'

export interface QuizOption {
  key: string
  text: string
}

export interface Question {
  id: string
  seq: number
  type: QuestionType
  stem: string
  options: QuizOption[]
  answer: string[]
  explanation: string
  knowledge_point?: string
  difficulty: Difficulty
}

export interface Quiz {
  id: string
  title: string
  summary: string
  question_count: number
  questions: Question[]
  ai_generated: boolean
  /** Mock 阶段标记，接入后端后移除 */
  mock?: boolean
  created_at: number
}

export interface AnswerRecord {
  question_id: string
  selected: string[]
  is_correct: boolean
  duration_ms: number
}

export type TaskStatus = 'queued' | 'running' | 'succeeded' | 'failed' | 'timeout'

export type TaskStage = 'searching' | 'generating' | 'validating' | 'saving'

export interface QuizTask {
  task_id: string
  status: TaskStatus
  stage?: TaskStage
  progress: number
  quiz_id?: string
  quiz?: Quiz
  error?: {
    code: number
    message: string
  }
}

export const TYPE_LABEL: Record<QuestionType, string> = {
  single: '单选',
  multiple: '多选',
  judge: '判断',
}
