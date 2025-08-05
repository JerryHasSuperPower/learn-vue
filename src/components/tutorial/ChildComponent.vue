<template>
  <div class="bg-white border-2 border-dashed border-green-300 p-4 rounded-lg">
    <h3 class="text-lg font-semibold text-green-700 mb-3">子组件</h3>
    
    <!-- 显示从父组件接收的props -->
    <div class="space-y-3 mb-4">
      <div class="bg-green-50 p-3 rounded">
        <p class="text-sm text-green-600 mb-1">接收到的消息：</p>
        <p class="font-medium text-green-800">{{ message }}</p>
      </div>
      
      <div class="bg-blue-50 p-3 rounded">
        <p class="text-sm text-blue-600 mb-1">接收到的计数：</p>
        <p class="text-2xl font-bold text-blue-800">{{ count }}</p>
      </div>
    </div>
    
    <!-- 子组件内部状态 -->
    <div class="space-y-3 mb-4">
      <div class="flex items-center gap-2">
        <label class="text-sm font-medium text-gray-700">子组件输入：</label>
        <input 
          v-model="childInput" 
          type="text" 
          class="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
          placeholder="输入一些内容..."
        />
      </div>
      
      <div class="bg-yellow-50 p-3 rounded">
        <p class="text-sm text-yellow-600 mb-1">子组件内部状态：</p>
        <p class="font-medium text-yellow-800">{{ childInput || '还没有输入' }}</p>
      </div>
    </div>
    
    <!-- 向父组件发送事件 -->
    <div class="space-y-2">
      <p class="text-sm font-medium text-gray-700">向父组件发送事件：</p>
      <div class="flex gap-2 flex-wrap">
        <button 
          @click="sendMessage" 
          class="btn btn-primary"
        >
          发送消息
        </button>
        <button 
          @click="incrementCount" 
          class="btn btn-secondary"
        >
          增加计数
        </button>
        <button 
          @click="sendCustomEvent" 
          class="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200"
        >
          发送自定义事件
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, inject, onMounted } from 'vue'

// 定义props
const props = defineProps({
  message: {
    type: String,
    default: '默认消息'
  },
  count: {
    type: Number,
    default: 0
  }
})

// 定义emits
const emit = defineEmits(['update-count', 'child-message', 'custom-event'])

// 子组件内部状态
const childInput = ref('')

// 注入全局主题（演示provide/inject）
const theme = inject('theme', ref('light'))

// 向父组件发送事件的方法
const sendMessage = () => {
  const message = childInput.value || '来自子组件的消息'
  emit('child-message', {
    message,
    timestamp: new Date().toLocaleTimeString()
  })
}

const incrementCount = () => {
  const newCount = props.count + 1
  emit('update-count', newCount)
}

const sendCustomEvent = () => {
  emit('custom-event', {
    type: 'custom',
    data: {
      input: childInput.value,
      theme: theme.value,
      timestamp: new Date().toISOString()
    }
  })
}

// 生命周期钩子
onMounted(() => {
  console.log('子组件已挂载')
  console.log('当前主题：', theme.value)
})
</script> 