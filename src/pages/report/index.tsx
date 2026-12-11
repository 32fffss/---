import { useEffect, useState } from 'react'
import { Button, Text, View } from '@tarojs/components'
import Taro, { useRouter, useShareAppMessage } from '@tarojs/taro'

import { AiBadge } from '../../components/AiBadge'
import { EmptyState } from '../../components/EmptyState'
import { ProgressBar } from '../../components/ProgressBar'
import { getReport } from '../../services/report'
import type { Report } from '../../types/report'
import { accuracyComment, formatDateTime } from '../../utils/format'

import './index.scss'

export default function ReportPage() {
  const router = useRouter()
  const quizId = router.params.quizId || ''
  const [report, setReport] = useState<Report | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let alive = true
    getReport(quizId)
      .then((data) => {
        if (!alive) return
        setReport(data)
        setLoading(false)
      })
      .catch(() => {
        if (alive) setLoading(false)
      })
    return () => {
      alive = false
    }
  }, [quizId])

  useShareAppMessage(() => ({
    title: report
      ? `我在「${report.quiz_title}」答对 ${report.correct_count}/${report.total_count}，来挑战`
      : 'AI 闯关学习：一句话生成一套关卡',
    path: `/pages/report/index?quizId=${quizId}`,
  }))

  const goHome = () => {
    Taro.reLaunch({ url: '/pages/index/index' })
  }

  const goProfile = () => {
    Taro.navigateTo({ url: '/pages/profile/index' })
  }

  if (loading) {
    return (
      <View className='report'>
        <View className='report__loading'>正在加载报告…</View>
      </View>
    )
  }

  if (!report) {
    return (
      <View className='report'>
        <EmptyState
          title='报告不存在'
          desc='可能已过期或链接不完整，重新闯一关试试'
          actionText='回到首页'
          onAction={goHome}
        />
      </View>
    )
  }

  return (
    <View className='report'>
      <View className='report__hero'>
        <Text className='report__hero-label'>本次掌握度</Text>
        <View className='report__score-row'>
          <Text className='report__score'>{report.accuracy}</Text>
          <Text className='report__score-unit'>%</Text>
        </View>
        <Text className='report__comment'>{accuracyComment(report.accuracy)}</Text>
        <View className='report__hero-bar'>
          <ProgressBar value={report.accuracy} tone={report.accuracy >= 70 ? 'success' : 'primary'} />
        </View>
        <View className='report__hero-meta'>
          <Text>答对 {report.correct_count}/{report.total_count} 题</Text>
          <Text>XP +{report.xp_earned}</Text>
        </View>
      </View>

      <View className='card report__section'>
        <Text className='section-title'>三句话总结</Text>
        <View className='report__summary'>
          {report.three_line_summary.map((line, index) => (
            <View className='report__summary-item' key={line}>
              <Text className='report__summary-index'>{index + 1}</Text>
              <Text className='report__summary-text'>{line}</Text>
            </View>
          ))}
        </View>
      </View>

      {report.mastered_points.length > 0 || report.weak_points.length > 0 ? (
        <View className='card report__section'>
          <Text className='section-title'>知识点分布</Text>
          {report.mastered_points.length > 0 ? (
            <View className='report__point-group'>
              <Text className='report__point-label'>已掌握</Text>
              <View className='report__chips'>
                {report.mastered_points.map((point) => (
                  <Text className='report__chip report__chip--ok' key={point}>
                    {point}
                  </Text>
                ))}
              </View>
            </View>
          ) : null}
          {report.weak_points.length > 0 ? (
            <View className='report__point-group'>
              <Text className='report__point-label'>待巩固</Text>
              <View className='report__chips'>
                {report.weak_points.map((point) => (
                  <Text className='report__chip report__chip--weak' key={point}>
                    {point}
                  </Text>
                ))}
              </View>
            </View>
          ) : null}
        </View>
      ) : null}

      {report.advice.length > 0 ? (
        <View className='card report__section'>
          <Text className='section-title'>学习建议</Text>
          <View className='report__advice'>
            {report.advice.map((item) => (
              <View className='report__advice-item' key={item}>
                <Text className='report__advice-dot'>•</Text>
                <Text className='report__advice-text'>{item}</Text>
              </View>
            ))}
          </View>
        </View>
      ) : null}

      <View className='report__quote'>
        <Text>“{report.share_quote}”</Text>
      </View>

      <View className='report__meta'>
        <Text className='muted'>{report.quiz_title}</Text>
        <Text className='muted'>{formatDateTime(report.created_at)}</Text>
      </View>

      <View className='report__actions'>
        <Button className='btn-primary' openType='share'>
          分享给好友
        </Button>
        <View className='report__actions-row'>
          <Button className='btn-ghost report__action-half' onClick={goHome}>
            再来一关
          </Button>
          <Button className='btn-ghost report__action-half' onClick={goProfile}>
            我的记录
          </Button>
        </View>
      </View>

      <View className='report__footnote'>
        <AiBadge text='报告由 AI 生成，仅供学习参考' />
      </View>
    </View>
  )
}
