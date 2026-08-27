import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'

const app = createApp(App)

app.use(createPinia()) // 스토어 전역 주입
app.use(router) // 라우터 인스턴스 전역 주입
app.mount('#app')
