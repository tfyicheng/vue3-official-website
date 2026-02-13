import request from './request'

// 响应类型
export interface ApiResponse<T = any> {
  code: number
  data: T
  message: string
  success: boolean
}

// 首页数据
export interface HomeData {
  banner: Banner[]
  features: Feature[]
  news: News[]
  products: Product[]
}

export interface Banner {
  id: number
  image: string
  title: string
  subtitle: string
  link?: string
}

export interface Feature {
  id: number
  icon: string
  title: string
  description: string
}

export interface News {
  id: number
  title: string
  date: string
  category: string
}

export interface Product {
  id: number
  name: string
  image: string
  description: string
  price: string
}

// 模拟API请求
export const getHomeData = () => {
  // 模拟数据
  const mockData: HomeData = {
    banner: [
      {
        id: 1,
        image: 'https://picsum.photos/1920/600?random=1',
        title: '欢迎访问我们的官网',
        subtitle: '专业、可靠、创新',
        link: '/about'
      },
      {
        id: 2,
        image: 'https://picsum.photos/1920/600?random=2',
        title: '卓越品质，值得信赖',
        subtitle: '为客户提供最优质的服务',
        link: '/products'
      },
      {
        id: 3,
        image: 'https://picsum.photos/1920/600?random=3',
        title: '创新科技，引领未来',
        subtitle: '持续创新，追求卓越',
        link: '/contact'
      }
    ],
    features: [
      {
        id: 1,
        icon: 'Aim',
        title: '精准定位',
        description: '为您提供最精准的解决方案'
      },
      {
        id: 2,
        icon: 'Timer',
        title: '快速响应',
        description: '7x24小时快速响应服务'
      },
      {
        id: 3,
        icon: 'Medal',
        title: '品质保证',
        description: 'ISO9001质量管理体系认证'
      },
      {
        id: 4,
        icon: 'Service',
        title: '贴心服务',
        description: '专业团队为您提供全方位服务'
      }
    ],
    news: [
      {
        id: 1,
        title: '公司荣获2024年度最佳创新企业奖',
        date: '2024-01-15',
        category: '公司动态'
      },
      {
        id: 2,
        title: '新产品发布会圆满成功',
        date: '2024-01-10',
        category: '产品动态'
      },
      {
        id: 3,
        title: '年度总结大会顺利召开',
        date: '2024-01-05',
        category: '公司动态'
      }
    ],
    products: [
      {
        id: 1,
        name: '企业管理系统',
        image: 'https://picsum.photos/400/300?random=4',
        description: '一站式企业数字化管理平台',
        price: '¥99,999起'
      },
      {
        id: 2,
        name: '智能分析系统',
        image: 'https://picsum.photos/400/300?random=5',
        description: 'AI驱动的智能数据分析工具',
        price: '¥59,999起'
      },
      {
        id: 3,
        name: '云服务平台',
        image: 'https://picsum.photos/400/300?random=6',
        description: '安全可靠的云计算服务',
        price: '¥199/月起'
      }
    ]
  }

  return new Promise<ApiResponse<HomeData>>((resolve) => {
    setTimeout(() => {
      resolve({
        code: 200,
        data: mockData,
        message: 'success',
        success: true
      })
    }, 300)
  })
}

// 关于我们
export interface AboutData {
  companyName: string
  description: string
  history: History[]
  team: Team[]
  honor: Honor[]
}

export interface History {
  year: string
  event: string
}

export interface Team {
  id: number
  name: string
  position: string
  avatar: string
}

export interface Honor {
  id: number
  name: string
  year: string
}

export const getAboutData = () => {
  const mockData: AboutData = {
    companyName: 'Vue3 Official Site',
    description: '我们是一家专注于互联网技术创新的公司，致力于为客户提供最优质的解决方案。',
    history: [
      { year: '2015', event: '公司成立' },
      { year: '2018', event: '获得A轮融资' },
      { year: '2020', event: '产品上线，用户突破100万' },
      { year: '2023', event: '扩展海外市场' },
      { year: '2024', event: '行业领先企业' }
    ],
    team: [
      {
        id: 1,
        name: '张总',
        position: '首席执行官',
        avatar: 'https://picsum.photos/200/200?random=10'
      },
      {
        id: 2,
        name: '李总',
        position: '首席技术官',
        avatar: 'https://picsum.photos/200/200?random=11'
      },
      {
        id: 3,
        name: '王总',
        position: '产品总监',
        avatar: 'https://picsum.photos/200/200?random=12'
      }
    ],
    honor: [
      { id: 1, name: '国家高新技术企业', year: '2020' },
      { id: 2, name: 'ISO9001认证', year: '2019' },
      { id: 3, name: '最佳创新企业', year: '2023' },
      { id: 4, name: '最具成长力企业', year: '2022' }
    ]
  }

  return new Promise<ApiResponse<AboutData>>((resolve) => {
    setTimeout(() => {
      resolve({
        code: 200,
        data: mockData,
        message: 'success',
        success: true
      })
    }, 300)
  })
}

// 通用API方法
export const commonApi = {
  // 文件上传
  upload: (formData: FormData) => {
    return request.post('/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    })
  },

  // 获取配置
  getConfig: (key: string) => {
    return request.get(`/config/${key}`)
  }
}

export default {
  getHomeData,
  getAboutData,
  commonApi
}
