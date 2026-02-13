<template>
  <div class="news-page">
    <section class="page-header">
      <div class="container">
        <h1>新闻动态</h1>
        <p>了解我们的最新动态</p>
      </div>
    </section>

    <section class="news-content">
      <div class="container">
        <div class="news-list">
          <el-card v-for="item in news" :key="item.id" class="news-card" shadow="hover">
            <div class="news-item">
              <div class="news-date">
                <span class="day">{{ item.date.split('-')[2] }}</span>
                <span class="month">{{ item.date.split('-')[1] }}月</span>
              </div>
              <div class="news-info">
                <span class="category">{{ item.category }}</span>
                <h3>{{ item.title }}</h3>
                <el-button type="primary" text>查看详情</el-button>
              </div>
            </div>
          </el-card>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getHomeData } from '@/api'

const news = ref<any[]>([])

onMounted(async () => {
  const res = await getHomeData()
  news.value = res.data.news
})
</script>

<style lang="scss" scoped>
.news-page {
  background: $bg-color-page;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 80px 20px;
}

.page-header {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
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

.news-list {
  max-width: 800px;
  margin: 0 auto;
}

.news-card {
  margin-bottom: 16px;
  border-radius: 8px;

  .news-item {
    display: flex;
    gap: 24px;
    align-items: center;

    @media (max-width: $breakpoint-sm) {
      flex-direction: column;
      text-align: center;
    }

    .news-date {
      min-width: 80px;
      text-align: center;
      padding: 16px;
      background: $bg-color-page;
      border-radius: 8px;

      .day {
        display: block;
        font-size: 28px;
        font-weight: 700;
        color: $primary-color;
      }

      .month {
        font-size: 14px;
        color: $text-secondary;
      }
    }

    .news-info {
      flex: 1;

      .category {
        display: inline-block;
        padding: 4px 12px;
        background: rgba(64, 158, 255, 0.1);
        color: $primary-color;
        font-size: 12px;
        border-radius: 4px;
        margin-bottom: 8px;
      }

      h3 {
        font-size: 18px;
        margin-bottom: 12px;
        color: $text-primary;
      }
    }
  }
}
</style>
