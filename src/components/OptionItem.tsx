import { Text, View } from '@tarojs/components'

import './OptionItem.scss'

export type OptionState = 'idle' | 'selected' | 'correct' | 'wrong' | 'missed'

interface OptionItemProps {
  letter: string
  text: string
  state: OptionState
  multi?: boolean
  disabled?: boolean
  onTap?: () => void
}

const MARK: Record<OptionState, string> = {
  idle: '',
  selected: '',
  correct: '✓',
  wrong: '✕',
  missed: '✓',
}

export function OptionItem({ letter, text, state, multi = false, disabled = false, onTap }: OptionItemProps) {
  const className = [
    'option',
    `option--${state}`,
    multi ? 'option--multi' : 'option--single',
    disabled ? 'option--disabled' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <View className={className} onClick={disabled ? undefined : onTap}>
      <View className='option__letter'>
        <Text>{letter}</Text>
      </View>
      <Text className='option__text'>{text}</Text>
      <View className='option__mark'>
        {MARK[state] ? <Text>{MARK[state]}</Text> : <View className='option__dot' />}
      </View>
    </View>
  )
}
