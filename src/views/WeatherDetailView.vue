<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import BaseDashboardCard from '../components/exercise/BaseDashboardCard.vue'
import TempBadge from '../components/exercise/TempBadge.vue'
import { fetchCityWeather } from '../api/weatherApi'
import { useConfigStore } from '../stores/configStore'

const route = useRoute()
const router = useRouter()
const configStore = useConfigStore()

const city = ref(null)
const isLoading = ref(false)
const errorMessage = ref('')

// 동적 경로로 넘어온 cityId 를 기준으로 Mount 시점에 실제 날씨를 조회한다.
// 홈에서 넘어오지 않고 주소로 바로 들어와도(F5) 동작한다.
onMounted(async () => {
    const cityId = route.params.cityId
    isLoading.value = true

    try {
        city.value = await fetchCityWeather(cityId)

        if (city.value === null) {
            errorMessage.value = `'${cityId}' 에 해당하는 도시가 명단에 없습니다.`
        } else {
            configStore.addRecentCity(cityId)
        }
    } catch (error) {
        console.error('[DetailView] 날씨 조회 중 오류', error)
        errorMessage.value = '날씨 정보를 가져오지 못했습니다.'
    } finally {
        isLoading.value = false
    }
})

// WeatherCard 와 같은 변환식. 이렇게 중복되는 부분은 Composable 로 뺄 수 있다.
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

        <!-- 로딩 분기가 없으면 조회되는 동안 '조회 실패' 화면이 번쩍인다 -->
        <BaseDashboardCard v-if="isLoading" title="조회 중">
            <p>실시간 날씨를 불러오는 중입니다...</p>
        </BaseDashboardCard>

        <BaseDashboardCard v-else-if="city !== null" :title="city.name + ' (' + city.status + ')'">
            <p>
                현재 기온: {{ displayTemp }}{{ configStore.unitSymbol }}
                <!-- 판정 기준은 섭씨라서 원본 temp 를 넘긴다 -->
                <TempBadge :temp="city.temp" />
            </p>
            <p>습도: {{ city.humidity }}%</p>
            <p>풍속: {{ city.wind }}m/s</p>
            <p>1시간 강수량: {{ city.rainfall }}mm</p>
            <p>관측 시각: {{ city.observedAt }}</p>
            <p class="code">도시 코드: {{ route.params.cityId }}</p>
        </BaseDashboardCard>

        <BaseDashboardCard v-else title="조회 실패">
            <p>{{ errorMessage }}</p>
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
