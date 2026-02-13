<template>
  <router-view />
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useAppStore } from '@/store/app'

const appStore = useAppStore()

onMounted(() => {
  appStore.initDevice()
  window.addEventListener('resize', () => {
    appStore.initDevice()
  })
})
</script>

<style lang="scss">
// 全局Element Plus定制
.el-button--primary {
  --el-button-bg-color: #409eff;
  --el-button-border-color: #409eff;
  --el-button-hover-bg-color: #66b1ff;
  --el-button-hover-border-color: #66b1ff;
}
</style>
