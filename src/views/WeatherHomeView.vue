<script setup>
import { ref, computed, watch, watchEffect, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ReloadOutlined } from '@ant-design/icons-vue'
import BaseDashboardCard from '../components/exercise/BaseDashboardCard.vue'
import SearchBar from '../components/exercise/SearchBar.vue'
import WeatherCard from '../components/exercise/WeatherCard.vue'
import StatusMessage from '../components/exercise/StatusMessage.vue'
import { fetchAllWeather } from '../api/weatherApi'

const router = useRouter()

// 반응형 데이터는 이 화면(부모)이 모두 가지고 있다.
const searchQuery = ref('')
const weatherList = ref([]) // Mock 이 아니라 API 응답으로 채운다
const selectedCityInfo = ref(null)
const message = ref('카드를 클릭하거나 검색해 보세요.')

// 통신 상태
const isLoading = ref(false)
const errorMessage = ref('')
const updatedAt = ref('')

// 검색어로 걸러진 목록. 검색어가 비면 ''.includes 특성상 전체가 돌아온다.
const filteredWeatherList = computed(() => {
    const result = []
    for (let i = 0; i < weatherList.value.length; i++) {
        const item = weatherList.value[i]
        if (item.name.includes(searchQuery.value)) {
            result.push(item)
        }
    }
    return result
})

// 실제 날씨를 불러온다. 처음 진입할 때와 새로고침 버튼에서 함께 쓴다.
const loadWeather = async () => {
    isLoading.value = true
    errorMessage.value = ''

    try {
        const { list, failed } = await fetchAllWeather()

        if (list.length === 0) {
            errorMessage.value = '날씨 정보를 가져오지 못했습니다. API 키와 네트워크를 확인해 주세요.'
            return
        }

        weatherList.value = list
        updatedAt.value = new Date().toLocaleTimeString('ko-KR')

        if (failed.length > 0) {
            errorMessage.value = failed.join(', ') + ' 은(는) 불러오지 못했습니다.'
        }
    } catch (error) {
        console.error('[HomeView] 날씨 조회 중 오류', error)
        errorMessage.value = '날씨 정보를 가져오지 못했습니다.'
    } finally {
        isLoading.value = false
    }
}

onMounted(loadWeather)

// selectedCityInfo 를 watch 로 감시해 상태바 문구를 갱신한다.
watch(selectedCityInfo, (newCity, oldCity) => {
    message.value = newCity.name + '이(가) 선택되었습니다.'
    const before = oldCity === null ? '없음' : oldCity.name
    console.log(`[watch 감지] 상태 바 문구가 업데이트되었습니다 -> '${message.value}' (이전 선택: ${before})`)
})

// searchQuery 는 watchEffect 로 추적한다. (의존성 자동 수집)
watchEffect(() => {
    console.log(
        `[watchEffect 자동 호출] 현재 검색어 '${searchQuery.value}'에 매칭되는 API 데이터를 필터링합니다. (${filteredWeatherList.value.length}건)`,
    )
})

// SearchBar 가 보낸 update-query 처리
const handleUpdateQuery = (query) => {
    searchQuery.value = query
    if (query === '') {
        message.value = '카드를 클릭하거나 검색해 보세요.'
    } else {
        message.value = query + ' (으)로 검색 중입니다.'
    }
}

// WeatherCard 가 보낸 select-card 처리. 문구 갱신은 위의 watch 가 맡는다.
const handleSelectCard = (city) => {
    selectedCityInfo.value = city
}

// window.alert() 대신 Programmatic Navigation 으로 상세 페이지 이동
const handleClickDetail = (city) => {
    router.push('/weather/' + city.id)
}
</script>

<template>
    <div class="weather-home">
        <!-- slot 안의 SearchBar 는 부모 스코프에서 평가되므로 여기서 직접 바인딩할 수 있다 -->
        <BaseDashboardCard title="도시 검색">
            <SearchBar :query="searchQuery" @update-query="handleUpdateQuery" />
        </BaseDashboardCard>

        <BaseDashboardCard>
            <template #header>
                <div class="card-head">
                    <span>지역별 날씨 현황</span>
                    <a-space>
                        <a-typography-text v-if="updatedAt !== ''" type="secondary" class="sub">
                            {{ updatedAt }} 기준
                        </a-typography-text>
                        <a-button :loading="isLoading" size="small" @click="loadWeather">
                            <template #icon><ReloadOutlined /></template>
                            새로고침
                        </a-button>
                    </a-space>
                </div>
            </template>

            <a-alert
                v-if="errorMessage !== ''"
                :message="errorMessage"
                type="error"
                show-icon
                class="alert"
            />

            <!-- 로딩 중에는 카드 자리를 미리 잡아 화면이 튀지 않게 한다 -->
            <a-row v-if="isLoading && weatherList.length === 0" :gutter="[16, 16]">
                <a-col v-for="n in 5" :key="n" :xs="24" :sm="12" :md="8" :lg="6">
                    <a-card><a-skeleton active :paragraph="{ rows: 2 }" /></a-card>
                </a-col>
            </a-row>

            <template v-else>
                <!-- 검색어 상태에 따른 세 갈래 안내 -->
                <a-typography-text v-if="searchQuery === ''" type="secondary">
                    전체 도시를 표시합니다. ({{ weatherList.length }}곳)
                </a-typography-text>
                <a-typography-text v-else-if="filteredWeatherList.length > 0" type="secondary">
                    '{{ searchQuery }}' 검색 결과 {{ filteredWeatherList.length }}곳
                </a-typography-text>

                <a-empty v-if="filteredWeatherList.length === 0" description="검색 결과와 일치하는 도시가 없습니다." />

                <a-row v-else :gutter="[16, 16]" class="card-grid">
                    <a-col
                        v-for="item in filteredWeatherList"
                        :key="item.id"
                        :xs="24"
                        :sm="12"
                        :md="8"
                        :lg="6"
                    >
                        <WeatherCard
                            :city="item"
                            :selected="selectedCityInfo !== null && selectedCityInfo.id === item.id"
                            @select-card="handleSelectCard"
                            @click-detail="handleClickDetail"
                        />
                    </a-col>
                </a-row>
            </template>

            <StatusMessage :text="message" />
        </BaseDashboardCard>
    </div>
</template>

<style scoped>
.card-head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
}

.sub {
    font-size: 12px;
}

.alert {
    margin-bottom: 16px;
}

.card-grid {
    margin-top: 12px;
}
</style>
