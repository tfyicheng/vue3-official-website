import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { User } from '@/types'

export const useUserStore = defineStore('user', () => {
  // 用户信息
  const userInfo = ref<User | null>(null)

  // token
  const token = ref(localStorage.getItem('access_token') || '')

  // 角色
  const roles = ref<string[]>([])

  // 设置用户信息
  function setUserInfo(info: User) {
    userInfo.value = info
  }

  // 设置token
  function setToken(newToken: string) {
    token.value = newToken
    localStorage.setItem('access_token', newToken)
  }

  // 设置角色
  function setRoles(newRoles: string[]) {
    roles.value = newRoles
  }

  // 登出
  function logout() {
    userInfo.value = null
    token.value = ''
    roles.value = []
    localStorage.removeItem('access_token')
    localStorage.removeItem('refresh_token')
  }

  // 获取用户信息（模拟）
  async function getUserInfo() {
    // 模拟接口调用
    return new Promise<void>((resolve) => {
      setTimeout(() => {
        userInfo.value = {
          id: 1,
          username: 'admin',
          nickname: '管理员',
          email: 'admin@example.com',
          avatar: 'https://picsum.photos/200/200?random=1',
          role: 'admin',
          status: 1,
          createTime: '2024-01-01 00:00:00'
        }
        roles.value = ['admin']
        resolve()
      }, 300)
    })
  }

  return {
    userInfo,
    token,
    roles,
    setUserInfo,
    setToken,
    setRoles,
    logout,
    getUserInfo
  }
})
