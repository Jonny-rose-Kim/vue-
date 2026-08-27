<script setup>
import { computed } from 'vue'

// 기온에 따라 라벨만 보여주는 컴포넌트.
// ※ 여기 들어오는 temp 는 언제나 '섭씨 원본' 이다.
//    화씨로 변환된 값을 넘기면 판정 기준(30/25/20)이 전부 깨진다.
const props = defineProps({
    temp: { type: Number, required: true },
})

const badge = computed(() => {
    if (props.temp >= 30) return { text: '무더움', color: 'red' }
    if (props.temp >= 25) return { text: '더움', color: 'orange' }
    if (props.temp >= 20) return { text: '선선함', color: 'green' }
    return { text: '쌀쌀함', color: 'blue' }
})
</script>

<template>
    <a-tag :color="badge.color">{{ badge.text }}</a-tag>
</template>
