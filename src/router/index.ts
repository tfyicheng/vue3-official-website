import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router'
import type { RouteMeta } from '@/types'

// 路由配置
const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    component: () => import('@/views/layout/MainLayout.vue'),
    redirect: '/home',
    children: [
      {
        path: 'home',
        name: 'Home',
        component: () => import('@/views/home/HomePage.vue'),
        meta: {
          title: '首页',
          icon: 'HomeFilled'
        } as RouteMeta
      },
      {
        path: 'about',
        name: 'About',
        component: () => import('@/views/about/AboutPage.vue'),
        meta: {
          title: '关于我们',
          icon: 'InfoFilled'
        } as RouteMeta
      },
      {
        path: 'products',
        name: 'Products',
        component: () => import('@/views/products/ProductsPage.vue'),
        meta: {
          title: '产品中心',
          icon: 'Goods'
        } as RouteMeta
      },
      {
        path: 'news',
        name: 'News',
        component: () => import('@/views/news/NewsPage.vue'),
        meta: {
          title: '新闻动态',
          icon: 'Document'
        } as RouteMeta
      },
      {
        path: 'contact',
        name: 'Contact',
        component: () => import('@/views/contact/ContactPage.vue'),
        meta: {
          title: '联系我们',
          icon: 'Phone'
        } as RouteMeta
      }
    ]
  },
  // 404页面
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('@/views/error/NotFound.vue'),
    meta: {
      title: '页面不存在'
    } as RouteMeta
  }
]

// 创建路由
const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0 }
    }
  }
})

// 路由守卫
router.beforeEach((to, from, next) => {
  // 设置页面标题
  const title = (to.meta.title as string) || 'Vue3 Official Site'
  document.title = title

  next()
})

export default router
