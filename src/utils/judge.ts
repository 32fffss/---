import type { AnswerRecord, Question, QuestionType } from '../types/quiz'

export function normalizeSelection(keys: string[]): string[] {
  return Array.from(new Set(keys)).sort()
}

export function isAnswerCorrect(
  type: QuestionType,
  answer: string[],
  selected: string[],
): boolean {
  if (type !== 'multiple' && selected.length !== 1) return false
  const expected = normalizeSelection(answer)
  const actual = normalizeSelection(selected)
  if (expected.length !== actual.length) return false
  return expected.every((key, index) => key === actual[index])
}

export function buildRecord(question: Question, selected: string[], durationMs: number): AnswerRecord {
  return {
    question_id: question.id,
    selected: normalizeSelection(selected),
    is_correct: isAnswerCorrect(question.type, question.answer, selected),
    duration_ms: Math.max(0, Math.round(durationMs)),
  }
}

export function xpOfCorrect(): number {
  return 20
}

export function xpOfWrong(): number {
  return 5
}
