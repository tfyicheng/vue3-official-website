<template>
  <div class="about-page">
    <!-- 头部 -->
    <section class="about-hero">
      <div class="container">
        <h1>{{ t('about.title') }}</h1>
        <p>{{ t('about.subtitle') }}</p>
      </div>
    </section>

    <!-- 公司简介 -->
    <section class="about-intro">
      <div class="container">
        <div class="intro-content">
          <h2>{{ aboutData?.companyName }}</h2>
          <p>{{ aboutData?.description }}</p>
        </div>
      </div>
    </section>

    <!-- 发展历程 -->
    <section class="about-history">
      <div class="container">
        <h2 class="section-title">{{ t('about.history') }}</h2>
        <div class="timeline">
          <div v-for="(item, index) in aboutData?.history" :key="index" class="timeline-item">
            <div class="timeline-year">{{ item.year }}</div>
            <div class="timeline-content">{{ item.event }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- 团队 -->
    <section class="about-team">
      <div class="container">
        <h2 class="section-title">{{ t('about.team') }}</h2>
        <div class="team-grid">
          <div v-for="member in aboutData?.team" :key="member.id" class="team-member">
            <img :src="member.avatar" :alt="member.name" />
            <h3>{{ member.name }}</h3>
            <p>{{ member.position }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 荣誉 -->
    <section class="about-honor">
      <div class="container">
        <h2 class="section-title">{{ t('about.honor') }}</h2>
        <div class="honor-grid">
          <div v-for="honor in aboutData?.honor" :key="honor.id" class="honor-item">
            <span class="honor-year">{{ honor.year }}</span>
            <span class="honor-name">{{ honor.name }}</span>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { getAboutData } from '@/api'

const { t } = useI18n()

const aboutData = ref<any>(null)

onMounted(async () => {
  const res = await getAboutData()
  aboutData.value = res.data
})
</script>

<style lang="scss" scoped>
.about-page {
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
}

.about-hero {
  background: linear-gradient(135deg, $primary-color 0%, #67c23a 100%);
  color: #fff;
  padding: 100px 0;
  text-align: center;

  h1 {
    font-size: 42px;
    font-weight: 700;
    margin-bottom: 16px;
  }

  p {
    font-size: 18px;
    opacity: 0.9;
  }
}

.about-intro {
  background: #fff;

  .intro-content {
    max-width: 800px;
    margin: 0 auto;
    text-align: center;

    h2 {
      font-size: 28px;
      margin-bottom: 24px;
      color: $text-primary;
    }

    p {
      font-size: 16px;
      line-height: 1.8;
      color: $text-regular;
    }
  }
}

.about-history {
  .timeline {
    position: relative;
    max-width: 800px;
    margin: 0 auto;

    &::before {
      content: '';
      position: absolute;
      left: 50%;
      transform: translateX(-50%);
      width: 2px;
      height: 100%;
      background: $border-color;
    }

    .timeline-item {
      display: flex;
      justify-content: flex-end;
      padding-right: calc(50% + 30px);
      margin-bottom: 40px;
      position: relative;

      &::after {
        content: '';
        position: absolute;
        right: calc(50% - 6px);
        top: 0;
        width: 12px;
        height: 12px;
        background: $primary-color;
        border-radius: 50%;
      }

      .timeline-year {
        font-size: 20px;
        font-weight: 600;
        color: $primary-color;
      }

      .timeline-content {
        position: absolute;
        left: calc(50% + 30px);
        top: 0;
        font-size: 14px;
        color: $text-regular;
      }
    }
  }
}

.about-team {
  background: #fff;

  .team-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 32px;

    @media (max-width: $breakpoint-md) {
      grid-template-columns: repeat(2, 1fr);
    }

    @media (max-width: $breakpoint-sm) {
      grid-template-columns: 1fr;
    }
  }

  .team-member {
    text-align: center;

    img {
      width: 150px;
      height: 150px;
      border-radius: 50%;
      object-fit: cover;
      margin-bottom: 16px;
    }

    h3 {
      font-size: 18px;
      margin-bottom: 8px;
      color: $text-primary;
    }

    p {
      color: $text-secondary;
      font-size: 14px;
    }
  }
}

.about-honor {
  .honor-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 24px;

    @media (max-width: $breakpoint-md) {
      grid-template-columns: repeat(2, 1fr);
    }

    @media (max-width: $breakpoint-sm) {
      grid-template-columns: 1fr;
    }
  }

  .honor-item {
    background: #fff;
    padding: 24px;
    border-radius: 8px;
    text-align: center;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.05);

    .honor-year {
      display: block;
      font-size: 24px;
      font-weight: 700;
      color: $primary-color;
      margin-bottom: 8px;
    }

    .honor-name {
      font-size: 14px;
      color: $text-regular;
    }
  }
}
</style>
