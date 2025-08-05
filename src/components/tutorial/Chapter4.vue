<template>
  <div class="min-h-screen bg-gradient-to-br from-orange-50 to-red-100 py-8">
    <div class="max-w-6xl mx-auto px-4">
      <!-- 标题部分 -->
      <div class="text-center mb-12">
        <h1 class="text-4xl font-bold text-gray-900 mb-4">
          Vue.js + Tailwind CSS 教学
        </h1>
        <p class="text-xl text-gray-600">
          第四章：实际项目开发实践
        </p>
      </div>

      <!-- 内容卡片 -->
      <div class="grid gap-8">
        <!-- 1. 项目架构 -->
        <div class="card">
          <h2 class="text-2xl font-semibold text-gray-800 mb-4">
            1. 项目架构设计
          </h2>
          <p class="text-gray-600 mb-4">
            学习如何组织大型Vue项目的文件结构和组件架构。
          </p>
          
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <!-- 文件结构 -->
            <div class="space-y-4">
              <h3 class="text-lg font-semibold text-gray-700">推荐的文件结构</h3>
              <div class="bg-gray-50 p-4 rounded-lg font-mono text-sm">
                <pre class="text-gray-800">src/
├── components/          # 可复用组件
│   ├── ui/             # 基础UI组件
│   └── features/       # 功能组件
├── views/              # 页面组件
├── composables/        # 组合式函数
├── stores/             # 状态管理
├── utils/              # 工具函数
├── assets/             # 静态资源
└── router/             # 路由配置</pre>
              </div>
            </div>
            
            <!-- 组件架构 -->
            <div class="space-y-4">
              <h3 class="text-lg font-semibold text-gray-700">组件架构原则</h3>
              <div class="space-y-3">
                <div class="flex items-start gap-3">
                  <div class="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <p class="font-medium text-gray-800">单一职责</p>
                    <p class="text-sm text-gray-600">每个组件只负责一个功能</p>
                  </div>
                </div>
                <div class="flex items-start gap-3">
                  <div class="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <p class="font-medium text-gray-800">可复用性</p>
                    <p class="text-sm text-gray-600">组件应该可以在不同场景下复用</p>
                  </div>
                </div>
                <div class="flex items-start gap-3">
                  <div class="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <p class="font-medium text-gray-800">可组合性</p>
                    <p class="text-sm text-gray-600">组件可以组合成更复杂的组件</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 2. 组合式函数 -->
        <div class="card">
          <h2 class="text-2xl font-semibold text-gray-800 mb-4">
            2. 组合式函数 (Composables)
          </h2>
          <p class="text-gray-600 mb-4">
            创建可复用的逻辑函数，提高代码的可维护性。
          </p>
          
          <div class="space-y-6">
            <!-- 示例组合式函数 -->
            <div class="bg-gray-50 p-4 rounded-lg">
              <h3 class="text-lg font-semibold text-gray-700 mb-3">useCounter 组合式函数</h3>
              <div class="bg-white p-4 rounded border-l-4 border-blue-400">
                <p class="text-sm text-gray-600 mb-2">功能：计数器逻辑复用</p>
                <div class="flex items-center gap-4">
                  <span class="text-2xl font-bold text-blue-600">{{ counter }}</span>
                  <div class="flex gap-2">
                    <button @click="increment" class="btn btn-primary">+</button>
                    <button @click="decrement" class="btn btn-secondary">-</button>
                    <button @click="reset" class="bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded-lg">重置</button>
                  </div>
                </div>
              </div>
            </div>
            
            <!-- 表单验证组合式函数 -->
            <div class="bg-gray-50 p-4 rounded-lg">
              <h3 class="text-lg font-semibold text-gray-700 mb-3">useForm 组合式函数</h3>
              <div class="space-y-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">邮箱地址</label>
                  <input 
                    v-model="email" 
                    type="email" 
                    class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    :class="emailError ? 'border-red-500' : 'border-gray-300'"
                    placeholder="请输入邮箱"
                  />
                  <p v-if="emailError" class="text-red-500 text-sm mt-1">{{ emailError }}</p>
                </div>
                
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">密码</label>
                  <input 
                    v-model="password" 
                    type="password" 
                    class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    :class="passwordError ? 'border-red-500' : 'border-gray-300'"
                    placeholder="请输入密码"
                  />
                  <p v-if="passwordError" class="text-red-500 text-sm mt-1">{{ passwordError }}</p>
                </div>
                
                <button 
                  @click="validateForm" 
                  class="btn btn-primary"
                  :disabled="!isFormValid"
                >
                  验证表单
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- 3. 状态管理 -->
        <div class="card">
          <h2 class="text-2xl font-semibold text-gray-800 mb-4">
            3. 状态管理实践
          </h2>
          <p class="text-gray-600 mb-4">
            使用Provide/Inject和组合式函数管理全局状态。
          </p>
          
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <!-- 主题管理 -->
            <div class="space-y-4">
              <h3 class="text-lg font-semibold text-gray-700">主题管理</h3>
              <div class="space-y-3">
                <div class="flex gap-2">
                  <button 
                    v-for="theme in themes" 
                    :key="theme.id"
                    @click="setTheme(theme.id)"
                    class="px-3 py-2 rounded-lg text-sm font-medium transition-colors"
                    :class="currentTheme === theme.id 
                      ? 'bg-blue-500 text-white' 
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'"
                  >
                    {{ theme.name }}
                  </button>
                </div>
                
                <div class="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg">
                  <p class="text-gray-800 dark:text-white">
                    当前主题：{{ currentTheme }}
                  </p>
                </div>
              </div>
            </div>
            
            <!-- 用户状态 -->
            <div class="space-y-4">
              <h3 class="text-lg font-semibold text-gray-700">用户状态</h3>
              <div class="space-y-3">
                <div v-if="user" class="bg-green-50 p-4 rounded-lg">
                  <p class="text-green-800">已登录：{{ user.name }}</p>
                  <p class="text-sm text-green-600">{{ user.email }}</p>
                </div>
                <div v-else class="bg-gray-50 p-4 rounded-lg">
                  <p class="text-gray-600">未登录</p>
                </div>
                
                <div class="flex gap-2">
                  <button 
                    v-if="!user" 
                    @click="login" 
                    class="btn btn-primary"
                  >
                    模拟登录
                  </button>
                  <button 
                    v-else 
                    @click="logout" 
                    class="btn btn-secondary"
                  >
                    退出登录
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 4. 性能优化 -->
        <div class="card">
          <h2 class="text-2xl font-semibold text-gray-800 mb-4">
            4. 性能优化技巧
          </h2>
          <p class="text-gray-600 mb-4">
            学习Vue 3和Tailwind CSS的性能优化最佳实践。
          </p>
          
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <!-- Vue性能优化 -->
            <div class="space-y-4">
              <h3 class="text-lg font-semibold text-gray-700">Vue性能优化</h3>
              <div class="space-y-3">
                <div class="bg-blue-50 p-3 rounded-lg">
                  <p class="font-medium text-blue-800 mb-1">v-memo 优化</p>
                  <p class="text-sm text-blue-600">避免不必要的重新渲染</p>
                </div>
                <div class="bg-green-50 p-3 rounded-lg">
                  <p class="font-medium text-green-800 mb-1">shallowRef</p>
                  <p class="text-sm text-green-600">大对象的浅层响应式</p>
                </div>
                <div class="bg-purple-50 p-3 rounded-lg">
                  <p class="font-medium text-purple-800 mb-1">异步组件</p>
                  <p class="text-sm text-purple-600">按需加载组件</p>
                </div>
              </div>
            </div>
            
            <!-- Tailwind性能优化 -->
            <div class="space-y-4">
              <h3 class="text-lg font-semibold text-gray-700">Tailwind性能优化</h3>
              <div class="space-y-3">
                <div class="bg-orange-50 p-3 rounded-lg">
                  <p class="font-medium text-orange-800 mb-1">PurgeCSS</p>
                  <p class="text-sm text-orange-600">移除未使用的CSS</p>
                </div>
                <div class="bg-red-50 p-3 rounded-lg">
                  <p class="font-medium text-red-800 mb-1">JIT模式</p>
                  <p class="text-sm text-red-600">即时编译，更快的构建</p>
                </div>
                <div class="bg-indigo-50 p-3 rounded-lg">
                  <p class="font-medium text-indigo-800 mb-1">组件提取</p>
                  <p class="text-sm text-indigo-600">复用常用样式组合</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 5. 实际项目示例 -->
        <div class="card">
          <h2 class="text-2xl font-semibold text-gray-800 mb-4">
            5. 实际项目示例：待办事项应用
          </h2>
          <p class="text-gray-600 mb-4">
            综合运用所学知识，创建一个完整的待办事项应用。
          </p>
          
          <div class="space-y-6">
            <!-- 添加任务 -->
            <div class="flex gap-2">
              <input 
                v-model="newTask" 
                @keyup.enter="addTask"
                type="text" 
                placeholder="添加新任务..."
                class="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button @click="addTask" class="btn btn-primary">添加</button>
            </div>
            
            <!-- 任务列表 -->
            <div class="space-y-2">
              <div 
                v-for="task in tasks" 
                :key="task.id"
                class="flex items-center gap-3 p-3 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow"
              >
                <input 
                  type="checkbox" 
                  :checked="task.completed"
                  @change="toggleTask(task.id)"
                  class="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                />
                <span 
                  class="flex-1"
                  :class="task.completed ? 'line-through text-gray-500' : 'text-gray-800'"
                >
                  {{ task.text }}
                </span>
                <button 
                  @click="deleteTask(task.id)"
                  class="text-red-500 hover:text-red-700"
                >
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                  </svg>
                </button>
              </div>
            </div>
            
            <!-- 统计信息 -->
            <div class="flex justify-between items-center text-sm text-gray-600">
              <span>总计：{{ tasks.length }} 项</span>
              <span>已完成：{{ completedTasks }} 项</span>
              <span>完成率：{{ completionRate }}%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, provide, inject } from 'vue'

// 1. 组合式函数示例
const useCounter = (initialValue = 0) => {
  const count = ref(initialValue)
  
  const increment = () => count.value++
  const decrement = () => count.value--
  const reset = () => count.value = initialValue
  
  return {
    count,
    increment,
    decrement,
    reset
  }
}

const { count: counter, increment, decrement, reset } = useCounter(0)

// 2. 表单验证组合式函数
const useForm = () => {
  const email = ref('')
  const password = ref('')
  const emailError = ref('')
  const passwordError = ref('')
  
  const validateEmail = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!email.value) {
      emailError.value = '邮箱不能为空'
      return false
    } else if (!emailRegex.test(email.value)) {
      emailError.value = '请输入有效的邮箱地址'
      return false
    } else {
      emailError.value = ''
      return true
    }
  }
  
  const validatePassword = () => {
    if (!password.value) {
      passwordError.value = '密码不能为空'
      return false
    } else if (password.value.length < 6) {
      passwordError.value = '密码长度至少6位'
      return false
    } else {
      passwordError.value = ''
      return true
    }
  }
  
  const isFormValid = computed(() => {
    return email.value && password.value && !emailError.value && !passwordError.value
  })
  
  const validateForm = () => {
    const emailValid = validateEmail()
    const passwordValid = validatePassword()
    return emailValid && passwordValid
  }
  
  return {
    email,
    password,
    emailError,
    passwordError,
    isFormValid,
    validateForm
  }
}

const { email, password, emailError, passwordError, isFormValid, validateForm } = useForm()

// 3. 主题管理
const themes = [
  { id: 'light', name: '浅色' },
  { id: 'dark', name: '深色' },
  { id: 'blue', name: '蓝色' }
]

const currentTheme = ref('light')

const setTheme = (theme) => {
  currentTheme.value = theme
  // 这里可以添加实际的主题切换逻辑
}

// 4. 用户状态管理
const user = ref(null)

const login = () => {
  user.value = {
    name: '测试用户',
    email: 'test@example.com'
  }
}

const logout = () => {
  user.value = null
}

// 5. 待办事项应用
const newTask = ref('')
const tasks = ref([
  { id: 1, text: '学习Vue 3基础语法', completed: false },
  { id: 2, text: '掌握Tailwind CSS', completed: true },
  { id: 3, text: '完成项目练习', completed: false }
])

const addTask = () => {
  if (newTask.value.trim()) {
    tasks.value.push({
      id: Date.now(),
      text: newTask.value.trim(),
      completed: false
    })
    newTask.value = ''
  }
}

const toggleTask = (id) => {
  const task = tasks.value.find(t => t.id === id)
  if (task) {
    task.completed = !task.completed
  }
}

const deleteTask = (id) => {
  const index = tasks.value.findIndex(t => t.id === id)
  if (index > -1) {
    tasks.value.splice(index, 1)
  }
}

const completedTasks = computed(() => {
  return tasks.value.filter(t => t.completed).length
})

const completionRate = computed(() => {
  if (tasks.value.length === 0) return 0
  return Math.round((completedTasks.value / tasks.value.length) * 100)
})
</script> 