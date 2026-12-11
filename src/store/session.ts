import type { AnswerRecord } from '../types/quiz'
import { KEY } from '../utils/keys'
import { readStorage, removeStorage, writeStorage } from '../utils/storage'

export interface QuizSession {
  quiz_id: string
  index: number
  records: AnswerRecord[]
  xp: number
  updated_at: number
}

export function loadSession(quizId: string): QuizSession | null {
  return readStorage<QuizSession | null>(KEY.session(quizId), null)
}

export function saveSession(session: QuizSession): void {
  writeStorage(KEY.session(session.quiz_id), { ...session, updated_at: Date.now() })
}

export function clearSession(quizId: string): void {
  removeStorage(KEY.session(quizId))
}
