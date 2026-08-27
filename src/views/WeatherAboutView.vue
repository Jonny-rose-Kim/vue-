<script setup>
//서비스 소개 페이지. 
import { useRouter } from 'vue-router'
import BaseDashboardCard from '../components/exercise/BaseDashboardCard.vue'

const router = useRouter()

const goHome = () => {
    router.push('/')
}
</script>

<template>
    <div class="weather-about">
        <h1>서비스 소개</h1>

        <BaseDashboardCard title="이 서비스는">
            <p>전국 주요 도시의 기상 정보를 한 화면에서 확인하는 실습용 대시보드입니다.</p>
            <p>도시 이름으로 검색하고, 카드를 눌러 선택하고, 상세보기로 관측 정보를 볼 수 있습니다.</p>
        </BaseDashboardCard>

        <BaseDashboardCard title="사용한 기술">
            <ul>
                <li>Composition API: ref / computed / watch / watchEffect</li>
                <li>Component: props, emits, slot, style scoped</li>
                <li>Vue Router: 지연 로딩, 동적 경로, Catch-all</li>
                <li>Pinia: 섭씨 / 화씨 단위 전역 설정</li>
            </ul>
        </BaseDashboardCard>

        <button type="button" @click="goHome">대시보드로 돌아가기</button>
    </div>
</template>

<style scoped>
.weather-about {
    padding: 10px;
}
</style>
