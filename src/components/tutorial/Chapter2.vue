<template>
  <div class="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 py-8">
    <div class="max-w-4xl mx-auto px-4">
      <!-- 标题部分 -->
      <div class="text-center mb-12">
        <h1 class="text-4xl font-bold text-gray-900 mb-4">
          Vue.js + Tailwind CSS 教学
        </h1>
        <p class="text-xl text-gray-600">
          第二章：组件通信与生命周期
        </p>
      </div>

      <!-- 内容卡片 -->
      <div class="grid gap-8">
        <!-- 1. Props 父传子 -->
        <div class="card">
          <h2 class="text-2xl font-semibold text-gray-800 mb-4">
            1. Props 父传子通信
          </h2>
          <p class="text-gray-600 mb-4">
            父组件通过 props 向子组件传递数据。
          </p>
          
          <div class="space-y-4">
            <div class="flex gap-4 items-center">
              <label class="text-sm font-medium text-gray-700">父组件数据：</label>
              <input 
                v-model="parentMessage" 
                type="text" 
                class="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="输入要传递给子组件的数据"
              />
            </div>
            
            <!-- 子组件 -->
            <ChildComponent 
              :message="parentMessage"
              :count="parentCount"
              @update-count="handleCountUpdate"
            />
          </div>
        </div>

        <!-- 2. Emits 子传父 -->
        <div class="card">
          <h2 class="text-2xl font-semibold text-gray-800 mb-4">
            2. Emits 子传父通信
          </h2>
          <p class="text-gray-600 mb-4">
            子组件通过 emits 向父组件发送事件和数据。
          </p>
          
          <div class="bg-blue-50 p-4 rounded-lg">
            <p class="text-sm text-gray-600 mb-2">来自子组件的事件：</p>
            <div class="space-y-2">
              <div 
                v-for="(event, index) in childEvents" 
                :key="index"
                class="bg-white p-2 rounded border-l-4 border-blue-400"
              >
                <span class="text-sm text-blue-600">{{ event.timestamp }}</span>
                <span class="ml-2 text-gray-800">{{ event.message }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- 3. 生命周期钩子 -->
        <div class="card">
          <h2 class="text-2xl font-semibold text-gray-800 mb-4">
            3. 生命周期钩子
          </h2>
          <p class="text-gray-600 mb-4">
            Vue 3 组合式 API 中的生命周期钩子。
          </p>
          
          <div class="space-y-4">
            <div class="flex gap-2">
              <button 
                @click="toggleLifecycleDemo" 
                class="btn btn-primary"
              >
                {{ showLifecycleDemo ? '隐藏' : '显示' }} 生命周期演示
              </button>
              <button 
                @click="clearLifecycleLogs" 
                class="btn btn-secondary"
              >
                清空日志
              </button>
            </div>
            
            <div v-if="showLifecycleDemo" class="bg-gray-50 p-4 rounded-lg">
              <LifecycleDemo @log="addLifecycleLog" />
            </div>
            
            <div class="bg-gray-50 p-4 rounded-lg max-h-64 overflow-y-auto">
              <p class="text-sm text-gray-600 mb-2">生命周期日志：</p>
              <div class="space-y-1">
                <div 
                  v-for="(log, index) in lifecycleLogs" 
                  :key="index"
                  class="text-sm p-2 rounded"
                  :class="getLogClass(log.type)"
                >
                  <span class="font-mono text-xs">{{ log.timestamp }}</span>
                  <span class="ml-2">{{ log.message }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 4. Provide/Inject -->
        <div class="card">
          <h2 class="text-2xl font-semibold text-gray-800 mb-4">
            4. Provide/Inject 跨层级通信
          </h2>
          <p class="text-gray-600 mb-4">
            用于跨多层组件传递数据，避免 props 逐层传递。
          </p>
          
          <div class="space-y-4">
            <div class="flex gap-4 items-center">
              <label class="text-sm font-medium text-gray-700">全局主题：</label>
              <select 
                v-model="globalTheme" 
                class="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value="light">浅色主题</option>
                <option value="dark">深色主题</option>
                <option value="blue">蓝色主题</option>
              </select>
            </div>
            
            <div class="border-2 border-dashed border-gray-300 p-4 rounded-lg">
              <p class="text-sm text-gray-500 mb-2">父组件 (Provider)</p>
              <div class="border-2 border-dashed border-blue-300 p-4 rounded-lg">
                <p class="text-sm text-blue-500 mb-2">中间组件</p>
                <div class="border-2 border-dashed border-green-300 p-4 rounded-lg">
                  <p class="text-sm text-green-500 mb-2">子组件 (Consumer)</p>
                  <div class="bg-gray-100 p-3 rounded">
                    <p class="text-sm">当前主题：<span class="font-semibold">{{ globalTheme }}</span></p>
                    <p class="text-xs text-gray-500">这个值通过 provide/inject 从父组件传递过来</p>
                  </div>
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
import { ref, provide, onMounted, onUnmounted } from 'vue'
import ChildComponent from './ChildComponent.vue'
import LifecycleDemo from './LifecycleDemo.vue'

// 1. Props 父传子
const parentMessage = ref('来自父组件的消息')
const parentCount = ref(0)

const handleCountUpdate = (newCount) => {
  parentCount.value = newCount
}

// 2. Emits 子传父
const childEvents = ref([])

const addChildEvent = (message) => {
  childEvents.value.push({
    message,
    timestamp: new Date().toLocaleTimeString()
  })
}

// 3. 生命周期
const showLifecycleDemo = ref(false)
const lifecycleLogs = ref([])

const toggleLifecycleDemo = () => {
  showLifecycleDemo.value = !showLifecycleDemo.value
}

const clearLifecycleLogs = () => {
  lifecycleLogs.value = []
}

const addLifecycleLog = (log) => {
  lifecycleLogs.value.push({
    ...log,
    timestamp: new Date().toLocaleTimeString()
  })
}

const getLogClass = (type) => {
  const classes = {
    mounted: 'bg-green-100 text-green-800',
    updated: 'bg-blue-100 text-blue-800',
    unmounted: 'bg-red-100 text-red-800'
  }
  return classes[type] || 'bg-gray-100 text-gray-800'
}

// 4. Provide/Inject
const globalTheme = ref('light')

// 提供全局主题数据
provide('theme', globalTheme)

// 生命周期钩子示例
onMounted(() => {
  console.log('父组件已挂载')
  addLifecycleLog({ type: 'mounted', message: '父组件已挂载' })
})

onUnmounted(() => {
  console.log('父组件即将卸载')
  addLifecycleLog({ type: 'unmounted', message: '父组件即将卸载' })
})
</script> 