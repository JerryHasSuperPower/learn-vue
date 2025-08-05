<template>
  <div class="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100 py-8">
    <div class="max-w-6xl mx-auto px-4">
      <!-- 标题部分 -->
      <div class="text-center mb-12">
        <h1 class="text-4xl font-bold text-gray-900 mb-4">
          Vue.js + Tailwind CSS 教学
        </h1>
        <p class="text-xl text-gray-600">
          第五章：Vue Router 路由管理
        </p>
      </div>

      <!-- 内容卡片 -->
      <div class="grid gap-8">
        <!-- 1. 路由基础概念 -->
        <div class="card">
          <h2 class="text-2xl font-semibold text-gray-800 mb-4">
            1. 路由基础概念
          </h2>
          <p class="text-gray-600 mb-4">
            Vue Router 是Vue.js官方的路由管理器，用于构建单页面应用(SPA)。
          </p>
          
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <!-- 路由概念 -->
            <div class="space-y-4">
              <h3 class="text-lg font-semibold text-gray-700">核心概念</h3>
              <div class="space-y-3">
                <div class="flex items-start gap-3">
                  <div class="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <p class="font-medium text-gray-800">路由 (Route)</p>
                    <p class="text-sm text-gray-600">URL路径与组件的映射关系</p>
                  </div>
                </div>
                <div class="flex items-start gap-3">
                  <div class="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <p class="font-medium text-gray-800">路由器 (Router)</p>
                    <p class="text-sm text-gray-600">管理所有路由的核心实例</p>
                  </div>
                </div>
                <div class="flex items-start gap-3">
                  <div class="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <p class="font-medium text-gray-800">路由视图 (RouterView)</p>
                    <p class="text-sm text-gray-600">显示当前路由对应组件的容器</p>
                  </div>
                </div>
                <div class="flex items-start gap-3">
                  <div class="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <p class="font-medium text-gray-800">路由链接 (RouterLink)</p>
                    <p class="text-sm text-gray-600">用于导航的链接组件</p>
                  </div>
                </div>
              </div>
            </div>
            
            <!-- 示例代码 -->
            <div class="space-y-4">
              <h3 class="text-lg font-semibold text-gray-700">基础配置</h3>
              <div class="bg-gray-900 text-gray-100 p-4 rounded-lg text-sm overflow-x-auto">
                <pre><code>// router/index.js
import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import About from '../views/About.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/about', component: About }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router</code></pre>
              </div>
            </div>
          </div>
        </div>

        <!-- 2. 路由导航演示 -->
        <div class="card">
          <h2 class="text-2xl font-semibold text-gray-800 mb-4">
            2. 路由导航演示
          </h2>
          <p class="text-gray-600 mb-4">
            体验不同的路由导航方式和效果。
          </p>
          
          <div class="space-y-6">
            <!-- 导航按钮 -->
            <div class="flex flex-wrap gap-2">
              <button 
                @click="navigateTo('home')"
                class="btn"
                :class="currentRoute === 'home' ? 'btn-primary' : 'btn-secondary'"
              >
                首页
              </button>
              <button 
                @click="navigateTo('about')"
                class="btn"
                :class="currentRoute === 'about' ? 'btn-primary' : 'btn-secondary'"
              >
                关于我们
              </button>
              <button 
                @click="navigateTo('products')"
                class="btn"
                :class="currentRoute === 'products' ? 'btn-primary' : 'btn-secondary'"
              >
                产品列表
              </button>
              <button 
                @click="navigateTo('contact')"
                class="btn"
                :class="currentRoute === 'contact' ? 'btn-primary' : 'btn-secondary'"
              >
                联系我们
              </button>
            </div>
            
            <!-- 当前路由信息 -->
            <div class="bg-blue-50 p-4 rounded-lg">
              <p class="text-sm text-blue-600 mb-2">当前路由信息：</p>
              <div class="space-y-1 text-sm">
                <p><span class="font-medium">路径:</span> {{ routeInfo.path }}</p>
                <p><span class="font-medium">名称:</span> {{ routeInfo.name }}</p>
                <p><span class="font-medium">参数:</span> {{ JSON.stringify(routeInfo.params) }}</p>
                <p><span class="font-medium">查询:</span> {{ JSON.stringify(routeInfo.query) }}</p>
              </div>
            </div>
            
            <!-- 模拟路由内容 -->
            <div class="border-2 border-dashed border-gray-200 p-6 rounded-lg">
              <component :is="currentRouteComponent" />
            </div>
          </div>
        </div>

        <!-- 3. 动态路由和参数 -->
        <div class="card">
          <h2 class="text-2xl font-semibold text-gray-800 mb-4">
            3. 动态路由和参数
          </h2>
          <p class="text-gray-600 mb-4">
            学习如何使用动态路由参数和查询参数。
          </p>
          
          <div class="space-y-6">
            <!-- 用户ID输入 -->
            <div class="flex gap-4 items-center">
              <label class="text-sm font-medium text-gray-700">用户ID:</label>
              <input 
                v-model="userId" 
                type="number" 
                class="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="输入用户ID"
              />
              <button 
                @click="navigateToUser"
                class="btn btn-primary"
              >
                访问用户页面
              </button>
            </div>
            
            <!-- 产品筛选 -->
            <div class="flex gap-4 items-center flex-wrap">
              <label class="text-sm font-medium text-gray-700">产品筛选:</label>
              <select 
                v-model="selectedCategory" 
                class="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">全部分类</option>
                <option value="electronics">电子产品</option>
                <option value="clothing">服装</option>
                <option value="books">图书</option>
              </select>
              <input 
                v-model="searchKeyword" 
                type="text" 
                class="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="搜索关键词"
              />
              <button 
                @click="searchProducts"
                class="btn btn-primary"
              >
                搜索产品
              </button>
            </div>
            
            <!-- 动态路由示例 -->
            <div class="bg-green-50 p-4 rounded-lg">
              <p class="text-sm text-green-600 mb-2">动态路由示例：</p>
              <div class="space-y-2 text-sm">
                <p><code class="bg-white px-2 py-1 rounded">/user/:id</code> → /user/123</p>
                <p><code class="bg-white px-2 py-1 rounded">/products?category=electronics&search=phone</code></p>
                <p><code class="bg-white px-2 py-1 rounded">/posts/:category/:id</code> → /posts/tech/456</p>
              </div>
            </div>
          </div>
        </div>

        <!-- 4. 路由守卫 -->
        <div class="card">
          <h2 class="text-2xl font-semibold text-gray-800 mb-4">
            4. 路由守卫 (Navigation Guards)
          </h2>
          <p class="text-gray-600 mb-4">
            路由守卫用于控制路由的访问权限和导航流程。
          </p>
          
          <div class="space-y-6">
            <!-- 登录状态模拟 -->
            <div class="flex items-center gap-4">
              <span class="text-sm font-medium text-gray-700">登录状态:</span>
              <button 
                @click="toggleLoginStatus"
                class="btn"
                :class="isLoggedIn ? 'btn-primary' : 'btn-secondary'"
              >
                {{ isLoggedIn ? '已登录' : '未登录' }}
              </button>
            </div>
            
            <!-- 受保护的路由 -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <button 
                @click="navigateToProfile"
                class="p-4 border-2 border-dashed rounded-lg text-left hover:bg-gray-50"
                :class="isLoggedIn ? 'border-green-300' : 'border-red-300'"
              >
                <div class="flex items-center gap-2 mb-2">
                  <div class="w-3 h-3 rounded-full" :class="isLoggedIn ? 'bg-green-500' : 'bg-red-500'"></div>
                  <span class="font-medium">个人中心</span>
                </div>
                <p class="text-sm text-gray-600">{{ isLoggedIn ? '可以访问' : '需要登录' }}</p>
              </button>
              
              <button 
                @click="navigateToAdmin"
                class="p-4 border-2 border-dashed rounded-lg text-left hover:bg-gray-50"
                :class="isAdmin ? 'border-green-300' : 'border-red-300'"
              >
                <div class="flex items-center gap-2 mb-2">
                  <div class="w-3 h-3 rounded-full" :class="isAdmin ? 'bg-green-500' : 'bg-red-500'"></div>
                  <span class="font-medium">管理后台</span>
                </div>
                <p class="text-sm text-gray-600">{{ isAdmin ? '可以访问' : '需要管理员权限' }}</p>
              </button>
            </div>
            
            <!-- 路由守卫代码示例 -->
            <div class="bg-gray-900 text-gray-100 p-4 rounded-lg text-sm overflow-x-auto">
              <pre><code>// 全局前置守卫
router.beforeEach((to, from, next) => {
  if (to.meta.requiresAuth && !isLoggedIn) {
    next('/login')
  } else if (to.meta.requiresAdmin && !isAdmin) {
    next('/unauthorized')
  } else {
    next()
  }
})</code></pre>
            </div>
          </div>
        </div>

        <!-- 5. 嵌套路由 -->
        <div class="card">
          <h2 class="text-2xl font-semibold text-gray-800 mb-4">
            5. 嵌套路由演示
          </h2>
          <p class="text-gray-600 mb-4">
            演示嵌套路由的使用，实现复杂的页面结构。
          </p>
          
          <div class="border-2 border-gray-200 rounded-lg overflow-hidden">
            <!-- 父级路由导航 -->
            <div class="bg-gray-100 p-4 border-b">
              <div class="flex gap-2">
                <button 
                  @click="selectParentRoute('dashboard')"
                  class="btn"
                  :class="currentParentRoute === 'dashboard' ? 'btn-primary' : 'btn-secondary'"
                >
                  仪表板
                </button>
                <button 
                  @click="selectParentRoute('settings')"
                  class="btn"
                  :class="currentParentRoute === 'settings' ? 'btn-primary' : 'btn-secondary'"
                >
                  设置
                </button>
              </div>
            </div>
            
            <!-- 子路由内容 -->
            <div class="p-4">
              <div v-if="currentParentRoute === 'dashboard'" class="space-y-4">
                <h3 class="text-lg font-semibold">仪表板</h3>
                <div class="flex gap-2">
                  <button 
                    @click="selectChildRoute('overview')"
                    class="text-sm px-3 py-1 rounded"
                    :class="currentChildRoute === 'overview' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100'"
                  >
                    概览
                  </button>
                  <button 
                    @click="selectChildRoute('analytics')"
                    class="text-sm px-3 py-1 rounded"
                    :class="currentChildRoute === 'analytics' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100'"
                  >
                    分析
                  </button>
                  <button 
                    @click="selectChildRoute('reports')"
                    class="text-sm px-3 py-1 rounded"
                    :class="currentChildRoute === 'reports' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100'"
                  >
                    报告
                  </button>
                </div>
                <div class="bg-blue-50 p-4 rounded">
                  <p class="text-blue-800">当前显示: 仪表板 > {{ getChildRouteName() }}</p>
                </div>
              </div>
              
              <div v-if="currentParentRoute === 'settings'" class="space-y-4">
                <h3 class="text-lg font-semibold">设置</h3>
                <div class="flex gap-2">
                  <button 
                    @click="selectChildRoute('profile')"
                    class="text-sm px-3 py-1 rounded"
                    :class="currentChildRoute === 'profile' ? 'bg-green-100 text-green-700' : 'bg-gray-100'"
                  >
                    个人资料
                  </button>
                  <button 
                    @click="selectChildRoute('security')"
                    class="text-sm px-3 py-1 rounded"
                    :class="currentChildRoute === 'security' ? 'bg-green-100 text-green-700' : 'bg-gray-100'"
                  >
                    安全设置
                  </button>
                  <button 
                    @click="selectChildRoute('notifications')"
                    class="text-sm px-3 py-1 rounded"
                    :class="currentChildRoute === 'notifications' ? 'bg-green-100 text-green-700' : 'bg-gray-100'"
                  >
                    通知设置
                  </button>
                </div>
                <div class="bg-green-50 p-4 rounded">
                  <p class="text-green-800">当前显示: 设置 > {{ getChildRouteName() }}</p>
                </div>
              </div>
            </div>
          </div>
          
          <!-- 嵌套路由配置示例 -->
          <div class="mt-4 bg-gray-900 text-gray-100 p-4 rounded-lg text-sm overflow-x-auto">
            <pre><code>const routes = [
  {
    path: '/dashboard',
    component: Dashboard,
    children: [
      { path: 'overview', component: Overview },
      { path: 'analytics', component: Analytics },
      { path: 'reports', component: Reports }
    ]
  }
]</code></pre>
          </div>
        </div>

        <!-- 6. 程序化导航 -->
        <div class="card">
          <h2 class="text-2xl font-semibold text-gray-800 mb-4">
            6. 程序化导航
          </h2>
          <p class="text-gray-600 mb-4">
            使用JavaScript代码进行路由导航，而不是链接点击。
          </p>
          
          <div class="space-y-4">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <button 
                @click="pushRoute"
                class="btn btn-primary"
              >
                router.push() - 添加新记录
              </button>
              <button 
                @click="replaceRoute"
                class="btn btn-secondary"
              >
                router.replace() - 替换当前记录
              </button>
              <button 
                @click="goBack"
                class="btn btn-secondary"
              >
                router.go(-1) - 后退
              </button>
              <button 
                @click="goForward"
                class="btn btn-secondary"
              >
                router.go(1) - 前进
              </button>
            </div>
            
            <div class="bg-yellow-50 p-4 rounded-lg">
              <p class="text-sm text-yellow-600 mb-2">导航历史记录：</p>
              <div class="space-y-1">
                <div 
                  v-for="(record, index) in navigationHistory" 
                  :key="index"
                  class="text-sm p-2 bg-white rounded"
                  :class="index === currentHistoryIndex ? 'border-2 border-yellow-400' : 'border'"
                >
                  {{ index + 1 }}. {{ record }}
                  <span v-if="index === currentHistoryIndex" class="text-yellow-600 ml-2">(当前)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

// 路由导航演示
const currentRoute = ref('home')
const routeInfo = ref({
  path: '/',
  name: 'home',
  params: {},
  query: {}
})

// 模拟路由组件
const routeComponents = {
  home: {
    template: `
      <div class="text-center">
        <h3 class="text-xl font-semibold text-gray-800 mb-2">🏠 首页</h3>
        <p class="text-gray-600">欢迎来到我们的网站首页</p>
      </div>
    `
  },
  about: {
    template: `
      <div class="text-center">
        <h3 class="text-xl font-semibold text-gray-800 mb-2">ℹ️ 关于我们</h3>
        <p class="text-gray-600">了解我们公司的历史和使命</p>
      </div>
    `
  },
  products: {
    template: `
      <div class="text-center">
        <h3 class="text-xl font-semibold text-gray-800 mb-2">📦 产品列表</h3>
        <p class="text-gray-600">浏览我们的产品目录</p>
      </div>
    `
  },
  contact: {
    template: `
      <div class="text-center">
        <h3 class="text-xl font-semibold text-gray-800 mb-2">📞 联系我们</h3>
        <p class="text-gray-600">获取我们的联系方式</p>
      </div>
    `
  }
}

const currentRouteComponent = computed(() => {
  return routeComponents[currentRoute.value] || routeComponents.home
})

const navigateTo = (route) => {
  currentRoute.value = route
  const routes = {
    home: { path: '/', name: 'home', params: {}, query: {} },
    about: { path: '/about', name: 'about', params: {}, query: {} },
    products: { path: '/products', name: 'products', params: {}, query: {} },
    contact: { path: '/contact', name: 'contact', params: {}, query: {} }
  }
  routeInfo.value = routes[route]
}

// 动态路由参数
const userId = ref(123)
const selectedCategory = ref('')
const searchKeyword = ref('')

const navigateToUser = () => {
  routeInfo.value = {
    path: `/user/${userId.value}`,
    name: 'user',
    params: { id: userId.value },
    query: {}
  }
}

const searchProducts = () => {
  const query = {}
  if (selectedCategory.value) query.category = selectedCategory.value
  if (searchKeyword.value) query.search = searchKeyword.value
  
  routeInfo.value = {
    path: '/products',
    name: 'products',
    params: {},
    query
  }
}

// 路由守卫
const isLoggedIn = ref(false)
const isAdmin = ref(false)

const toggleLoginStatus = () => {
  isLoggedIn.value = !isLoggedIn.value
  if (!isLoggedIn.value) {
    isAdmin.value = false
  } else {
    // 模拟：登录用户有50%概率是管理员
    isAdmin.value = Math.random() > 0.5
  }
}

const navigateToProfile = () => {
  if (!isLoggedIn.value) {
    alert('请先登录！')
    return
  }
  alert('成功访问个人中心')
}

const navigateToAdmin = () => {
  if (!isLoggedIn.value) {
    alert('请先登录！')
    return
  }
  if (!isAdmin.value) {
    alert('需要管理员权限！')
    return
  }
  alert('成功访问管理后台')
}

// 嵌套路由
const currentParentRoute = ref('dashboard')
const currentChildRoute = ref('overview')

const selectParentRoute = (route) => {
  currentParentRoute.value = route
  // 切换父路由时，重置子路由
  currentChildRoute.value = route === 'dashboard' ? 'overview' : 'profile'
}

const selectChildRoute = (route) => {
  currentChildRoute.value = route
}

const getChildRouteName = () => {
  const names = {
    overview: '概览',
    analytics: '分析',
    reports: '报告',
    profile: '个人资料',
    security: '安全设置',
    notifications: '通知设置'
  }
  return names[currentChildRoute.value] || currentChildRoute.value
}

// 程序化导航
const navigationHistory = ref(['首页'])
const currentHistoryIndex = ref(0)

const pushRoute = () => {
  const routes = ['产品页', '关于页', '联系页', '用户页']
  const randomRoute = routes[Math.floor(Math.random() * routes.length)]
  navigationHistory.value.push(randomRoute)
  currentHistoryIndex.value = navigationHistory.value.length - 1
}

const replaceRoute = () => {
  const routes = ['替换页A', '替换页B', '替换页C']
  const randomRoute = routes[Math.floor(Math.random() * routes.length)]
  navigationHistory.value[currentHistoryIndex.value] = randomRoute
}

const goBack = () => {
  if (currentHistoryIndex.value > 0) {
    currentHistoryIndex.value--
  }
}

const goForward = () => {
  if (currentHistoryIndex.value < navigationHistory.value.length - 1) {
    currentHistoryIndex.value++
  }
}
</script>