<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
    <div class="max-w-4xl mx-auto">
      <div class="text-center mb-12">
        <h1 class="text-4xl font-bold text-gray-900 mb-4">🏠 欢迎来到首页</h1>
        <p class="text-xl text-gray-600">这是一个Vue Router示例应用</p>
      </div>
      
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <router-link 
          to="/about" 
          class="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow"
        >
          <h3 class="text-lg font-semibold text-gray-800 mb-2">关于我们</h3>
          <p class="text-gray-600">了解我们的公司和团队</p>
        </router-link>
        
        <router-link 
          to="/products" 
          class="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow"
        >
          <h3 class="text-lg font-semibold text-gray-800 mb-2">产品列表</h3>
          <p class="text-gray-600">浏览我们的产品目录</p>
        </router-link>
        
        <router-link 
          to="/dashboard" 
          class="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow"
        >
          <h3 class="text-lg font-semibold text-gray-800 mb-2">仪表板</h3>
          <p class="text-gray-600">查看数据分析和报告</p>
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'

onMounted(() => {
  console.log('首页组件已挂载')
})
</script>