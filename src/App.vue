<script setup>
// 예전 실습 컴포넌트는 components/1일차 ~ 3일차 에 그대로 남아 있다.
// 지금은 라우터가 화면을 결정하므로 여기서 직접 import 하지 않는다.
import { RouterLink, RouterView } from 'vue-router'
import UnitToggler from './components/exercise/UnitToggler.vue'
</script>

<template>
    <header>
        <nav>
            <RouterLink to="/">날씨 대시보드</RouterLink>
            <RouterLink to="/about">서비스 소개</RouterLink>
            <RouterLink to="/recent">최근 조회</RouterLink>
        </nav>

        <!-- Navigation Bar 옆에 단위 변경 영역 -->
        <UnitToggler />
    </header>

    <main>
        <RouterView />
    </main>
</template>

<style scoped>
header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid;
    padding-bottom: 10px;
    margin-bottom: 20px;
}

nav {
    display: flex;
    gap: 10px;
}

/* '/' 는 모든 경로의 접두사라 router-link-active 가 항상 붙는다. 정확히 일치할 때만 표시 */
nav a.router-link-exact-active {
    font-weight: bold;
    text-decoration: underline;
}
</style>
