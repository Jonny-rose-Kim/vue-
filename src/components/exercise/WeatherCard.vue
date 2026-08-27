<script setup>
import { computed } from 'vue'
import TempBadge from './TempBadge.vue'
import { useConfigStore } from '../../stores/configStore'

// 도시 객체를 받아서 표시한다.
const props = defineProps({
    city: { type: Object, required: true },
    selected: { type: Boolean, default: false },
})

// 카드 선택과 상세보기를 부모에게 알린다. emit 계약은 그대로다.
const emit = defineEmits(['select-card', 'click-detail'])

const configStore = useConfigStore()

// 스토어의 단위 설정에 맞춰 기온을 '표시할 때만' 변환한다.
const displayTemp = computed(() => {
    const rawTemp = props.city.temp // 기본 원본 데이터는 섭씨 숫자
    if (configStore.unit === 'fahrenheit') {
        return Math.round((rawTemp * 9) / 5 + 32) // 화씨 변환 연산
    }
    return rawTemp // 'celsius' 일 때는 원본 그대로 반환
})
</script>

<template>
    <a-card
        hoverable
        class="weather-card"
        :class="{ selected: selected }"
        @click="emit('select-card', city)"
    >
        <template #title>
            <span class="city-name">{{ city.name }}</span>
        </template>

        <template #extra>
            <!-- .stop 이 없으면 카드 선택까지 같이 발생한다 -->
            <a-button type="link" size="small" @click.stop="emit('click-detail', city)">
                상세보기
            </a-button>
        </template>

        <a-statistic
            :value="displayTemp"
            :suffix="configStore.unitSymbol"
            :value-style="{ fontSize: '30px', fontWeight: 600 }"
        />

        <div class="meta">
            <!-- 판정 기준은 섭씨라서 변환값이 아닌 원본 temp 를 넘긴다 -->
            <TempBadge :temp="city.temp" />
            <a-typography-text type="secondary">{{ city.status }}</a-typography-text>
        </div>
    </a-card>
</template>

<style scoped>
.weather-card {
    cursor: pointer;
    height: 100%;
}

/* 선택된 카드는 테두리로 구분한다 */
.selected {
    border-color: #1677ff;
    box-shadow: 0 0 0 2px rgba(22, 119, 255, 0.15);
}

.city-name {
    font-weight: 600;
}

.meta {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 8px;
}
</style>
