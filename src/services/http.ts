import Taro from '@tarojs/taro'

import { KEY } from '../utils/keys'
import { readStorage, removeStorage } from '../utils/storage'

interface ApiResponse<T> {
  code: number
  message: string
  data: T
}

interface RequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE'
  data?: unknown
  timeout?: number
}

/**
 * 统一请求层：注入 token、解包 code/message/data、处理 401。
 * 真实后端接入后，页面层无需感知这些细节。
 */
export async function request<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const token = readStorage<string>(KEY.token, '')
  const header: Record<string, string> = { 'Content-Type': 'application/json' }
  if (token) header.Authorization = `Bearer ${token}`

  const response = await Taro.request({
    url: `${API_BASE_URL}${path}`,
    method: options.method || 'GET',
    data: options.data as Record<string, unknown> | undefined,
    header,
    timeout: options.timeout || 15000,
  })

  const body = response.data as ApiResponse<T>
  if (!body || typeof body.code !== 'number') {
    throw new Error('接口返回格式异常')
  }
  if (body.code === 4010) {
    removeStorage(KEY.token)
    throw new Error('登录已过期，请重新进入')
  }
  if (body.code !== 0) {
    throw new Error(body.message || '请求失败')
  }
  return body.data
}
