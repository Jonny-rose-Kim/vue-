<script setup>
import { useConfigStore } from '../../stores/configStore'

// 과제 4: 단위 설정을 바꾸는 UI 영역.
const configStore = useConfigStore()
</script>

<template>
    <div class="unit-toggler">
        <span>날씨단위: {{ configStore.unitLabel }}({{ configStore.unitSymbol }})</span>
        <button type="button" @click="configStore.toggleUnit()">단위변경</button>
    </div>
</template>

<style scoped>
.unit-toggler {
    display: flex;
    align-items: center;
    gap: 5px;
}
</style>
