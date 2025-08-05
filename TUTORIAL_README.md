# Vue.js + Tailwind CSS 完整教学项目

这是一个基于Vue 3和Tailwind CSS的完整教学项目，通过实际示例帮助你掌握现代前端开发技术。

## 🎯 学习目标

通过这个项目，你将学会：

- **Vue 3 组合式API**：响应式数据、生命周期、组件通信
- **Tailwind CSS**：实用优先的CSS框架，快速构建现代UI
- **组件化开发**：可复用组件的设计和实现
- **响应式设计**：适配不同屏幕尺寸的布局
- **现代前端工具链**：Vite、PostCSS等

## 📚 教学章节

### 第一章：Vue基础语法与Tailwind CSS入门

**学习内容：**
- 响应式数据 (`ref()`, `reactive()`)
- 双向数据绑定 (`v-model`)
- 条件渲染 (`v-if`, `v-show`)
- 列表渲染 (`v-for`)
- Tailwind CSS基础类使用

**实践示例：**
- 计数器组件
- 实时输入预览
- 动态列表管理
- 条件显示/隐藏

### 第二章：组件通信与生命周期

**学习内容：**
- Props父传子通信
- Emits子传父通信
- 生命周期钩子
- Provide/Inject跨层级通信

**实践示例：**
- 父子组件数据传递
- 事件监听和处理
- 生命周期日志记录
- 全局主题管理

### 第三章：Tailwind CSS高级用法

**学习内容：**
- 响应式设计 (`sm:`, `md:`, `lg:`, `xl:`)
- 状态变体 (`hover:`, `focus:`, `active:`)
- 自定义组件类 (`@layer components`)
- 动画和过渡效果
- 暗色模式支持

**实践示例：**
- 响应式网格布局
- 交互式按钮和表单
- 动画效果演示
- 主题切换功能

### 第四章：实际项目开发实践

**学习内容：**
- 项目架构设计
- 组合式函数 (Composables)
- 状态管理实践
- 性能优化技巧
- 实际项目示例（待办事项应用）

**实践示例：**
- 项目架构演示
- 组合式函数复用
- 状态管理实践
- 性能优化技巧

### 第五章：Vue Router 路由管理

**学习内容：**
- 路由基础概念和配置
- 动态路由和参数传递
- 路由守卫和权限控制
- 嵌套路由的使用
- 程序化导航
- 路由懒加载

**实践示例：**
- 基础路由导航
- 动态参数和查询参数
- 登录权限验证
- 多级嵌套路由
- 历史记录管理

## 🚀 快速开始

### 1. 启动开发服务器

```bash
npm run dev
```

访问 http://localhost:3001 查看教学项目

### 2. 项目结构

```
src/
├── components/
│   └── tutorial/
│       ├── TutorialNavigator.vue    # 主导航组件
│       ├── Chapter1.vue             # 第一章：Vue基础语法
│       ├── Chapter2.vue             # 第二章：组件通信
│       ├── Chapter3.vue             # 第三章：Tailwind高级用法
│       ├── ChildComponent.vue       # 子组件示例
│       └── LifecycleDemo.vue        # 生命周期演示
├── assets/
│   └── main.css                     # Tailwind CSS配置
├── App.vue                          # 主应用组件
└── main.js                          # 应用入口
```

## 🛠️ 技术栈

- **Vue 3.4.29** - 渐进式JavaScript框架
- **Tailwind CSS** - 实用优先的CSS框架
- **Vite 5.3.1** - 现代前端构建工具
- **PostCSS** - CSS处理工具

## 📖 详细学习指南

### Vue 3 组合式API核心概念

#### 1. 响应式数据

```javascript
import { ref, reactive } from 'vue'

// 使用 ref 创建响应式数据
const count = ref(0)
const message = ref('')

// 使用 reactive 创建响应式对象
const state = reactive({
  name: 'Vue',
  version: '3.4.29'
})
```

#### 2. 计算属性和监听器

```javascript
import { computed, watch } from 'vue'

// 计算属性
const doubleCount = computed(() => count.value * 2)

// 监听器
watch(count, (newValue, oldValue) => {
  console.log(`计数从 ${oldValue} 变为 ${newValue}`)
})
```

#### 3. 生命周期钩子

```javascript
import { onMounted, onUnmounted, onUpdated } from 'vue'

onMounted(() => {
  console.log('组件已挂载')
})

onUpdated(() => {
  console.log('组件已更新')
})

onUnmounted(() => {
  console.log('组件即将卸载')
})
```

### Tailwind CSS 核心概念

#### 1. 响应式设计

```html
<!-- 响应式网格 -->
<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
  <div>手机：1列</div>
  <div>平板：2列</div>
  <div>桌面：4列</div>
</div>
```

#### 2. 状态变体

```html
<!-- 按钮状态 -->
<button class="bg-blue-500 hover:bg-blue-600 focus:ring-4 focus:ring-blue-200 active:bg-blue-700">
  交互按钮
</button>
```

#### 3. 自定义组件类

```css
@layer components {
  .btn {
    @apply px-4 py-2 rounded-lg font-medium transition-colors duration-200;
  }
  
  .btn-primary {
    @apply bg-blue-600 text-white hover:bg-blue-700;
  }
}
```

## 🎨 设计模式

### 1. 组件设计原则

- **单一职责**：每个组件只负责一个功能
- **可复用性**：组件应该可以在不同场景下复用
- **可组合性**：组件可以组合成更复杂的组件
- **可测试性**：组件应该易于测试

### 2. 状态管理

- **本地状态**：使用 `ref` 和 `reactive`
- **组件间通信**：使用 Props 和 Emits
- **全局状态**：使用 Provide/Inject 或 Pinia

### 3. 样式组织

- **实用优先**：优先使用 Tailwind 工具类
- **组件样式**：使用 `@layer components` 创建可复用样式
- **响应式设计**：使用 Tailwind 响应式前缀

## 🔧 开发技巧

### 1. Vue 3 最佳实践

- 使用组合式API编写逻辑
- 合理使用 `ref` 和 `reactive`
- 及时清理副作用
- 使用 TypeScript 获得更好的类型安全

### 2. Tailwind CSS 最佳实践

- 优先使用工具类，避免自定义CSS
- 使用 `@apply` 创建可复用组件
- 合理使用响应式前缀
- 保持类名的可读性

### 3. 性能优化

- 使用 `v-memo` 优化列表渲染
- 合理使用 `v-if` 和 `v-show`
- 避免在模板中使用复杂表达式
- 使用 `shallowRef` 和 `shallowReactive` 优化大对象

## 📝 练习建议

1. **基础练习**：修改现有示例，添加新功能
2. **组件练习**：创建新的可复用组件
3. **布局练习**：使用Tailwind创建不同的页面布局
4. **交互练习**：添加更多动画和过渡效果
5. **项目练习**：基于学到的知识创建完整项目

## 🎯 下一步学习

完成这个教学项目后，建议继续学习：

- **Vue Router**：单页面应用路由管理
- **Pinia**：状态管理库
- **Vue Test Utils**：组件测试
- **TypeScript**：类型安全的JavaScript
- **Nuxt.js**：全栈Vue框架

## 🤝 贡献

欢迎提交Issue和Pull Request来改进这个教学项目！

## 📄 许可证

MIT License

---

**开始你的Vue + Tailwind CSS学习之旅吧！** 🚀 