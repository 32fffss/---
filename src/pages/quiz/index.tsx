import { useEffect, useRef, useState } from 'react'
import { Button, Text, View } from '@tarojs/components'
import Taro, { useRouter } from '@tarojs/taro'

import { AiBadge } from '../../components/AiBadge'
import { EmptyState } from '../../components/EmptyState'
import { OptionItem, type OptionState } from '../../components/OptionItem'
import { ProgressBar } from '../../components/ProgressBar'
import { getQuiz } from '../../services/quiz'
import { submitReport } from '../../services/report'
import { clearSession, loadSession, saveSession } from '../../store/session'
import { TYPE_LABEL, type AnswerRecord, type Quiz } from '../../types/quiz'
import { buildRecord, xpOfCorrect, xpOfWrong } from '../../utils/judge'

import './index.scss'

export default function QuizPage() {
  const router = useRouter()
  const quizId = router.params.quizId || ''

  const [quiz, setQuiz] = useState<Quiz | null>(null)
  const [loadError, setLoadError] = useState('')
  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState<string[]>([])
  const [revealed, setRevealed] = useState(false)
  const [explainOpen, setExplainOpen] = useState(true)
  const [records, setRecords] = useState<AnswerRecord[]>([])
  const [xp, setXp] = useState(0)
  const [submitting, setSubmitting] = useState(false)
  const [resumed, setResumed] = useState(false)

  const questionStartRef = useRef(Date.now())

  useEffect(() => {
    let alive = true
    if (!quizId) {
      setLoadError('缺少关卡参数')
      return
    }
    getQuiz(quizId)
      .then((data) => {
        if (!alive) return
        setQuiz(data)
        const session = loadSession(data.id)
        if (session && session.records.length > 0 && session.index < data.questions.length) {
          setIndex(session.index)
          setRecords(session.records)
          setXp(session.xp)
          setResumed(true)
        }
        questionStartRef.current = Date.now()
      })
      .catch((error) => {
        if (alive) setLoadError(error instanceof Error ? error.message : '题库加载失败')
      })
    return () => {
      alive = false
    }
  }, [quizId])

  useEffect(() => {
    if (!resumed) return
    Taro.showToast({ title: '已恢复上次进度', icon: 'none' })
  }, [resumed])

  const total = quiz ? quiz.questions.length : 0
  const question = quiz ? quiz.questions[index] : null
  const answeredCount = records.length
  const percent = total === 0 ? 0 : Math.round((answeredCount / total) * 100)

  const handleSelect = (key: string) => {
    if (!question || revealed) return
    if (question.type === 'multiple') {
      setSelected((prev) => (prev.includes(key) ? prev.filter((item) => item !== key) : [...prev, key]))
      return
    }
    setSelected([key])
  }

  const optionState = (key: string): OptionState => {
    if (!question) return 'idle'
    const picked = selected.includes(key)
    if (!revealed) return picked ? 'selected' : 'idle'
    const isAnswer = question.answer.includes(key)
    if (isAnswer && picked) return 'correct'
    if (!isAnswer && picked) return 'wrong'
    if (isAnswer && !picked) return 'missed'
    return 'idle'
  }

  const handleConfirm = () => {
    if (!question || !quiz) return
    if (selected.length === 0) {
      Taro.showToast({ title: '请先选择答案', icon: 'none' })
      return
    }
    const record = buildRecord(question, selected, Date.now() - questionStartRef.current)
    const nextRecords = records.filter((item) => item.question_id !== question.id).concat(record)
    const nextXp = xp + (record.is_correct ? xpOfCorrect() : xpOfWrong())

    setRecords(nextRecords)
    setXp(nextXp)
    setRevealed(true)
    setExplainOpen(true)
    saveSession({ quiz_id: quiz.id, index, records: nextRecords, xp: nextXp, updated_at: Date.now() })
  }

  const handleNext = async () => {
    if (!quiz) return
    if (index < quiz.questions.length - 1) {
      const nextIndex = index + 1
      setIndex(nextIndex)
      setSelected([])
      setRevealed(false)
      setExplainOpen(true)
      questionStartRef.current = Date.now()
      saveSession({ quiz_id: quiz.id, index: nextIndex, records, xp, updated_at: Date.now() })
      return
    }

    setSubmitting(true)
    try {
      await submitReport(quiz.id, records)
      clearSession(quiz.id)
      Taro.redirectTo({ url: `/pages/report/index?quizId=${quiz.id}` })
    } catch (error) {
      setSubmitting(false)
      Taro.showToast({
        title: error instanceof Error ? error.message : '报告生成失败，请重试',
        icon: 'none',
      })
    }
  }

  const backHome = () => {
    Taro.reLaunch({ url: '/pages/index/index' })
  }

  if (loadError) {
    return (
      <View className='quiz'>
        <EmptyState title='关卡打不开' desc={loadError} actionText='回到首页' onAction={backHome} />
      </View>
    )
  }

  if (!quiz || !question) {
    return (
      <View className='quiz'>
        <View className='quiz__loading'>正在加载题目…</View>
      </View>
    )
  }

  const isLast = index === total - 1

  return (
    <View className='quiz'>
      <View className='quiz__header'>
        <View className='quiz__meta'>
          <Text className='quiz__progress-text'>
            第 {index + 1} / {total} 题
          </Text>
          <Text className='quiz__xp'>XP +{xp}</Text>
        </View>
        <ProgressBar value={percent} />
        <View className='quiz__title-row'>
          <Text className='quiz__title'>{quiz.title}</Text>
          {quiz.mock ? <Text className='quiz__mock-tag'>示例题库</Text> : null}
        </View>
      </View>

      <View className='quiz__body'>
        <View className='quiz__tags'>
          <Text className={`quiz__tag quiz__tag--${question.type}`}>{TYPE_LABEL[question.type]}</Text>
          {question.knowledge_point ? <Text className='quiz__tag'>{question.knowledge_point}</Text> : null}
        </View>

        <Text className='quiz__stem'>{question.stem}</Text>
        {question.type === 'multiple' ? <Text className='quiz__hint'>多选题：选出所有正确选项</Text> : null}

        <View className='quiz__options'>
          {question.options.map((option) => (
            <OptionItem
              key={option.key}
              letter={option.key}
              text={option.text}
              state={optionState(option.key)}
              multi={question.type === 'multiple'}
              disabled={revealed}
              onTap={() => handleSelect(option.key)}
            />
          ))}
        </View>

        {revealed ? (
          <View className={`quiz__result ${records.find((item) => item.question_id === question.id)?.is_correct ? 'quiz__result--ok' : 'quiz__result--bad'}`}>
            <View className='quiz__result-head'>
              <Text className='quiz__result-status'>
                {records.find((item) => item.question_id === question.id)?.is_correct ? '✓ 回答正确' : '✕ 回答错误'}
              </Text>
              <Text className='quiz__result-answer'>正确答案：{question.answer.join('、')}</Text>
            </View>

            <View className='quiz__explain-head' onClick={() => setExplainOpen(!explainOpen)}>
              <Text className='quiz__explain-label'>解析</Text>
              <Text className='quiz__explain-toggle'>{explainOpen ? '收起' : '展开'}</Text>
            </View>
            {explainOpen ? <Text className='quiz__explain-text'>{question.explanation}</Text> : null}
            <AiBadge text='解析由 AI 生成' />
          </View>
        ) : null}
      </View>

      <View className='quiz__footer'>
        {!revealed ? (
          <Button
            className={`btn-primary ${selected.length === 0 ? 'btn-primary--disabled' : ''}`}
            onClick={handleConfirm}
          >
            确认答案
          </Button>
        ) : (
          <Button className='btn-primary' onClick={handleNext}>
            {isLast ? (submitting ? '正在生成报告…' : '生成复盘报告') : '下一题'}
          </Button>
        )}
        <Text className='quiz__footer-hint'>
          {revealed ? '答案已锁定，不能修改' : `已答 ${answeredCount} 题 · 答对 +20 XP，答错 +5 XP`}
        </Text>
      </View>
    </View>
  )
}
