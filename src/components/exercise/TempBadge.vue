<script setup>
// 기온에 따라 라벨만 보여주는 컴포넌트.
defineProps({
    temp: { type: Number, required: true },
})
</script>

<template>
    <span v-if="temp >= 30">무더움</span>
    <span v-else-if="temp >= 25">더움</span>
    <span v-else-if="temp >= 20">선선함</span>
    <span v-else>쌀쌀함</span>
</template>

<style scoped>
span {
    border: 1px solid;
    padding: 1px 5px;
}
</style>
