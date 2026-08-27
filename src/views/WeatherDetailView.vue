<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import BaseDashboardCard from '../components/exercise/BaseDashboardCard.vue'
import TempBadge from '../components/exercise/TempBadge.vue'
import { findCityById } from '../data/weatherMock'
import { useConfigStore } from '../stores/configStore'

const route = useRoute()
const router = useRouter()
const configStore = useConfigStore()

const city = ref(null)

// 동적 경로 매칭으로 넘어온 cityId 를 기준으로 Mount 시점에 도시 객체를 고른다.
onMounted(() => {
    const cityId = route.params.cityId
    city.value = findCityById(cityId)

    if (city.value !== null) {
        configStore.addRecentCity(cityId)
    }
})

// 과제 4: WeatherCard 와 같은 변환식. 이렇게 중복되는 부분은 Composable 로 뺄 수 있다.
const displayTemp = computed(() => {
    if (city.value === null) {
        return 0
    }
    const rawTemp = city.value.temp
    if (configStore.unit === 'fahrenheit') {
        return Math.round((rawTemp * 9) / 5 + 32)
    }
    return rawTemp
})

const goHome = () => {
    router.push('/')
}
</script>

<template>
    <div class="weather-detail">
        <h1>상세 기상관측 정보</h1>

        <BaseDashboardCard v-if="city !== null" :title="city.name + ' (' + city.status + ')'">
            <p>
                현재 기온: {{ displayTemp }}{{ configStore.unitSymbol }}
                <!-- 판정 기준은 섭씨라서 원본 temp 를 넘긴다 -->
                <TempBadge :temp="city.temp" />
            </p>
            <p>습도: {{ city.humidity }}%</p>
            <p>풍속: {{ city.wind }}m/s</p>
            <p>강수량: {{ city.rainfall }}mm</p>
            <p>관측 시각: {{ city.observedAt }}</p>
            <p class="code">도시 코드: {{ route.params.cityId }}</p>
        </BaseDashboardCard>

        <BaseDashboardCard v-else title="조회 실패">
            <p>'{{ route.params.cityId }}' 에 해당하는 도시 데이터가 없습니다.</p>
        </BaseDashboardCard>

        <button type="button" @click="goHome">대시보드로 돌아가기</button>
    </div>
</template>

<style scoped>
.weather-detail {
    padding: 10px;
}

.code {
    color: gray;
}
</style>
