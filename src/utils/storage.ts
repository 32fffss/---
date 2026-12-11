import Taro from '@tarojs/taro'

export function readStorage<T>(key: string, fallback: T): T {
  try {
    const value = Taro.getStorageSync(key)
    if (value === '' || value === null || value === undefined) return fallback
    return value as T
  } catch (error) {
    return fallback
  }
}

export function writeStorage(key: string, value: unknown): void {
  try {
    Taro.setStorageSync(key, value)
  } catch (error) {
    // 存储失败不阻断主流程，例如空间不足或隐私模式
  }
}

export function removeStorage(key: string): void {
  try {
    Taro.removeStorageSync(key)
  } catch (error) {
    // ignore
  }
}
