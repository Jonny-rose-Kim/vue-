<script setup>
import { ref, computed } from 'vue'
import BaseDashboardCard from './BaseDashboardCard.vue'
import SearchBar from './SearchBar.vue'
import WeatherCard from './WeatherCard.vue'
import StatusMessage from './StatusMessage.vue'

// 반응형 데이터는 부모가 모두 가지고 있다.
const searchQuery = ref('')
const weatherList = ref([
    { id: 'city_01', name: '서울', temp: 25, status: '흐림' },
    { id: 'city_02', name: '울산', temp: 21, status: '비' },
    { id: 'city_03', name: '파주', temp: 24, status: '무지개' },
    { id: 'city_04', name: '광주', temp: 39, status: '푹푹찜' },
    { id: 'city_05', name: '판교', temp: 22, status: '안개' },
])
const selectedCityId = ref('')
const message = ref('카드를 클릭하거나 검색해 보세요.')

// 검색어로 걸러진 목록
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

// SearchBar 가 보낸 update-query 처리
const handleUpdateQuery = (query) => {
    searchQuery.value = query
    if (query === '') {
        message.value = '카드를 클릭하거나 검색해 보세요.'
    } else {
        message.value = query + ' (으)로 검색 중입니다.'
    }
}

// WeatherCard 가 보낸 select-card 처리
const handleSelectCard = (city) => {
    selectedCityId.value = city.id
    message.value = city.name + ' 카드를 선택했습니다.'
}

// WeatherCard 가 보낸 click-detail 처리
const handleClickDetail = (city) => {
    message.value = '상세보기: ' + city.name + ' / ' + city.status + ' / ' + city.temp + '도'
}
</script>

<template>
    <div class="weather-parent">
        <h1>과제 3: 날씨 (컴포넌트)</h1>

        <!-- slot 안의 SearchBar 는 부모 스코프에서 평가되므로 여기서 직접 바인딩할 수 있다 -->
        <BaseDashboardCard title="도시 검색">
            <SearchBar :query="searchQuery" @update-query="handleUpdateQuery" />
        </BaseDashboardCard>

        <BaseDashboardCard title="지역별 날씨 현황">
            <p v-if="filteredWeatherList.length === 0">검색 결과가 없습니다.</p>

            <div v-else>
                <WeatherCard
                    v-for="item in filteredWeatherList"
                    :key="item.id"
                    :city="item"
                    :selected="item.id === selectedCityId"
                    @select-card="handleSelectCard"
                    @click-detail="handleClickDetail"
                />
            </div>

            <StatusMessage :text="message" />
        </BaseDashboardCard>
    </div>
</template>

<style scoped>
.weather-parent {
    padding: 10px;
}
</style>
