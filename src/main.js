// 文件路径：src/main.js
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
// 🌟 激活全局样式的关键
import './assets/main.css'

const app = createApp(App)
app.use(router)
app.mount('#app')