import type { HistoryItem, UserProfile } from '../types/report'
import { levelOf } from '../utils/format'
import { request } from './http'
import { getMockHistory, getMockXp } from './mock'

export async function getProfile(): Promise<UserProfile> {
  if (USE_MOCK) {
    const history = getMockHistory()
    const xp = getMockXp()
    const avg =
      history.length === 0
        ? 0
        : Math.round((history.reduce((sum, item) => sum + item.accuracy, 0) / history.length) * 10) / 10
    return {
      nickname: '学习者',
      xp,
      level: levelOf(xp).level,
      finished_count: history.length,
      avg_accuracy: avg,
    }
  }
  return request<UserProfile>('/api/v1/user/profile')
}

export async function getHistory(): Promise<HistoryItem[]> {
  if (USE_MOCK) {
    return getMockHistory()
  }
  const data = await request<{ items: HistoryItem[] }>('/api/v1/user/quizzes?page=1&size=20')
  return data.items || []
}
