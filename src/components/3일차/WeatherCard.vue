<script setup>
import TempBadge from './TempBadge.vue'

// 도시 객체를 받아서 표시한다.
defineProps({
    city: { type: Object, required: true },
    selected: { type: Boolean, default: false },
})

// 카드 선택과 상세보기를 부모에게 알린다.
const emit = defineEmits(['select-card', 'click-detail'])
</script>

<template>
    <div class="weather-card" :class="{ selected: selected }" @click="emit('select-card', city)">
        <div>
            <h3>{{ city.name }} ({{ city.status }})</h3>
            <p>현재 기온: {{ city.temp }}도</p>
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
