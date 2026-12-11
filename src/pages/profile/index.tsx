import { useState } from 'react'
import { Button, Text, View } from '@tarojs/components'
import Taro, { useDidShow } from '@tarojs/taro'

import { EmptyState } from '../../components/EmptyState'
import { ProgressBar } from '../../components/ProgressBar'
import { clearMockData } from '../../services/mock'
import { getHistory, getProfile } from '../../services/user'
import type { HistoryItem, UserProfile } from '../../types/report'
import { formatDateTime, levelOf } from '../../utils/format'

import './index.scss'

export default function ProfilePage() {
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [history, setHistory] = useState<HistoryItem[]>([])
  const [loading, setLoading] = useState(true)

  const load = async () => {
    try {
      const [nextProfile, nextHistory] = await Promise.all([getProfile(), getHistory()])
      setProfile(nextProfile)
      setHistory(nextHistory)
    } catch (error) {
      Taro.showToast({ title: '加载失败，请重试', icon: 'none' })
    } finally {
      setLoading(false)
    }
  }

  useDidShow(() => {
    load()
  })

  const goHome = () => {
    Taro.reLaunch({ url: '/pages/index/index' })
  }

  const openReport = (quizId: string) => {
    Taro.navigateTo({ url: `/pages/report/index?quizId=${quizId}` })
  }

  const handleClear = () => {
    Taro.showModal({
      title: '清空本地记录？',
      content: '仅清空当前设备的 Mock 数据，操作不可恢复。',
      confirmText: '清空',
      confirmColor: '#e5484d',
      success: (res) => {
        if (!res.confirm) return
        clearMockData()
        load()
        Taro.showToast({ title: '已清空', icon: 'none' })
      },
    })
  }

  const xp = profile?.xp || 0
  const levelInfo = levelOf(xp)

  return (
    <View className='profile'>
      <View className='profile__hero'>
        <View className='profile__avatar'>
          <Text>学</Text>
        </View>
        <View className='profile__identity'>
          <Text className='profile__name'>{profile?.nickname || '学习者'}</Text>
          <Text className='profile__level'>Lv.{levelInfo.level} · 继续闯关升级</Text>
        </View>
      </View>

      <View className='card profile__level-card'>
        <View className='profile__level-row'>
          <Text className='profile__level-label'>距离 Lv.{levelInfo.level + 1}</Text>
          <Text className='profile__level-xp'>
            {levelInfo.current} / {levelInfo.next} XP
          </Text>
        </View>
        <ProgressBar value={(levelInfo.current / levelInfo.next) * 100} />
      </View>

      <View className='profile__stats'>
        <View className='profile__stat'>
          <Text className='profile__stat-value'>{profile?.finished_count || 0}</Text>
          <Text className='profile__stat-label'>完成关卡</Text>
        </View>
        <View className='profile__stat'>
          <Text className='profile__stat-value'>{profile?.avg_accuracy || 0}%</Text>
          <Text className='profile__stat-label'>平均正确率</Text>
        </View>
        <View className='profile__stat'>
          <Text className='profile__stat-value'>{xp}</Text>
          <Text className='profile__stat-label'>累计 XP</Text>
        </View>
      </View>

      <View className='profile__list-head'>
        <Text className='section-title'>闯关记录</Text>
        {USE_MOCK && history.length > 0 ? (
          <Text className='profile__clear' onClick={handleClear}>
            清空
          </Text>
        ) : null}
      </View>

      {loading ? <View className='profile__loading'>正在加载…</View> : null}

      {!loading && history.length === 0 ? (
        <EmptyState
          title='还没有闯关记录'
          desc='完成一关后会在这里留下报告，方便随时回看'
          actionText='去闯一关'
          onAction={goHome}
        />
      ) : null}

      {history.map((item) => (
        <View className='profile__card' key={item.quiz_id} onClick={() => openReport(item.quiz_id)}>
          <View className='profile__card-main'>
            <Text className='profile__card-title'>{item.title}</Text>
            <Text className='profile__card-meta'>
              {item.question_count} 题 · {formatDateTime(item.finished_at)}
            </Text>
          </View>
          <View className='profile__card-score'>
            <Text className='profile__card-accuracy'>{item.accuracy}%</Text>
            <Text className='profile__card-arrow'>›</Text>
          </View>
        </View>
      ))}

      {USE_MOCK ? (
        <Text className='profile__notice'>当前为本地示例数据，接入后端后自动同步账号记录</Text>
      ) : null}

      <Button className='btn-ghost profile__back' onClick={goHome}>
        回到首页
      </Button>
    </View>
  )
}
