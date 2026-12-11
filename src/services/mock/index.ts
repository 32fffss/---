import { accuracyOf } from '../../utils/format'
import { KEY } from '../../utils/keys'
import { readStorage, removeStorage, writeStorage } from '../../utils/storage'
import type { AnswerRecord, Quiz, QuizTask } from '../../types/quiz'
import type { HistoryItem, Report } from '../../types/report'
import { buildMockQuiz } from './quizBank'

const TASKS = new Map<string, QuizTask>()

function randomId(prefix: string): string {
  return `${prefix}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`
}

/**
 * 模拟真实后端的异步出题：先返回 task_id，再由定时器推进状态。
 * 页面轮询逻辑与真实接口完全一致，接入后端时无需改动页面。
 */
export function createMockTask(topic: string, count: number): string {
  const taskId = randomId('task')
  const quiz = buildMockQuiz(topic, count)
  const task: QuizTask = { task_id: taskId, status: 'queued', progress: 5 }
  TASKS.set(taskId, task)

  const steps: Array<{ delay: number; patch: Partial<QuizTask> }> = [
    { delay: 500, patch: { status: 'running', stage: 'searching', progress: 25 } },
    { delay: 1200, patch: { status: 'running', stage: 'generating', progress: 60 } },
    { delay: 2000, patch: { status: 'running', stage: 'validating', progress: 88 } },
    { delay: 2600, patch: { status: 'succeeded', stage: 'saving', progress: 100 } },
  ]

  steps.forEach(({ delay, patch }) => {
    setTimeout(() => {
      const current = TASKS.get(taskId)
      if (!current) return
      Object.assign(current, patch)
      if (current.status === 'succeeded') {
        current.quiz = quiz
        current.quiz_id = quiz.id
        writeStorage(KEY.quiz(quiz.id), quiz)
      }
    }, delay)
  })

  return taskId
}

export function getMockTask(taskId: string): QuizTask {
  const task = TASKS.get(taskId)
  if (!task) {
    return {
      task_id: taskId,
      status: 'failed',
      progress: 0,
      error: { code: 5001, message: '任务不存在或已过期' },
    }
  }
  return { ...task }
}

export function getMockQuiz(quizId: string): Quiz {
  const quiz = readStorage<Quiz | null>(KEY.quiz(quizId), null)
  if (!quiz) {
    throw new Error('题库不存在或已过期')
  }
  return quiz
}

export function submitMockReport(quizId: string, records: AnswerRecord[]): Report {
  const quiz = getMockQuiz(quizId)
  const correct = records.filter((item) => item.is_correct).length
  const total = quiz.questions.length
  const accuracy = accuracyOf(correct, total)

  const pointStat = new Map<string, { total: number; correct: number }>()
  quiz.questions.forEach((question) => {
    const point = question.knowledge_point || '综合'
    const record = records.find((item) => item.question_id === question.id)
    const stat = pointStat.get(point) || { total: 0, correct: 0 }
    stat.total += 1
    if (record && record.is_correct) stat.correct += 1
    pointStat.set(point, stat)
  })

  const mastered: string[] = []
  const weak: string[] = []
  pointStat.forEach((stat, point) => {
    if (stat.correct === stat.total) mastered.push(point)
    else weak.push(point)
  })

  const xpEarned = correct * 20 + (total - correct) * 5
  const weakText = weak.slice(0, 2).join('、')

  const report: Report = {
    quiz_id: quiz.id,
    quiz_title: quiz.title,
    accuracy,
    correct_count: correct,
    total_count: total,
    xp_earned: xpEarned,
    mastered_points: mastered,
    weak_points: weak,
    three_line_summary: [
      `本关覆盖 ${pointStat.size} 个知识点，正确率 ${accuracy}%。`,
      weak.length
        ? `薄弱点集中在「${weakText}」，建议回看解析后再自测一次。`
        : '所有知识点都答对了，基础比较扎实。',
      '下一步：用自己的话复述一次核心概念，再挑战一个相近主题。',
    ],
    advice: weak.length
      ? [
          `先重读「${weak[0]}」的解析，把错误选项逐一说明为什么不成立。`,
          '隔一天再答一次同类题，检验是记住了还是看懂了。',
        ]
      : ['尝试把这个主题讲给别人听，能讲清楚才算真的掌握。', '换一个更难的题量或相邻主题，扩大知识面。'],
    share_quote: accuracy >= 80 ? '这一关，我拿下了。' : '错题也是进度条。',
    ai_generated: true,
    created_at: Date.now(),
  }

  writeStorage(KEY.report(quiz.id), report)
  writeStorage(KEY.xp, readStorage<number>(KEY.xp, 0) + xpEarned)
  appendHistory({
    quiz_id: quiz.id,
    title: quiz.title,
    accuracy,
    question_count: total,
    finished_at: report.created_at,
  })
  removeStorage(KEY.session(quiz.id))

  return report
}

export function getMockReport(quizId: string): Report | null {
  return readStorage<Report | null>(KEY.report(quizId), null)
}

export function getMockHistory(): HistoryItem[] {
  return readStorage<HistoryItem[]>(KEY.history, [])
}

export function getMockXp(): number {
  return readStorage<number>(KEY.xp, 0)
}

export function clearMockData(): void {
  writeStorage(KEY.history, [])
  writeStorage(KEY.xp, 0)
}

function appendHistory(item: HistoryItem): void {
  const list = getMockHistory().filter((entry) => entry.quiz_id !== item.quiz_id)
  list.unshift(item)
  writeStorage(KEY.history, list.slice(0, 50))
}
