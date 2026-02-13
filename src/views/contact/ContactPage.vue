<template>
  <div class="contact-page">
    <section class="page-header">
      <div class="container">
        <h1>联系我们</h1>
        <p>随时为您提供咨询服务</p>
      </div>
    </section>

    <section class="contact-content">
      <div class="container">
        <div class="contact-grid">
          <div class="contact-info">
            <h2>联系方式</h2>
            <div class="info-item">
              <el-icon><Phone /></el-icon>
              <span>400-888-8888</span>
            </div>
            <div class="info-item">
              <el-icon><Message /></el-icon>
              <span>info@example.com</span>
            </div>
            <div class="info-item">
              <el-icon><Location /></el-icon>
              <span>北京市朝阳区科技园区</span>
            </div>
          </div>

          <div class="contact-form">
            <el-form :model="form" label-width="80px">
              <el-form-item label="姓名">
                <el-input v-model="form.name" placeholder="请输入您的姓名" />
              </el-form-item>
              <el-form-item label="邮箱">
                <el-input v-model="form.email" placeholder="请输入您的邮箱" />
              </el-form-item>
              <el-form-item label="留言">
                <el-input v-model="form.message" type="textarea" :rows="4" placeholder="请输入您的留言" />
              </el-form-item>
              <el-form-item>
                <el-button type="primary" @click="submitForm">提交</el-button>
              </el-form-item>
            </el-form>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import { ElMessage } from 'element-plus'
import { Phone, Message, Location } from '@element-plus/icons-vue'

const form = reactive({
  name: '',
  email: '',
  message: ''
})

const submitForm = () => {
  ElMessage.success('提交成功！我们会尽快与您联系。')
  form.name = ''
  form.email = ''
  form.message = ''
}
</script>

<style lang="scss" scoped>
.contact-page {
  background: $bg-color-page;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 80px 20px;
}

.page-header {
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  color: #fff;
  padding: 80px 0;
  text-align: center;

  h1 {
    font-size: 36px;
    font-weight: 700;
    margin-bottom: 12px;
  }

  p {
    font-size: 16px;
    opacity: 0.9;
  }
}

.contact-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 48px;

  @media (max-width: $breakpoint-md) {
    grid-template-columns: 1fr;
  }
}

.contact-info {
  h2 {
    font-size: 24px;
    margin-bottom: 24px;
    color: $text-primary;
  }

  .info-item {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 20px;
    font-size: 16px;
    color: $text-regular;

    .el-icon {
      font-size: 20px;
      color: $primary-color;
    }
  }
}

.contact-form {
  background: #fff;
  padding: 32px;
  border-radius: 8px;
}
</style>
