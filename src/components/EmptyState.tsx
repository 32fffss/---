import { Button, Text, View } from '@tarojs/components'

import './EmptyState.scss'

interface EmptyStateProps {
  title: string
  desc?: string
  actionText?: string
  onAction?: () => void
}

export function EmptyState({ title, desc, actionText, onAction }: EmptyStateProps) {
  return (
    <View className='empty'>
      <View className='empty__icon'>
        <Text>◌</Text>
      </View>
      <Text className='empty__title'>{title}</Text>
      {desc ? <Text className='empty__desc'>{desc}</Text> : null}
      {actionText ? (
        <Button className='btn-ghost empty__action' onClick={onAction}>
          {actionText}
        </Button>
      ) : null}
    </View>
  )
}
