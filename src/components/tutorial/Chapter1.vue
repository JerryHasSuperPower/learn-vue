<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8">
    <div class="max-w-4xl mx-auto px-4">
      <!-- 标题部分 -->
      <div class="text-center mb-12">
        <h1 class="text-4xl font-bold text-gray-900 mb-4">
          Vue.js + Tailwind CSS 教学
        </h1>
        <p class="text-xl text-gray-600">
          第一章：Vue基础语法与Tailwind CSS入门
        </p>
      </div>

      <!-- 内容卡片 -->
      <div class="grid gap-8">
        <!-- 1. 响应式数据 -->
        <div class="card">
          <h2 class="text-2xl font-semibold text-gray-800 mb-4">
            1. 响应式数据 (Reactive Data)
          </h2>
          <p class="text-gray-600 mb-4">
            在Vue 3中，我们使用 <code class="bg-gray-100 px-2 py-1 rounded">ref()</code> 和 
            <code class="bg-gray-100 px-2 py-1 rounded">reactive()</code> 来创建响应式数据。
          </p>
          
          <div class="bg-gray-50 p-4 rounded-lg mb-4">
            <p class="text-sm text-gray-500 mb-2">当前计数：</p>
            <p class="text-3xl font-bold text-blue-600 mb-4">{{ count }}</p>
            <div class="flex gap-2">
              <button 
                @click="increment" 
                class="btn btn-primary"
              >
                增加 (+1)
              </button>
              <button 
                @click="decrement" 
                class="btn btn-secondary"
              >
                减少 (-1)
              </button>
              <button 
                @click="reset" 
                class="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200"
              >
                重置
              </button>
            </div>
          </div>
        </div>

        <!-- 2. 双向绑定 -->
        <div class="card">
          <h2 class="text-2xl font-semibold text-gray-800 mb-4">
            2. 双向数据绑定 (v-model)
          </h2>
          <p class="text-gray-600 mb-4">
            使用 <code class="bg-gray-100 px-2 py-1 rounded">v-model</code> 实现表单输入的双向绑定。
          </p>
          
          <div class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                输入文本：
              </label>
              <input 
                v-model="message" 
                type="text" 
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="请输入一些文字..."
              />
            </div>
            
            <div class="bg-blue-50 p-4 rounded-lg">
              <p class="text-sm text-gray-600 mb-1">实时预览：</p>
              <p class="text-lg font-medium text-blue-800">
                {{ message || '还没有输入内容...' }}
              </p>
            </div>
          </div>
        </div>

        <!-- 3. 条件渲染 -->
        <div class="card">
          <h2 class="text-2xl font-semibold text-gray-800 mb-4">
            3. 条件渲染 (v-if, v-show)
          </h2>
          <p class="text-gray-600 mb-4">
            使用 <code class="bg-gray-100 px-2 py-1 rounded">v-if</code> 和 
            <code class="bg-gray-100 px-2 py-1 rounded">v-show</code> 控制元素的显示和隐藏。
          </p>
          
          <div class="space-y-4">
            <div class="flex gap-2">
              <button 
                @click="showContent = !showContent" 
                class="btn btn-primary"
              >
                {{ showContent ? '隐藏内容' : '显示内容' }}
              </button>
              <button 
                @click="toggleMode" 
                class="btn btn-secondary"
              >
                切换模式
              </button>
            </div>
            
            <div v-if="showContent" class="bg-green-50 p-4 rounded-lg border-l-4 border-green-400">
              <p class="text-green-800">
                ✅ 这是使用 v-if 显示的内容
              </p>
            </div>
            
            <div v-show="showContent" class="bg-yellow-50 p-4 rounded-lg border-l-4 border-yellow-400">
              <p class="text-yellow-800">
                ⚡ 这是使用 v-show 显示的内容
              </p>
            </div>
            
            <div class="text-sm text-gray-500">
              <p>当前模式：{{ currentMode }}</p>
              <p>v-if 会完全移除/添加DOM元素，v-show 只是切换CSS的display属性</p>
            </div>
          </div>
        </div>

        <!-- 4. 列表渲染 -->
        <div class="card">
          <h2 class="text-2xl font-semibold text-gray-800 mb-4">
            4. 列表渲染 (v-for)
          </h2>
          <p class="text-gray-600 mb-4">
            使用 <code class="bg-gray-100 px-2 py-1 rounded">v-for</code> 渲染数组和对象列表。
          </p>
          
          <div class="space-y-4">
            <div class="flex gap-2">
              <button 
                @click="addItem" 
                class="btn btn-primary"
              >
                添加项目
              </button>
              <button 
                @click="removeItem" 
                class="btn btn-secondary"
              >
                删除最后一项
              </button>
            </div>
            
            <div class="grid gap-2">
              <div 
                v-for="(item, index) in items" 
                :key="item.id"
                class="flex items-center justify-between bg-gray-50 p-3 rounded-lg"
              >
                <span class="text-gray-700">{{ index + 1 }}. {{ item.name }}</span>
                <button 
                  @click="removeItemById(item.id)"
                  class="text-red-500 hover:text-red-700 text-sm"
                >
                  删除
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'

// 1. 响应式数据
const count = ref(0)

const increment = () => {
  count.value++
}

const decrement = () => {
  count.value--
}

const reset = () => {
  count.value = 0
}

// 2. 双向绑定
const message = ref('')

// 3. 条件渲染
const showContent = ref(true)
const currentMode = ref('v-if')

const toggleMode = () => {
  currentMode.value = currentMode.value === 'v-if' ? 'v-show' : 'v-if'
}

// 4. 列表渲染
const items = ref([
  { id: 1, name: '学习Vue.js基础' },
  { id: 2, name: '掌握Tailwind CSS' },
  { id: 3, name: '构建响应式界面' }
])

let nextId = 4

const addItem = () => {
  items.value.push({
    id: nextId++,
    name: `新项目 ${nextId - 1}`
  })
}

const removeItem = () => {
  if (items.value.length > 0) {
    items.value.pop()
  }
}

const removeItemById = (id) => {
  const index = items.value.findIndex(item => item.id === id)
  if (index > -1) {
    items.value.splice(index, 1)
  }
}
</script> 