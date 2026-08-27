<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import BaseDashboardCard from '../components/exercise/BaseDashboardCard.vue'
import { findCityById } from '../data/weatherMock'
import { useConfigStore } from '../stores/configStore'

// [추가 view] 상세 페이지를 다녀온 기록을 스토어에서 꺼내 보여준다.
const router = useRouter()
const configStore = useConfigStore()

const recentCities = computed(() => {
    const result = []
    for (let i = 0; i < configStore.recentCityIds.length; i++) {
        const city = findCityById(configStore.recentCityIds[i])
        if (city !== null) {
            result.push(city)
        }
    }
    return result
})

const goDetail = (cityId) => {
    router.push('/weather/' + cityId)
}
</script>

<template>
    <div class="weather-recent">
        <h1>최근 조회한 도시</h1>

        <BaseDashboardCard :title="'조회 기록 ' + configStore.recentCount + '건'">
            <p v-if="recentCities.length === 0">아직 상세보기를 누른 도시가 없습니다.</p>

            <ul v-else>
                <li v-for="item in recentCities" :key="item.id">
                    {{ item.name }} ({{ item.status }})
                    <button type="button" @click="goDetail(item.id)">다시 보기</button>
                </li>
            </ul>
        </BaseDashboardCard>
    </div>
</template>

<style scoped>
.weather-recent {
    padding: 10px;
}

li {
    margin-bottom: 5px;
}
</style>
