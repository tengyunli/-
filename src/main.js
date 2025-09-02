import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
//测试接口文件
import { getCategoryAPI } from '@/apis/testAPI'
getCategoryAPI().then(res => {
    console.log(res)
})
//引入样式初始化文件
import './styles/common.scss'

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')
