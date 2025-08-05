import { createRouter, createWebHistory } from 'vue-router'

// 导入组件
import Home from '../views/Home.vue'
import About from '../views/About.vue'
import Products from '../views/Products.vue'
import User from '../views/User.vue'
import Dashboard from '../views/Dashboard.vue'
import Profile from '../views/Profile.vue'
import Admin from '../views/Admin.vue'

// 路由配置
const routes = [
  {
    path: '/',
    name: 'home',
    component: Home,
    meta: { title: '首页' }
  },
  {
    path: '/about',
    name: 'about',
    component: About,
    meta: { title: '关于我们' }
  },
  {
    path: '/products',
    name: 'products',
    component: Products,
    meta: { title: '产品列表' }
  },
  {
    path: '/user/:id',
    name: 'user',
    component: User,
    meta: { title: '用户详情' },
    props: true // 将路由参数作为props传递给组件
  },
  {
    path: '/dashboard',
    name: 'dashboard',
    component: Dashboard,
    meta: { 
      title: '仪表板',
      requiresAuth: true // 需要登录
    },
    children: [
      {
        path: 'overview',
        name: 'dashboard-overview',
        component: () => import('../views/dashboard/Overview.vue'),
        meta: { title: '概览' }
      },
      {
        path: 'analytics',
        name: 'dashboard-analytics',
        component: () => import('../views/dashboard/Analytics.vue'),
        meta: { title: '分析' }
      },
      {
        path: 'reports',
        name: 'dashboard-reports',
        component: () => import('../views/dashboard/Reports.vue'),
        meta: { title: '报告' }
      }
    ]
  },
  {
    path: '/profile',
    name: 'profile',
    component: Profile,
    meta: { 
      title: '个人中心',
      requiresAuth: true
    }
  },
  {
    path: '/admin',
    name: 'admin',
    component: Admin,
    meta: { 
      title: '管理后台',
      requiresAuth: true,
      requiresAdmin: true
    }
  },
  {
    path: '/login',
    name: 'login',
    component: () => import('../views/Login.vue'),
    meta: { title: '登录' }
  },
  {
    path: '/unauthorized',
    name: 'unauthorized',
    component: () => import('../views/Unauthorized.vue'),
    meta: { title: '权限不足' }
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('../views/NotFound.vue'),
    meta: { title: '页面未找到' }
  }
]

// 创建路由实例
const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    // 路由切换时的滚动行为
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0 }
    }
  }
})

// 全局前置守卫
router.beforeEach((to, from, next) => {
  // 设置页面标题
  document.title = to.meta.title ? `${to.meta.title} - Vue Router 教学` : 'Vue Router 教学'
  
  // 模拟登录状态检查
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true'
  const isAdmin = localStorage.getItem('isAdmin') === 'true'
  
  // 检查是否需要登录
  if (to.meta.requiresAuth && !isLoggedIn) {
    next({ name: 'login', query: { redirect: to.fullPath } })
  }
  // 检查是否需要管理员权限
  else if (to.meta.requiresAdmin && !isAdmin) {
    next({ name: 'unauthorized' })
  }
  // 如果已登录用户访问登录页，重定向到首页
  else if (to.name === 'login' && isLoggedIn) {
    next({ name: 'home' })
  }
  else {
    next()
  }
})

// 全局后置钩子
router.afterEach((to, from) => {
  // 路由切换完成后的处理
  console.log(`从 ${from.path} 导航到 ${to.path}`)
})

export default router