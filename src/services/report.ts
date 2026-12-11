import type { AnswerRecord } from '../types/quiz'
import type { Report } from '../types/report'
import { request } from './http'
import { getMockReport, submitMockReport } from './mock'

export async function submitReport(quizId: string, records: AnswerRecord[]): Promise<Report> {
  if (USE_MOCK) {
    return submitMockReport(quizId, records)
  }
  const data = await request<Partial<Report>>('/api/v1/report/generate', {
    method: 'POST',
    timeout: 60000,
    data: {
      quiz_id: quizId,
      answers: records.map((item) => ({
        question_id: item.question_id,
        selected: item.selected,
        duration_ms: item.duration_ms,
      })),
    },
  })
  return {
    quiz_id: quizId,
    quiz_title: data.quiz_title || '',
    accuracy: data.accuracy || 0,
    correct_count: data.correct_count || 0,
    total_count: data.total_count || 0,
    xp_earned: data.xp_earned || 0,
    mastered_points: data.mastered_points || [],
    weak_points: data.weak_points || [],
    three_line_summary: data.three_line_summary || [],
    advice: data.advice || [],
    share_quote: data.share_quote || '',
    ai_generated: true,
    created_at: Date.now(),
  }
}

export async function getReport(quizId: string): Promise<Report | null> {
  if (USE_MOCK) {
    return getMockReport(quizId)
  }
  try {
    return await request<Report>(`/api/v1/report/${quizId}`)
  } catch (error) {
    return null
  }
}
