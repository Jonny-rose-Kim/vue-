<script setup>
// 하단 안내 문구.
defineProps({
    text: { type: String, default: '' },
})
</script>

<template>
    <p class="status-message">{{ text }}</p>
</template>

<style scoped>
.status-message {
    border-top: 1px solid;
    padding-top: 10px;
    text-align: center;
}
</style>
