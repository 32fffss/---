import { Text, View } from '@tarojs/components'

interface AiBadgeProps {
  text?: string
}

export function AiBadge({ text = '内容由 AI 生成，仅供学习参考' }: AiBadgeProps) {
  return (
    <View className='ai-badge'>
      <Text>✦</Text>
      <Text>{text}</Text>
    </View>
  )
}
