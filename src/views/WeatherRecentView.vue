<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { RightOutlined } from '@ant-design/icons-vue'
import BaseDashboardCard from '../components/exercise/BaseDashboardCard.vue'
import { findCityById } from '../data/cityList'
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
        <BaseDashboardCard :title="'조회 기록 ' + configStore.recentCount + '건'">
            <a-empty v-if="recentCities.length === 0" description="아직 상세보기를 누른 도시가 없습니다." />

            <a-list v-else :data-source="recentCities">
                <template #renderItem="{ item }">
                    <a-list-item>
                        <a-list-item-meta :title="item.name" :description="'도시 코드: ' + item.id" />
                        <template #actions>
                            <a-button type="link" @click="goDetail(item.id)">
                                다시 보기
                                <RightOutlined />
                            </a-button>
                        </template>
                    </a-list-item>
                </template>
            </a-list>
        </BaseDashboardCard>
    </div>
</template>
