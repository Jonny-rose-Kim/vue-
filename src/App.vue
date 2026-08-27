<script setup>
import { computed } from 'vue'
import { RouterLink, RouterView, useRoute } from 'vue-router'
import { CloudOutlined } from '@ant-design/icons-vue'
import UnitToggler from './components/exercise/UnitToggler.vue'

const route = useRoute()

// 현재 주소에 해당하는 메뉴를 강조한다.
// '/weather/city_01' 처럼 상세로 들어가면 대시보드 메뉴를 켜 둔다.
const selectedKeys = computed(() => {
    if (route.path.startsWith('/about')) return ['/about']
    if (route.path.startsWith('/recent')) return ['/recent']
    return ['/']
})
</script>

<template>
    <a-layout class="app-layout">
        <a-layout-header class="app-header">
            <div class="brand">
                <CloudOutlined />
                <span class="brand-name">날씨 대시보드</span>
            </div>

            <a-menu mode="horizontal" theme="dark" :selected-keys="selectedKeys" class="app-menu">
                <a-menu-item key="/">
                    <RouterLink to="/">대시보드</RouterLink>
                </a-menu-item>
                <a-menu-item key="/about">
                    <RouterLink to="/about">서비스 소개</RouterLink>
                </a-menu-item>
                <a-menu-item key="/recent">
                    <RouterLink to="/recent">최근 조회</RouterLink>
                </a-menu-item>
            </a-menu>

            <!-- Navigation Bar 옆에 단위 변경 영역 -->
            <UnitToggler />
        </a-layout-header>

        <a-layout-content class="app-content">
            <div class="content-inner">
                <RouterView />
            </div>
        </a-layout-content>

        <a-layout-footer class="app-footer">
            SKALA Vue 실습 · 데이터 제공 OpenWeatherMap
        </a-layout-footer>
    </a-layout>
</template>

<style scoped>
.app-layout {
    min-height: 100vh;
}

.app-header {
    display: flex;
    align-items: center;
    gap: 16px;
    padding: 0 16px;
}

.brand {
    display: flex;
    align-items: center;
    gap: 8px;
    color: #fff;
    font-size: 16px;
    font-weight: 600;
    white-space: nowrap;
}

/* 좁은 화면에서는 브랜드 글자를 숨겨 메뉴 자리를 확보한다 */
@media (max-width: 575px) {
    .brand-name {
        display: none;
    }
}

.app-menu {
    flex: 1;
    min-width: 0;
}

.app-content {
    padding: 24px 16px;
}

.content-inner {
    max-width: 1280px;
    margin: 0 auto;
}

.app-footer {
    text-align: center;
}
</style>
