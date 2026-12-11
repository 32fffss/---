import { View } from '@tarojs/components'

import './ProgressBar.scss'

interface ProgressBarProps {
  value: number
  tone?: 'primary' | 'success'
}

export function ProgressBar({ value, tone = 'primary' }: ProgressBarProps) {
  const width = Math.max(0, Math.min(100, value))
  return (
    <View className='progress'>
      <View className={`progress__bar progress__bar--${tone}`} style={{ width: `${width}%` }} />
    </View>
  )
}
