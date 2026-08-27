<script setup>
// 하단 안내 문구.
defineProps({
    text: { type: String, default: '' },
})
</script>

<template>
    <a-alert class="status-message" :message="text" type="info" show-icon />
</template>

<style scoped>
.status-message {
    margin-top: 16px;
}
</style>
