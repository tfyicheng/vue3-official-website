import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useAppStore = defineStore('app', () => {
  // 侧边栏展开状态
  const sidebarOpened = ref(true)

  // 语言
  const locale = ref(localStorage.getItem('locale') || 'zh-CN')

  // 主题
  const theme = ref(localStorage.getItem('theme') || 'light')

  // 设备类型
  const device = ref('desktop')

  // 侧边栏展开状态
  const sidebarActive = computed(() => sidebarOpened.value)

  // 设置侧边栏展开状态
  function setSidebarOpened(opened: boolean) {
    sidebarOpened.value = opened
    localStorage.setItem('sidebarOpened', opened ? '1' : '0')
  }

  // 切换侧边栏
  function toggleSidebar() {
    sidebarOpened.value = !sidebarOpened.value
    setSidebarOpened(sidebarOpened.value)
  }

  // 设置语言
  function setLocale(newLocale: string) {
    locale.value = newLocale
    localStorage.setItem('locale', newLocale)
  }

  // 设置主题
  function setTheme(newTheme: string) {
    theme.value = newTheme
    localStorage.setItem('theme', newTheme)
    document.documentElement.setAttribute('data-theme', newTheme)
  }

  // 设置设备类型
  function setDevice(newDevice: string) {
    device.value = newDevice
  }

  // 初始化设备检测
  function initDevice() {
    const width = document.documentElement.clientWidth
    if (width < 992) {
      device.value = 'mobile'
      sidebarOpened.value = false
    } else {
      device.value = 'desktop'
      sidebarOpened.value = true
    }
  }

  return {
    sidebarOpened,
    locale,
    theme,
    device,
    sidebarActive,
    setSidebarOpened,
    toggleSidebar,
    setLocale,
    setTheme,
    setDevice,
    initDevice
  }
})
