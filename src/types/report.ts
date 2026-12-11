export interface Report {
  quiz_id: string
  quiz_title: string
  accuracy: number
  correct_count: number
  total_count: number
  xp_earned: number
  mastered_points: string[]
  weak_points: string[]
  three_line_summary: string[]
  advice: string[]
  share_quote: string
  ai_generated: boolean
  created_at: number
}

export interface HistoryItem {
  quiz_id: string
  title: string
  accuracy: number
  question_count: number
  finished_at: number
}

export interface UserProfile {
  nickname: string
  xp: number
  level: number
  finished_count: number
  avg_accuracy: number
}
