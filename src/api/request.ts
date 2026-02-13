import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse, InternalAxiosRequestConfig } from 'axios'
import { ElMessage } from 'element-plus'

// 创建axios实例
const service: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json'
  }
})

// 请求队列
let isRefreshing = false
let requests: Array<(token: string) => void> = []

// 请求拦截器
service.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // 添加token
    const token = localStorage.getItem('access_token')
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`
    }

    // 添加语言
    const locale = localStorage.getItem('locale') || 'zh-CN'
    if (config.headers) {
      config.headers['Accept-Language'] = locale
    }

    return config
  },
  (error) => {
    console.error('请求错误:', error)
    return Promise.reject(error)
  }
)

// 响应拦截器
service.interceptors.response.use(
  (response: AxiosResponse) => {
    const { data } = response

    // 根据状态码处理
    if (data.code === 200 || data.code === 0 || data.success) {
      return data
    }

    // token过期
    if (data.code === 401) {
      // 刷新token
      if (!isRefreshing) {
        isRefreshing = true
        return refreshToken().then((res) => {
          const { access_token } = res.data
          localStorage.setItem('access_token', access_token)
          requests.forEach((cb) => cb(access_token))
          requests = []
          isRefreshing = false
          return service(response.config)
        }).catch(() => {
          isRefreshing = false
          localStorage.removeItem('access_token')
          window.location.href = '/login'
          return Promise.reject(data)
        })
      }
    }

    ElMessage.error(data.message || '请求失败')
    return Promise.reject(data)
  },
  (error) => {
    // 网络错误
    if (error.response) {
      switch (error.response.status) {
        case 400:
          ElMessage.error('请求参数错误')
          break
        case 401:
          ElMessage.error('未授权，请重新登录')
          localStorage.removeItem('access_token')
          window.location.href = '/login'
          break
        case 403:
          ElMessage.error('拒绝访问')
          break
        case 404:
          ElMessage.error('请求资源不存在')
          break
        case 500:
          ElMessage.error('服务器错误')
          break
        default:
          ElMessage.error('网络错误')
      }
    } else {
      ElMessage.error('网络连接失败')
    }

    return Promise.reject(error)
  }
)

// 刷新token
const refreshToken = () => {
  const refresh_token = localStorage.getItem('refresh_token')
  return axios.post(`${import.meta.env.VITE_API_BASE_URL}/auth/refresh`, {
    refresh_token
  })
}

// 封装请求方法
const request = {
  get<T = any>(url: string, config?: AxiosRequestConfig): Promise<T> {
    return service.get(url, config)
  },

  post<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
    return service.post(url, data, config)
  },

  put<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
    return service.put(url, data, config)
  },

  delete<T = any>(url: string, config?: AxiosRequestConfig): Promise<T> {
    return service.delete(url, config)
  },

  patch<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
    return service.patch(url, data, config)
  }
}

export default request
