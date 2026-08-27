<script setup>
import { computed } from 'vue'
import TempBadge from './TempBadge.vue'
import { useConfigStore } from '../../stores/configStore'

// 도시 객체를 받아서 표시한다.
const props = defineProps({
    city: { type: Object, required: true },
    selected: { type: Boolean, default: false },
})

// 카드 선택과 상세보기를 부모에게 알린다.
const emit = defineEmits(['select-card', 'click-detail'])

const configStore = useConfigStore()

// 과제 4: 스토어의 단위 설정에 맞춰 기온을 변환해 표시한다.
const displayTemp = computed(() => {
    const rawTemp = props.city.temp // 기본 원본 데이터는 섭씨 숫자
    if (configStore.unit === 'fahrenheit') {
        return Math.round((rawTemp * 9) / 5 + 32) // 화씨 변환 연산
    }
    return rawTemp // 'celsius' 일 때는 원본 그대로 반환
})
</script>

<template>
    <div class="weather-card" :class="{ selected: selected }" @click="emit('select-card', city)">
        <div>
            <h3>{{ city.name }} ({{ city.status }})</h3>
            <p>현재 기온: {{ displayTemp }}{{ configStore.unitSymbol }}</p>

            <!-- 판정 기준은 섭씨라서 변환값이 아닌 원본 temp 를 넘긴다 -->
            <TempBadge :temp="city.temp" />
        </div>

        <!-- .stop 이 없으면 카드 선택까지 같이 발생한다 -->
        <button type="button" @click.stop="emit('click-detail', city)">상세보기</button>
    </div>
</template>

<style scoped>
.weather-card {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border: 1px solid;
    padding: 10px;
    margin-bottom: 10px;
    cursor: pointer;
}

.selected {
    border-width: 3px;
}
</style>
