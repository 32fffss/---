import { useEffect, useRef, useState } from 'react'
import { Button, Switch, Text, Textarea, View } from '@tarojs/components'
import Taro from '@tarojs/taro'

import { AiBadge } from '../../components/AiBadge'
import { ProgressBar } from '../../components/ProgressBar'
import { createQuizTask, getQuizTask } from '../../services/quiz'

import './index.scss'

const COUNT_OPTIONS = [5, 8, 10]
const PRESETS = ['RAG 是什么', '微信小程序生命周期', 'HTTP 缓存机制', 'JavaScript 事件循环']

const STAGE_TEXT: Record<string, string> = {
  searching: '正在检索最新资料…',
  generating: '正在生成题目…',
  validating: '正在校验内容…',
  saving: '正在保存关卡…',
}

export default function IndexPage() {
  const [topic, setTopic] = useState('')
  const [count, setCount] = useState(5)
  const [useSearch, setUseSearch] = useState(true)
  const [generating, setGenerating] = useState(false)
  const [progress, setProgress] = useState(0)
  const [stage, setStage] = useState('')
  const [error, setError] = useState('')

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const mountedRef = useRef(true)

  const stopPolling = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current)
      timerRef.current = null
    }
  }

  useEffect(() => {
    mountedRef.current = true
    return () => {
      mountedRef.current = false
      stopPolling()
    }
  }, [])

  const resetGenerating = () => {
    stopPolling()
    setGenerating(false)
    setProgress(0)
    setStage('')
  }

  const handleFail = (message: string) => {
    stopPolling()
    setGenerating(false)
    setProgress(0)
    setStage('')
    setError(message)
  }

  const poll = (taskId: string) => {
    let attempts = 0
    timerRef.current = setInterval(async () => {
      attempts += 1
      try {
        const task = await getQuizTask(taskId)
        if (!mountedRef.current) return
        setProgress(task.progress)
        setStage(task.stage || '')

        if (task.status === 'succeeded' && task.quiz_id) {
          stopPolling()
          setProgress(100)
          setGenerating(false)
          Taro.navigateTo({ url: `/pages/quiz/index?quizId=${task.quiz_id}` })
          return
        }
        if (task.status === 'failed' || task.status === 'timeout') {
          handleFail(task.error?.message || '生成失败，请重试')
          return
        }
        if (attempts >= 150) {
          handleFail('生成超时，请稍后重试')
        }
      } catch (err) {
        if (attempts >= 3) {
          handleFail(err instanceof Error ? err.message : '网络异常，请重试')
        }
      }
    }, 600)
  }

  const handleStart = async () => {
    const trimmed = topic.trim()
    if (trimmed.length < 5) {
      Taro.showToast({ title: '至少输入 5 个字', icon: 'none' })
      return
    }
    setError('')
    setGenerating(true)
    setProgress(6)
    setStage('searching')
    try {
      const { task_id } = await createQuizTask(trimmed, count, useSearch)
      poll(task_id)
    } catch (err) {
      handleFail(err instanceof Error ? err.message : '生成失败，请重试')
    }
  }

  const openProfile = () => {
    Taro.navigateTo({ url: '/pages/profile/index' })
  }

  return (
    <View className='home'>
      <View className='home__hero'>
        <View className='home__topbar'>
          <Text className='home__brand'>AI 闯关学习</Text>
          <View className='home__profile' onClick={openProfile}>
            <Text>我的</Text>
          </View>
        </View>
        <Text className='home__title'>想到什么，就学什么</Text>
        <Text className='home__subtitle'>一句话生成一套关卡，答完给你一份复盘</Text>
      </View>

      <View className='card home__input-card'>
        <Textarea
          className='home__textarea'
          placeholder='例如：我想搞懂 RAG 和传统搜索的区别'
          placeholderClass='home__placeholder'
          maxlength={2000}
          value={topic}
          onInput={(event) => setTopic(event.detail.value)}
        />
        <View className='home__counter'>
          <Text className='muted'>{topic.length}/2000</Text>
        </View>

        <View className='home__presets'>
          {PRESETS.map((item) => (
            <View key={item} className='home__preset' onClick={() => setTopic(item)}>
              <Text>{item}</Text>
            </View>
          ))}
        </View>
      </View>

      <View className='card home__setting-card'>
        <View className='home__row'>
          <Text className='home__row-label'>题目数量</Text>
          <View className='home__segmented'>
            {COUNT_OPTIONS.map((value) => (
              <View
                key={value}
                className={`home__segment ${count === value ? 'home__segment--active' : ''}`}
                onClick={() => setCount(value)}
              >
                <Text>{value} 题</Text>
              </View>
            ))}
          </View>
        </View>
        <View className='home__divider' />
        <View className='home__row'>
          <View>
            <Text className='home__row-label'>联网检索</Text>
            <Text className='home__row-hint'>时效性主题建议开启</Text>
          </View>
          <Switch checked={useSearch} color='#5b5bd6' onChange={(event) => setUseSearch(event.detail.value)} />
        </View>
      </View>

      {error ? (
        <View className='home__error'>
          <Text>{error}</Text>
          <Text className='home__error-retry' onClick={handleStart}>
            重试
          </Text>
        </View>
      ) : null}

      <Button
        className={`btn-primary home__start ${topic.trim().length < 5 ? 'btn-primary--disabled' : ''}`}
        onClick={handleStart}
        disabled={generating}
      >
        {generating ? '生成中…' : '开始闯关'}
      </Button>

      <View className='home__footnote'>
        <AiBadge />
      </View>

      {generating ? (
        <View className='home__mask'>
          <View className='home__dialog'>
            <Text className='home__dialog-title'>{STAGE_TEXT[stage] || '正在准备…'}</Text>
            <Text className='home__dialog-hint'>通常需要 20–60 秒，请勿关闭页面</Text>
            <View className='home__dialog-progress'>
              <ProgressBar value={progress} />
            </View>
            <Text className='home__dialog-percent'>{progress}%</Text>
            <Button className='btn-ghost home__dialog-cancel' onClick={resetGenerating}>
              取消
            </Button>
          </View>
        </View>
      ) : null}
    </View>
  )
}
