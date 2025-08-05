<template>
  <div class="flex min-h-screen bg-gray-50">
    <!-- 
      侧边栏容器
      fixed: 固定定位
      left-0: 贴左边
      top-0: 贴顶部
      h-full: 全高
      w-64: 宽度64单位 (width: 16rem / 256px)
      bg-white: 白色背景
      shadow-lg: 大阴影效果
      z-50: 高层级确保在其他元素之上
      transform: 变换属性，用于移动端滑动效果
      transition-transform: 变换过渡动画
      duration-300: 过渡持续时间300ms
    -->
    <div 
      class="fixed left-0 top-0 h-full w-64 bg-white shadow-lg z-50 transform transition-transform duration-300"
      :class="showSidebar ? 'translate-x-0' : '-translate-x-full'"
    >
      <!-- 侧边栏头部 -->
      <div class="p-6 border-b border-gray-200">
        <div class="flex items-center justify-between">
          <!-- 
            标题样式
            text-xl: 字体大小为xl
            font-bold: 粗体字重
            text-gray-900: 深灰色文字
          -->
          <h1 class="text-xl font-bold text-gray-900">Vue + Tailwind</h1>
          <!-- 关闭按钮 (移动端) -->
          <button 
            @click="toggleSidebar"
            class="lg:hidden p-1 rounded-lg text-gray-500 hover:text-gray-700 hover:bg-gray-100"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button>
        </div>
        <p class="text-sm text-gray-600 mt-2">互动式教学项目</p>
      </div>
      
      <!-- 章节导航 -->
      <nav class="p-4">
        <h2 class="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">
          教学章节
        </h2>
        <div class="space-y-2">
          <!-- 
            章节按钮样式
            w-full: 全宽
            text-left: 左对齐文本
            px-4: 左右内边距4单位
            py-3: 上下内边距3单位
            rounded-lg: 大圆角
            font-medium: 中等字重
            transition-colors: 颜色过渡动画
            duration-200: 过渡持续时间200ms
            
            激活状态: bg-blue-50 text-blue-700 border-l-4 border-blue-500
            - bg-blue-50: 极浅蓝色背景
            - text-blue-700: 蓝色文字
            - border-l-4: 左边框4px宽
            - border-blue-500: 蓝色边框
            
            非激活状态: text-gray-700 hover:bg-gray-50
            - text-gray-700: 深灰色文字
            - hover:bg-gray-50: 悬停时浅灰色背景
          -->
          <button 
            v-for="chapter in chapters" 
            :key="chapter.id"
            @click="selectChapter(chapter.id)"
            class="w-full text-left px-4 py-3 rounded-lg font-medium transition-colors duration-200 group"
            :class="currentChapter === chapter.id 
              ? 'bg-blue-50 text-blue-700 border-l-4 border-blue-500' 
              : 'text-gray-700 hover:bg-gray-50 border-l-4 border-transparent'"
          >
            <div class="flex items-center">
              <!-- 章节图标 -->
              <div 
                class="w-8 h-8 rounded-full flex items-center justify-center mr-3 text-sm font-bold"
                :class="currentChapter === chapter.id 
                  ? 'bg-blue-100 text-blue-600' 
                  : 'bg-gray-100 text-gray-600 group-hover:bg-gray-200'"
              >
                {{ chapter.id.replace('chapter', '') }}
              </div>
              <div class="flex-1">
                <div class="font-medium">{{ chapter.title.split('：')[1] || chapter.title }}</div>
                <div class="text-xs text-gray-500 mt-1">{{ chapter.description }}</div>
              </div>
            </div>
          </button>
        </div>
      </nav>
      
      <!-- 侧边栏底部 -->
      <div class="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200 bg-gray-50">
        <div class="text-xs text-gray-500 text-center">
          <p>Vue 3 + Tailwind CSS</p>
          <p class="mt-1">互动式学习教程</p>
        </div>
      </div>
    </div>
    
    <!-- 遮罩层 (移动端) -->
    <div 
      v-if="showSidebar" 
      @click="toggleSidebar"
      class="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
    ></div>
    
    <!-- 主内容区域 -->
    <div class="flex-1 lg:ml-64">
      <!-- 顶部工具栏 -->
      <div class="bg-white shadow-sm border-b border-gray-200 px-4 py-3 lg:px-6">
        <div class="flex items-center justify-between">
          <!-- 移动端菜单按钮 -->
          <button 
            @click="toggleSidebar"
            class="lg:hidden p-2 rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-100"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
            </svg>
          </button>
          
          <!-- 当前章节信息 -->
          <div class="flex-1 lg:flex-none">
            <h2 class="text-lg font-semibold text-gray-900">
              {{ getCurrentChapterTitle() }}
            </h2>
            <p class="text-sm text-gray-600 hidden sm:block">
              {{ getCurrentChapterDescription() }}
            </p>
          </div>
          
          <!-- 章节导航按钮 -->
          <div class="hidden md:flex items-center space-x-2">
            <button 
              @click="previousChapter"
              :disabled="!hasPreviousChapter"
              class="px-3 py-2 text-sm font-medium rounded-lg transition-colors duration-200"
              :class="hasPreviousChapter 
                ? 'text-gray-700 hover:bg-gray-100' 
                : 'text-gray-400 cursor-not-allowed'"
            >
              ← 上一章
            </button>
            <button 
              @click="nextChapter"
              :disabled="!hasNextChapter"
              class="px-3 py-2 text-sm font-medium rounded-lg transition-colors duration-200"
              :class="hasNextChapter 
                ? 'text-gray-700 hover:bg-gray-100' 
                : 'text-gray-400 cursor-not-allowed'"
            >
              下一章 →
            </button>
          </div>
        </div>
      </div>
      
      <!-- 内容区域 -->
      <div class="p-4 lg:p-6">
        <component :is="currentComponent" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import Chapter1 from './Chapter1.vue'
import Chapter2 from './Chapter2.vue'
import Chapter3 from './Chapter3.vue'
import Chapter4 from './Chapter4.vue'
import Chapter5 from './Chapter5.vue'

// 章节配置
const chapters = [
  {
    id: 'chapter1',
    title: '第一章：Vue基础语法',
    component: Chapter1,
    description: '响应式数据、双向绑定、条件渲染、列表渲染'
  },
  {
    id: 'chapter2', 
    title: '第二章：组件通信',
    component: Chapter2,
    description: 'Props、Emits、生命周期、Provide/Inject'
  },
  {
    id: 'chapter3',
    title: '第三章：Tailwind高级用法',
    component: Chapter3,
    description: '响应式设计、状态变体、动画效果、暗色模式'
  },
  {
    id: 'chapter4',
    title: '第四章：项目开发实践',
    component: Chapter4,
    description: '项目架构、组合式函数、状态管理、性能优化'
  },
  {
    id: 'chapter5',
    title: '第五章：Vue Router',
    component: Chapter5,
    description: '路由管理、导航守卫、嵌套路由、程序化导航'
  }
]

// 状态
const currentChapter = ref('chapter1')
const showSidebar = ref(false)

// 计算当前组件
const currentComponent = computed(() => {
  const chapter = chapters.find(c => c.id === currentChapter.value)
  return chapter ? chapter.component : Chapter1
})

// 获取当前章节信息
const getCurrentChapter = () => {
  return chapters.find(c => c.id === currentChapter.value) || chapters[0]
}

const getCurrentChapterTitle = () => {
  return getCurrentChapter().title
}

const getCurrentChapterDescription = () => {
  return getCurrentChapter().description
}

// 章节导航
const getCurrentChapterIndex = () => {
  return chapters.findIndex(c => c.id === currentChapter.value)
}

const hasPreviousChapter = computed(() => {
  return getCurrentChapterIndex() > 0
})

const hasNextChapter = computed(() => {
  return getCurrentChapterIndex() < chapters.length - 1
})

const previousChapter = () => {
  const currentIndex = getCurrentChapterIndex()
  if (currentIndex > 0) {
    currentChapter.value = chapters[currentIndex - 1].id
  }
}

const nextChapter = () => {
  const currentIndex = getCurrentChapterIndex()
  if (currentIndex < chapters.length - 1) {
    currentChapter.value = chapters[currentIndex + 1].id
  }
}

// 选择章节
const selectChapter = (chapterId) => {
  currentChapter.value = chapterId
  // 移动端选择章节后自动关闭侧边栏
  if (window.innerWidth < 1024) {
    showSidebar.value = false
  }
}

// 切换侧边栏
const toggleSidebar = () => {
  showSidebar.value = !showSidebar.value
}

// 桌面端默认显示侧边栏

const handleResize = () => {
  if (window.innerWidth >= 1024) {
    showSidebar.value = true
  } else {
    showSidebar.value = false
  }
}

onMounted(() => {
  handleResize()
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
})
</script> 