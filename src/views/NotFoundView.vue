<script setup>
import { useRoute, useRouter } from 'vue-router'
import BaseDashboardCard from '../components/exercise/BaseDashboardCard.vue'

// 정의되지 않은 경로로 들어왔을 때 보이는 화면.
const route = useRoute()
const router = useRouter()

const goHome = () => {
    router.push('/')
}
</script>

<template>
    <div class="not-found">
        <h1>404</h1>

        <BaseDashboardCard title="페이지를 찾을 수 없습니다">
            <p>요청한 경로: {{ route.fullPath }}</p>
            <p>주소를 다시 확인해 주세요.</p>
        </BaseDashboardCard>

        <button type="button" @click="goHome">대시보드로 돌아가기</button>
    </div>
</template>

<style scoped>
.not-found {
    padding: 10px;
}
</style>
