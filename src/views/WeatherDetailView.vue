<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ArrowLeftOutlined } from '@ant-design/icons-vue'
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
        <a-button type="text" class="back" @click="goHome">
            <template #icon><ArrowLeftOutlined /></template>
            대시보드로 돌아가기
        </a-button>

        <!-- 로딩 분기가 없으면 조회되는 동안 '조회 실패' 화면이 번쩍인다 -->
        <a-card v-if="isLoading" title="조회 중">
            <a-skeleton active />
        </a-card>

        <a-card v-else-if="city !== null">
            <template #title>
                <a-space>
                    <span>{{ city.name }}</span>
                    <TempBadge :temp="city.temp" />
                </a-space>
            </template>

            <a-statistic
                :value="displayTemp"
                :suffix="configStore.unitSymbol"
                :value-style="{ fontSize: '40px', fontWeight: 700 }"
            />
            <a-typography-text type="secondary">{{ city.status }}</a-typography-text>

            <!-- 화면 폭에 따라 열 수가 자동으로 줄어든다 -->
            <a-descriptions
                class="desc"
                bordered
                size="small"
                :column="{ xs: 1, sm: 2, md: 3 }"
            >
                <a-descriptions-item label="습도">{{ city.humidity }}%</a-descriptions-item>
                <a-descriptions-item label="풍속">{{ city.wind }}m/s</a-descriptions-item>
                <a-descriptions-item label="1시간 강수량">{{ city.rainfall }}mm</a-descriptions-item>
                <a-descriptions-item label="관측 시각">{{ city.observedAt }}</a-descriptions-item>
                <a-descriptions-item label="도시 코드">{{ route.params.cityId }}</a-descriptions-item>
            </a-descriptions>
        </a-card>

        <a-result v-else status="warning" title="조회 실패" :sub-title="errorMessage">
            <template #extra>
                <a-button type="primary" @click="goHome">대시보드로 돌아가기</a-button>
            </template>
        </a-result>
    </div>
</template>

<style scoped>
.back {
    margin-bottom: 12px;
    padding-left: 0;
}

.desc {
    margin-top: 20px;
}
</style>
