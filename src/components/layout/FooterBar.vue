<template>
  <footer class="footer">
    <div class="footer-container">
      <div class="footer-content">
        <!-- 关于我们 -->
        <div class="footer-section">
          <h4 class="footer-title">{{ t('footer.about') }}</h4>
          <ul class="footer-links">
            <li><router-link to="/about">公司简介</router-link></li>
            <li><router-link to="/news">新闻动态</router-link></li>
            <li><router-link to="/contact">联系我们</router-link></li>
          </ul>
        </div>

        <!-- 产品服务 -->
        <div class="footer-section">
          <h4 class="footer-title">{{ t('footer.products') }}</h4>
          <ul class="footer-links">
            <li><router-link to="/products">产品中心</router-link></li>
            <li><a href="#">解决方案</a></li>
            <li><a href="#">服务支持</a></li>
          </ul>
        </div>

        <!-- 联系方式 -->
        <div class="footer-section">
          <h4 class="footer-title">{{ t('footer.contact') }}</h4>
          <ul class="footer-links">
            <li><a href="tel:400-888-8888">400-888-8888</a></li>
            <li><a href="mailto:info@example.com">info@example.com</a></li>
            <li><span>北京市朝阳区科技园区</span></li>
          </ul>
        </div>

        <!-- 关注我们 -->
        <div class="footer-section">
          <h4 class="footer-title">关注我们</h4>
          <div class="social-links">
            <a href="#" class="social-link">微信</a>
            <a href="#" class="social-link">微博</a>
            <a href="#" class="social-link">抖音</a>
          </div>
        </div>
      </div>

      <div class="footer-bottom">
        <p class="copyright">© 2024 Vue3 Official Site. {{ t('footer.copyright') }}</p>
        <div class="footer-bottom-links">
          <router-link to="/privacy">{{ t('footer.privacy') }}</router-link>
          <router-link to="/terms">{{ t('footer.terms') }}</router-link>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
</script>

<style lang="scss" scoped>
.footer {
  background: #1a1a1a;
  color: #fff;
  padding: 48px 0 0;
}

.footer-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.footer-content {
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

.footer-section {
  .footer-title {
    font-size: 16px;
    font-weight: 600;
    margin-bottom: 16px;
    color: #fff;
  }

  .footer-links {
    list-style: none;
    padding: 0;
    margin: 0;

    li {
      margin-bottom: 12px;

      a, span {
        color: #999;
        font-size: 14px;
        text-decoration: none;
        transition: color 0.3s ease;

        &:hover {
          color: $primary-color;
        }
      }
    }
  }
}

.social-links {
  display: flex;
  gap: 12px;

  .social-link {
    padding: 6px 12px;
    background: rgba(255, 255, 255, 0.1);
    border-radius: 4px;
    color: #999;
    font-size: 13px;
    text-decoration: none;
    transition: all 0.3s ease;

    &:hover {
      background: $primary-color;
      color: #fff;
    }
  }
}

.footer-bottom {
  margin-top: 32px;
  padding: 20px 0;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  display: flex;
  justify-content: space-between;
  align-items: center;

  @media (max-width: $breakpoint-sm) {
    flex-direction: column;
    gap: 12px;
    text-align: center;
  }

  .copyright {
    color: #666;
    font-size: 13px;
    margin: 0;
  }

  .footer-bottom-links {
    display: flex;
    gap: 20px;

    a {
      color: #666;
      font-size: 13px;
      text-decoration: none;

      &:hover {
        color: $primary-color;
      }
    }
  }
}
</style>
