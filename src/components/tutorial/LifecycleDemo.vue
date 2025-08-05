<template>
  <div class="bg-white border-2 border-dashed border-blue-300 p-4 rounded-lg">
    <h3 class="text-lg font-semibold text-blue-700 mb-3">生命周期演示组件</h3>
    
    <div class="space-y-4">
      <!-- 组件状态 -->
      <div class="bg-blue-50 p-3 rounded">
        <p class="text-sm text-blue-600 mb-1">组件状态：</p>
        <p class="font-medium text-blue-800">
          挂载状态: {{ isMounted ? '已挂载' : '未挂载' }} | 
          更新次数: {{ updateCount }}
        </p>
      </div>
      
      <!-- 控制按钮 -->
      <div class="flex gap-2">
        <button 
          @click="triggerUpdate" 
          class="btn btn-primary"
        >
          触发更新
        </button>
        <button 
          @click="toggleVisibility" 
          class="btn btn-secondary"
        >
          {{ isVisible ? '隐藏' : '显示' }} 组件
        </button>
      </div>
      
      <!-- 显示区域 -->
      <div v-if="isVisible" class="bg-gray-50 p-3 rounded">
        <p class="text-sm text-gray-600">这是一个演示生命周期的组件</p>
        <p class="text-xs text-gray-500 mt-1">最后更新: {{ lastUpdate }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { 
  ref, 
  onMounted, 
  onUnmounted, 
  onUpdated, 
  onBeforeMount, 
  onBeforeUnmount,
  onBeforeUpdate
} from 'vue'

const emit = defineEmits(['log'])

// 组件状态
const isMounted = ref(false)
const isVisible = ref(true)
const updateCount = ref(0)
const lastUpdate = ref('')

// 生命周期钩子
onBeforeMount(() => {
  emit('log', { type: 'mounted', message: 'onBeforeMount: 组件即将挂载' })
})

onMounted(() => {
  isMounted.value = true
  emit('log', { type: 'mounted', message: 'onMounted: 组件已挂载' })
})

onBeforeUpdate(() => {
  emit('log', { type: 'updated', message: 'onBeforeUpdate: 组件即将更新' })
})

onUpdated(() => {
  emit('log', { type: 'updated', message: 'onUpdated: 组件已更新' })
})

onBeforeUnmount(() => {
  emit('log', { type: 'unmounted', message: 'onBeforeUnmount: 组件即将卸载' })
})

onUnmounted(() => {
  isMounted.value = false
  emit('log', { type: 'unmounted', message: 'onUnmounted: 组件已卸载' })
})

// 方法
const triggerUpdate = () => {
  updateCount.value++
  lastUpdate.value = new Date().toLocaleTimeString()
}

const toggleVisibility = () => {
  isVisible.value = !isVisible.value
}
</script> 