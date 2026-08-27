<script setup>
import { computed } from 'vue'
import { useConfigStore } from '../../stores/configStore'

// 단위 설정을 바꾸는 UI 영역.
const configStore = useConfigStore()

// a-segmented 는 '값 선택' 이라 store 의 setUnit 을 쓴다.
const unit = computed({
    get: () => configStore.unit,
    set: (value) => configStore.setUnit(value),
})

const options = [
    { label: '섭씨 ℃', value: 'celsius' },
    { label: '화씨 ℉', value: 'fahrenheit' },
]
</script>

<template>
    <a-segmented v-model:value="unit" :options="options" />
</template>
