<template>
  <div class="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 p-8">
    <div class="max-w-4xl mx-auto">
      <div class="text-center mb-12">
        <h1 class="text-4xl font-bold text-gray-900 mb-4">ℹ️ 关于我们</h1>
        <p class="text-xl text-gray-600">了解我们的使命和愿景</p>
      </div>
      
      <div class="bg-white rounded-lg shadow-lg p-8">
        <h2 class="text-2xl font-semibold text-gray-800 mb-4">我们的故事</h2>
        <p class="text-gray-600 mb-6">
          这是一个Vue Router教学示例应用。我们致力于帮助开发者学习和掌握Vue.js路由管理的核心概念。
        </p>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="p-4 bg-green-50 rounded-lg">
            <h3 class="text-lg font-semibold text-green-800 mb-2">我们的使命</h3>
            <p class="text-green-700">提供最优质的Vue.js学习资源</p>
          </div>
          
          <div class="p-4 bg-blue-50 rounded-lg">
            <h3 class="text-lg font-semibold text-blue-800 mb-2">我们的愿景</h3>
            <p class="text-blue-700">让每个人都能轻松学会现代前端开发</p>
          </div>
        </div>
        
        <div class="mt-8 text-center">
          <router-link to="/" class="btn btn-primary">返回首页</router-link>
        </div>
      </div>
    </div>
  </div>
</template>