<template>
  <header class="navbar" :class="{ 'navbar-scrolled': isScrolled }">
    <div class="navbar-container">
      <!-- Logo -->
      <div class="navbar-logo" @click="goHome">
        <img src="https://picsum.photos/40/40?random=logo" alt="Logo" />
        <span class="logo-text">Vue3 Site</span>
      </div>

      <!-- 桌面端导航 -->
      <nav class="navbar-menu">
        <router-link
          v-for="item in menuItems"
          :key="item.path"
          :to="item.path"
          class="menu-item"
          :class="{ active: currentPath === item.path }"
        >
          {{ t(item.label) }}
        </router-link>
      </nav>

      <!-- 右侧操作区 -->
      <div class="navbar-actions">
        <!-- 语言切换 -->
        <el-dropdown @command="handleLanguageChange" trigger="click">
          <el-button text>
            <el-icon><Platform /></el-icon>
            {{ currentLanguage }}
          </el-button>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item command="zh-CN">中文</el-dropdown-item>
              <el-dropdown-item command="en-US">English</el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>

        <!-- 移动端菜单按钮 -->
        <el-button class="mobile-menu-btn" text @click="toggleMobileMenu">
          <el-icon :size="24">
            <Fold v-if="!mobileMenuOpened" />
            <Expand v-else />
          </el-icon>
        </el-button>
      </div>
    </div>

    <!-- 移动端菜单 -->
    <transition name="slide">
      <div v-if="mobileMenuOpened" class="mobile-menu">
        <router-link
          v-for="item in menuItems"
          :key="item.path"
          :to="item.path"
          class="mobile-menu-item"
          :class="{ active: currentPath === item.path }"
          @click="closeMobileMenu"
        >
          {{ t(item.label) }}
        </router-link>
      </div>
    </transition>
  </header>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from "vue";
import { useRouter, useRoute } from "vue-router";
import { useI18n } from "vue-i18n";
import { useAppStore } from "@/store/app";
import { Platform, Fold, Expand } from "@element-plus/icons-vue";

const router = useRouter();
const route = useRoute();
const { t, locale } = useI18n();
const appStore = useAppStore();

// 响应式数据
const isScrolled = ref(false);
const mobileMenuOpened = ref(false);

// 菜单项
const menuItems = [
  { path: "/home", label: "menu.home" },
  { path: "/about", label: "menu.about" },
  { path: "/products", label: "menu.products" },
  { path: "/news", label: "menu.news" },
  { path: "/contact", label: "menu.contact" },
];

// 计算属性
const currentPath = computed(() => route.path);
const currentLanguage = computed(() =>
  locale.value === "zh-CN" ? "中文" : "EN"
);

// 方法
const goHome = () => {
  router.push("/home");
};

const handleLanguageChange = (lang: string) => {
  locale.value = lang;
  appStore.setLocale(lang);
};

const toggleMobileMenu = () => {
  mobileMenuOpened.value = !mobileMenuOpened.value;
};

const closeMobileMenu = () => {
  mobileMenuOpened.value = false;
};

// 滚动监听
const handleScroll = () => {
  isScrolled.value = window.scrollY > 50;
};

// 生命周期
onMounted(() => {
  window.addEventListener("scroll", handleScroll);
});

onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll);
});
</script>

<style lang="scss" scoped>
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  transition: all 0.3s ease;

  &.navbar-scrolled {
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
  }
}

.navbar-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.navbar-logo {
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;

  img {
    width: 40px;
    height: 40px;
    border-radius: 8px;
  }

  .logo-text {
    font-size: 20px;
    font-weight: 600;
    color: $primary-color;
  }
}

.navbar-menu {
  display: flex;
  align-items: center;
  gap: 8px;

  @media (max-width: $breakpoint-lg) {
    display: none;
  }
}

.menu-item {
  padding: 8px 16px;
  font-size: 15px;
  color: $text-regular;
  text-decoration: none;
  border-radius: 4px;
  transition: all 0.3s ease;

  &:hover {
    color: $primary-color;
    background: rgba(64, 158, 255, 0.1);
  }

  &.active {
    color: $primary-color;
    background: rgba(64, 158, 255, 0.1);
    font-weight: 500;
  }
}

.navbar-actions {
  display: flex;
  align-items: center;
  gap: 12px;

  .mobile-menu-btn {
    display: none;

    @media (max-width: $breakpoint-lg) {
      display: flex;
    }
  }
}

.mobile-menu {
  position: absolute;
  top: 64px;
  left: 0;
  right: 0;
  background: white;
  padding: 20px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.mobile-menu-item {
  padding: 12px 16px;
  font-size: 16px;
  color: $text-regular;
  text-decoration: none;
  border-radius: 4px;
  transition: all 0.3s ease;

  &:hover,
  &.active {
    color: $primary-color;
    background: rgba(64, 158, 255, 0.1);
  }
}

.slide-enter-active,
.slide-leave-active {
  transition: all 0.3s ease;
}

.slide-enter-from,
.slide-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>
