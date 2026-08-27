import { createRouter, createWebHistory } from 'vue-router'

// 홈은 첫 화면이라 미리 불러오고, 나머지는 Lazy Loading 한다.
import WeatherHomeView from '../views/WeatherHomeView.vue'

const routes = [
    {
        path: '/',
        name: 'home',
        component: WeatherHomeView,
    },
    {
        // :cityId 파라미터를 받는 동적 경로
        path: '/weather/:cityId',
        name: 'weather-detail',
        component: () => import('../views/WeatherDetailView.vue'),
    },
    {
        path: '/about',
        name: 'about',
        component: () => import('../views/WeatherAboutView.vue'),
    },
    {
        // [추가] 본인 view: 최근 조회한 도시 목록
        path: '/recent',
        name: 'recent',
        component: () => import('../views/WeatherRecentView.vue'),
    },
    {
        // 정의되지 않은 경로 접근 시 (Catch-all Route)
        path: '/:pathMatch(.*)*',
        name: 'not-found',
        component: () => import('../views/NotFoundView.vue'),
    },
]

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes,
})

export default router
