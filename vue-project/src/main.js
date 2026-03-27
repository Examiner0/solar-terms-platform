import { createApp } from 'vue'
import App from './App.vue'
import './style.css'

// 创建应用实例
const app = createApp(App)

// 可以在这里注册全局组件、指令、插件等
// app.component('ComponentName', Component)

// 挂载应用
app.mount('#app')

console.log('时序之轮应用已启动')