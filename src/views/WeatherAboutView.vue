<script setup>
// 서비스 소개 페이지.
import { useRouter } from 'vue-router'
import BaseDashboardCard from '../components/exercise/BaseDashboardCard.vue'

const router = useRouter()

const goHome = () => {
    router.push('/')
}
</script>

<template>
    <div class="weather-about">
        <BaseDashboardCard title="이 서비스는">
            <a-typography-paragraph>
                전국 주요 도시의 기상 정보를 한 화면에서 확인하는 실습용 대시보드입니다.
            </a-typography-paragraph>
            <a-typography-paragraph>
                도시 이름으로 검색하고, 카드를 눌러 선택하고, 상세보기로 관측 정보를 볼 수 있습니다.
            </a-typography-paragraph>
        </BaseDashboardCard>

        <BaseDashboardCard title="사용한 기술">
            <a-descriptions bordered size="small" :column="1">
                <a-descriptions-item label="Composition API">
                    ref / computed / watch / watchEffect
                </a-descriptions-item>
                <a-descriptions-item label="Component">
                    props, emits, slot, style scoped
                </a-descriptions-item>
                <a-descriptions-item label="Vue Router">
                    지연 로딩, 동적 경로, Catch-all
                </a-descriptions-item>
                <a-descriptions-item label="Pinia">
                    섭씨 / 화씨 단위 전역 설정
                </a-descriptions-item>
                <a-descriptions-item label="데이터">
                    OpenWeatherMap API (axios)
                </a-descriptions-item>
                <a-descriptions-item label="UI">
                    Ant Design Vue
                </a-descriptions-item>
            </a-descriptions>
        </BaseDashboardCard>

        <a-button type="primary" @click="goHome">대시보드로 돌아가기</a-button>
    </div>
</template>
