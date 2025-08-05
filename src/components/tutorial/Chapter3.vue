<template>
  <div class="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100 py-8">
    <div class="max-w-6xl mx-auto px-4">
      <!-- 标题部分 -->
      <div class="text-center mb-12">
        <h1 class="text-4xl font-bold text-gray-900 mb-4">
          Vue.js + Tailwind CSS 教学
        </h1>
        <p class="text-xl text-gray-600">
          第三章：Tailwind CSS 高级用法与响应式设计
        </p>
      </div>

      <!-- 内容卡片 -->
      <div class="grid gap-8">
        <!-- 1. 响应式设计 -->
        <div class="card">
          <h2 class="text-2xl font-semibold text-gray-800 mb-4">
            1. 响应式设计 (Responsive Design)
          </h2>
          <p class="text-gray-600 mb-4">
            使用 Tailwind 的响应式前缀创建适配不同屏幕尺寸的布局。
          </p>
          
          <div class="space-y-4">
            <div class="bg-gray-50 p-4 rounded-lg">
              <p class="text-sm text-gray-600 mb-2">当前屏幕尺寸：</p>
              <div class="flex flex-wrap gap-2">
                <span class="px-2 py-1 bg-red-100 text-red-800 rounded text-xs">手机 (sm)</span>
                <span class="px-2 py-1 bg-yellow-100 text-yellow-800 rounded text-xs">平板 (md)</span>
                <span class="px-2 py-1 bg-green-100 text-green-800 rounded text-xs">桌面 (lg)</span>
                <span class="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs">大屏 (xl)</span>
              </div>
            </div>
            
            <!-- 响应式网格 -->
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div class="bg-red-100 p-4 rounded-lg text-center">
                <p class="font-semibold text-red-800">1列 (手机)</p>
                <p class="text-sm text-red-600">sm:2列 md:3列 lg:4列</p>
              </div>
              <div class="bg-yellow-100 p-4 rounded-lg text-center">
                <p class="font-semibold text-yellow-800">2列 (平板)</p>
                <p class="text-sm text-yellow-600">响应式布局</p>
              </div>
              <div class="bg-green-100 p-4 rounded-lg text-center">
                <p class="font-semibold text-green-800">3列 (桌面)</p>
                <p class="text-sm text-green-600">自动适配</p>
              </div>
              <div class="bg-blue-100 p-4 rounded-lg text-center">
                <p class="font-semibold text-blue-800">4列 (大屏)</p>
                <p class="text-sm text-blue-600">最佳体验</p>
              </div>
            </div>
          </div>
        </div>

        <!-- 2. 状态变体 -->
        <div class="card">
          <h2 class="text-2xl font-semibold text-gray-800 mb-4">
            2. 状态变体 (State Variants)
          </h2>
          <p class="text-gray-600 mb-4">
            使用 hover、focus、active 等状态变体创建交互效果。
          </p>
          
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <!-- 按钮状态 -->
            <div class="space-y-4">
              <h3 class="text-lg font-semibold text-gray-700">按钮状态</h3>
              <div class="space-y-3">
                <button class="w-full px-4 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 focus:ring-4 focus:ring-blue-200 active:bg-blue-700 transition-all duration-200">
                  悬停 + 聚焦 + 激活
                </button>
                <button class="w-full px-4 py-3 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 focus:ring-4 focus:ring-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200">
                  禁用状态
                </button>
              </div>
            </div>
            
            <!-- 输入框状态 -->
            <div class="space-y-4">
              <h3 class="text-lg font-semibold text-gray-700">输入框状态</h3>
              <div class="space-y-3">
                <input 
                  type="text" 
                  placeholder="聚焦时高亮"
                  class="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:ring-4 focus:ring-blue-200 transition-all duration-200"
                />
                <input 
                  type="text" 
                  placeholder="悬停时边框变色"
                  class="w-full px-4 py-3 border-2 border-gray-300 rounded-lg hover:border-gray-400 focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition-all duration-200"
                />
              </div>
            </div>
          </div>
        </div>

        <!-- 3. 自定义组件 -->
        <div class="card">
          <h2 class="text-2xl font-semibold text-gray-800 mb-4">
            3. 自定义组件类 (Custom Component Classes)
          </h2>
          <p class="text-gray-600 mb-4">
            在 CSS 中使用 @layer components 创建可复用的组件样式。
          </p>
          
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div class="text-center">
              <button class="btn btn-primary mb-2">主要按钮</button>
              <p class="text-sm text-gray-600">使用 .btn .btn-primary</p>
            </div>
            <div class="text-center">
              <button class="btn btn-secondary mb-2">次要按钮</button>
              <p class="text-sm text-gray-600">使用 .btn .btn-secondary</p>
            </div>
            <div class="text-center">
              <div class="card mb-2">
                <p class="text-sm">卡片组件</p>
              </div>
              <p class="text-sm text-gray-600">使用 .card</p>
            </div>
          </div>
        </div>

        <!-- 4. 动画和过渡 -->
        <div class="card">
          <h2 class="text-2xl font-semibold text-gray-800 mb-4">
            4. 动画和过渡效果
          </h2>
          <p class="text-gray-600 mb-4">
            使用 Tailwind 的动画类和自定义过渡效果。
          </p>
          
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <!-- 基础动画 -->
            <div class="space-y-4">
              <h3 class="text-lg font-semibold text-gray-700">基础动画</h3>
              <div class="space-y-3">
                <div class="flex items-center justify-center h-16 bg-blue-100 rounded-lg animate-pulse">
                  <span class="text-blue-800 font-semibold">脉冲动画</span>
                </div>
                <div class="flex items-center justify-center h-16 bg-green-100 rounded-lg animate-bounce">
                  <span class="text-green-800 font-semibold">弹跳动画</span>
                </div>
                <div class="flex items-center justify-center h-16 bg-purple-100 rounded-lg animate-spin">
                  <span class="text-purple-800 font-semibold">旋转动画</span>
                </div>
              </div>
            </div>
            
            <!-- 交互动画 -->
            <div class="space-y-4">
              <h3 class="text-lg font-semibold text-gray-700">交互动画</h3>
              <div class="space-y-3">
                <button 
                  @click="toggleAnimation"
                  class="w-full px-4 py-3 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-lg hover:scale-105 active:scale-95 transition-transform duration-200"
                >
                  悬停缩放
                </button>
                <div 
                  class="w-full h-16 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg cursor-pointer hover:rotate-3 transition-transform duration-300"
                  @click="rotateElement"
                >
                  <div class="flex items-center justify-center h-full text-white font-semibold">
                    点击旋转
                  </div>
                </div>
                <div 
                  class="w-full h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg cursor-pointer hover:translate-x-2 transition-transform duration-200"
                >
                  <div class="flex items-center justify-center h-full text-white font-semibold">
                    悬停移动
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 5. 暗色模式 -->
        <div class="card">
          <h2 class="text-2xl font-semibold text-gray-800 mb-4">
            5. 暗色模式支持
          </h2>
          <p class="text-gray-600 mb-4">
            使用 dark: 前缀创建暗色主题样式。
          </p>
          
          <div class="space-y-4">
            <div class="flex gap-2">
              <button 
                @click="toggleDarkMode" 
                class="btn btn-primary"
              >
                {{ isDarkMode ? '切换到浅色模式' : '切换到暗色模式' }}
              </button>
            </div>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div class="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-4 rounded-lg">
                <h3 class="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                  自适应卡片
                </h3>
                <p class="text-gray-600 dark:text-gray-300">
                  这个卡片会根据当前主题自动调整颜色。
                </p>
              </div>
              
              <div class="bg-gray-100 dark:bg-gray-900 p-4 rounded-lg">
                <h3 class="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                  深色背景
                </h3>
                <p class="text-gray-600 dark:text-gray-300">
                  在暗色模式下使用深色背景。
                </p>
              </div>
            </div>
          </div>
        </div>

        <!-- 6. 实用工具类组合 -->
        <div class="card">
          <h2 class="text-2xl font-semibold text-gray-800 mb-4">
            6. 实用工具类组合
          </h2>
          <p class="text-gray-600 mb-4">
            组合多个 Tailwind 类创建复杂的样式效果。
          </p>
          
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div class="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div class="bg-gradient-to-br from-blue-500 to-purple-600 p-6 text-white">
                <h3 class="text-lg font-semibold mb-2">渐变背景</h3>
                <p class="text-blue-100">悬停时阴影加深</p>
              </div>
            </div>
            
            <div class="relative overflow-hidden rounded-lg bg-white shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <div class="p-6">
                <h3 class="text-lg font-semibold text-gray-800 mb-2">悬停上移</h3>
                <p class="text-gray-600">鼠标悬停时向上移动</p>
              </div>
            </div>
            
            <div class="relative overflow-hidden rounded-lg bg-gradient-to-r from-green-400 to-blue-500 p-6 text-white transform hover:scale-105 transition-transform duration-300">
              <h3 class="text-lg font-semibold mb-2">缩放效果</h3>
              <p class="text-green-100">悬停时放大</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

// 暗色模式状态
const isDarkMode = ref(false)

// 动画状态
const animationActive = ref(false)

// 切换暗色模式
const toggleDarkMode = () => {
  isDarkMode.value = !isDarkMode.value
  if (isDarkMode.value) {
    document.documentElement.classList.add('dark')
  } else {
    document.documentElement.classList.remove('dark')
  }
}

// 切换动画
const toggleAnimation = () => {
  animationActive.value = !animationActive.value
}

// 旋转元素
const rotateElement = () => {
  // 这里可以添加更复杂的动画逻辑
  console.log('元素被点击了！')
}
</script> 