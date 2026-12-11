import type { Quiz, QuizTask } from '../types/quiz'
import { request } from './http'
import { createMockTask, getMockQuiz, getMockTask } from './mock'

function clientToken(): string {
  return `c_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 10)}`
}

export async function createQuizTask(
  topic: string,
  count: number,
  useSearch: boolean,
): Promise<{ task_id: string }> {
  if (USE_MOCK) {
    return { task_id: createMockTask(topic, count) }
  }
  return request<{ task_id: string }>('/api/v1/quiz/generate/async', {
    method: 'POST',
    data: {
      topic,
      question_count: count,
      difficulty: 'mixed',
      source_type: 'text',
      use_search: useSearch,
      generate_images: false,
      client_token: clientToken(),
    },
  })
}

export async function getQuizTask(taskId: string): Promise<QuizTask> {
  if (USE_MOCK) {
    return getMockTask(taskId)
  }
  return request<QuizTask>(`/api/v1/quiz/task/${taskId}`)
}

export async function getQuiz(quizId: string): Promise<Quiz> {
  if (USE_MOCK) {
    return getMockQuiz(quizId)
  }
  return request<Quiz>(`/api/v1/quiz/${quizId}`)
}
