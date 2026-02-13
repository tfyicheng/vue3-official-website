<template>
  <div class="not-found">
    <div class="content">
      <h1 class="error-code">404</h1>
      <h2 class="error-title">{{ t('error.404.title') }}</h2>
      <p class="error-description">{{ t('error.404.description') }}</p>
      <el-button type="primary" size="large" @click="goHome">{{ t('error.404.backHome') }}</el-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'

const router = useRouter()
const { t } = useI18n()

const goHome = () => {
  router.push('/home')
}
</script>

<style lang="scss" scoped>
.not-found {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.content {
  text-align: center;
  color: #fff;

  .error-code {
    font-size: 120px;
    font-weight: 700;
    margin-bottom: 16px;
    text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.2);
  }

  .error-title {
    font-size: 32px;
    font-weight: 600;
    margin-bottom: 12px;
  }

  .error-description {
    font-size: 16px;
    opacity: 0.9;
    margin-bottom: 32px;
  }
}
</style>
