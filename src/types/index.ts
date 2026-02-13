// 通用类型定义

// 分页参数
export interface PageParams {
  page: number
  pageSize: number
  [key: string]: any
}

// 分页响应
export interface PageResponse<T> {
  list: T[]
  total: number
  page: number
  pageSize: number
}

// 用户类型
export interface User {
  id: number
  username: string
  nickname: string
  email: string
  avatar: string
  role: string
  status: number
  createTime: string
}

// 菜单类型
export interface Menu {
  id: number
  name: string
  path: string
  icon?: string
  children?: Menu[]
}

// 字典类型
export interface Dict {
  label: string
  value: string | number
}

// 路由元信息
export interface RouteMeta {
  title: string
  icon?: string
  hidden?: boolean
  keepAlive?: boolean
  permission?: string[]
}

// 新闻类型
export interface News {
  id: number
  title: string
  content: string
  author: string
  createTime: string
  updateTime: string
  status: number
  viewCount: number
  coverImage?: string
  category?: string
  tags?: string[]
}

// 产品类型
export interface Product {
  id: number
  name: string
  description: string
  price: number
  image: string
  images?: string[]
  stock: number
  status: number
  category?: string
  createTime: string
}
