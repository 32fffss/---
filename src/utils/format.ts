export function formatDateTime(timestamp: number): string {
  const date = new Date(timestamp)
  const pad = (value: number) => String(value).padStart(2, '0')
  return `${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`
}

export function levelOf(xp: number): { level: number; current: number; next: number } {
  const step = 100
  const level = Math.floor(xp / step) + 1
  const current = xp % step
  return { level, current, next: step }
}

export function accuracyComment(accuracy: number): string {
  if (accuracy >= 90) return '掌握扎实'
  if (accuracy >= 70) return '基础不错'
  if (accuracy >= 50) return '还需巩固'
  return '建议重学一遍'
}

export function accuracyOf(correct: number, total: number): number {
  if (total <= 0) return 0
  return Math.round((correct / total) * 1000) / 10
}

export function formatDuration(ms: number): string {
  const totalSeconds = Math.max(0, Math.round(ms / 1000))
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  if (minutes <= 0) return `${seconds} 秒`
  return `${minutes} 分 ${seconds} 秒`
}
