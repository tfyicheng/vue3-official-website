<template>
  <div class="home-page">
    <!-- 轮播图 -->
    <section class="hero-section">
      <el-carousel :interval="5000" arrow="always" height="500px" indicator-position="outside">
        <el-carousel-item v-for="banner in banners" :key="banner.id">
          <div class="banner" :style="{ backgroundImage: `url(${banner.image})` }">
            <div class="banner-content">
              <h1>{{ banner.title }}</h1>
              <p>{{ banner.subtitle }}</p>
              <el-button type="primary" size="large">{{ t('home.ctaButton') }}</el-button>
            </div>
          </div>
        </el-carousel-item>
      </el-carousel>
    </section>

    <!-- 特性 -->
    <section class="features-section">
      <div class="container">
        <h2 class="section-title">{{ t('home.featuresTitle') }}</h2>
        <div class="features-grid">
          <div v-for="feature in features" :key="feature.id" class="feature-card">
            <el-icon :size="48" class="feature-icon">
              <component :is="feature.icon" />
            </el-icon>
            <h3>{{ feature.title }}</h3>
            <p>{{ feature.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 产品 -->
    <section class="products-section">
      <div class="container">
        <h2 class="section-title">{{ t('home.productsTitle') }}</h2>
        <div class="products-grid">
          <el-card v-for="product in products" :key="product.id" class="product-card" shadow="hover">
            <img :src="product.image" :alt="product.name" />
            <h3>{{ product.name }}</h3>
            <p>{{ product.description }}</p>
            <span class="price">{{ product.price }}</span>
          </el-card>
        </div>
      </div>
    </section>

    <!-- 新闻 -->
    <section class="news-section">
      <div class="container">
        <h2 class="section-title">{{ t('home.newsTitle') }}</h2>
        <div class="news-list">
          <el-card v-for="item in news" :key="item.id" class="news-card" shadow="hover">
            <div class="news-content">
              <span class="news-category">{{ item.category }}</span>
              <h3>{{ item.title }}</h3>
              <span class="news-date">{{ item.date }}</span>
            </div>
          </el-card>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { Aim, Timer, Medal, Service } from '@element-plus/icons-vue'
import { getHomeData } from '@/api'

const { t } = useI18n()

const banners = ref<any[]>([])
const features = ref<any[]>([])
const products = ref<any[]>([])
const news = ref<any[]>([])

onMounted(async () => {
  const res = await getHomeData()
  banners.value = res.data.banner
  features.value = res.data.features
  products.value = res.data.products
  news.value = res.data.news
})
</script>

<style lang="scss" scoped>
.home-page {
  background: $bg-color-page;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 80px 20px;
}

.section-title {
  text-align: center;
  font-size: 32px;
  font-weight: 600;
  margin-bottom: 48px;
  color: $text-primary;
}

.hero-section {
  .banner {
    height: 100%;
    background-size: cover;
    background-position: center;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;

    &::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.4);
    }

    .banner-content {
      position: relative;
      z-index: 1;
      text-align: center;
      color: #fff;

      h1 {
        font-size: 48px;
        font-weight: 700;
        margin-bottom: 16px;
      }

      p {
        font-size: 20px;
        margin-bottom: 32px;
        opacity: 0.9;
      }
    }
  }
}

.features-section {
  background: #fff;

  .features-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 32px;

    @media (max-width: $breakpoint-md) {
      grid-template-columns: repeat(2, 1fr);
    }

    @media (max-width: $breakpoint-sm) {
      grid-template-columns: 1fr;
    }
  }

  .feature-card {
    text-align: center;
    padding: 32px;
    border-radius: 8px;
    transition: all 0.3s ease;

    &:hover {
      background: $bg-color-page;
      transform: translateY(-4px);
    }

    .feature-icon {
      color: $primary-color;
      margin-bottom: 16px;
    }

    h3 {
      font-size: 18px;
      margin-bottom: 12px;
      color: $text-primary;
    }

    p {
      color: $text-secondary;
      font-size: 14px;
      line-height: 1.6;
    }
  }
}

.products-section {
  .products-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 24px;

    @media (max-width: $breakpoint-md) {
      grid-template-columns: repeat(2, 1fr);
    }

    @media (max-width: $breakpoint-sm) {
      grid-template-columns: 1fr;
    }
  }

  .product-card {
    border-radius: 8px;
    overflow: hidden;
    cursor: pointer;
    transition: all 0.3s ease;

    &:hover {
      transform: translateY(-4px);
    }

    img {
      width: 100%;
      height: 200px;
      object-fit: cover;
    }

    :deep(.el-card__body) {
      padding: 16px;
    }

    h3 {
      font-size: 16px;
      margin-bottom: 8px;
      color: $text-primary;
    }

    p {
      color: $text-secondary;
      font-size: 13px;
      margin-bottom: 12px;
      line-height: 1.5;
    }

    .price {
      color: $danger-color;
      font-size: 16px;
      font-weight: 600;
    }
  }
}

.news-section {
  background: #fff;

  .news-list {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 24px;

    @media (max-width: $breakpoint-md) {
      grid-template-columns: repeat(2, 1fr);
    }

    @media (max-width: $breakpoint-sm) {
      grid-template-columns: 1fr;
    }
  }

  .news-card {
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.3s ease;

    &:hover {
      transform: translateY(-4px);
    }

    .news-content {
      .news-category {
        display: inline-block;
        padding: 4px 12px;
        background: rgba(64, 158, 255, 0.1);
        color: $primary-color;
        font-size: 12px;
        border-radius: 4px;
        margin-bottom: 12px;
      }

      h3 {
        font-size: 16px;
        margin-bottom: 12px;
        color: $text-primary;
        line-height: 1.5;
      }

      .news-date {
        color: $text-placeholder;
        font-size: 13px;
      }
    }
  }
}
</style>
