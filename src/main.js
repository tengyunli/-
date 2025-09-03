import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

//引入样式初始化文件
import './styles/common.scss'

// 定义懒加载插件
import { useIntersectionObserver } from '@vueuse/core'

// 全局指令注册
import { directivePlugin } from '@/directives'

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(directivePlugin)
app.mount('#app')

