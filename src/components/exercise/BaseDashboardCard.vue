<script setup>
// 검색박스와 리스트박스의 공통 껍데기.
// a-card 로 갈아끼웠지만 slot 계약(header / 기본)은 그대로라
// 이 컴포넌트를 쓰는 쪽(WeatherHomeView 등)은 고칠 게 없다.
defineProps({
    title: { type: String, default: '' },
})
</script>

<template>
    <a-card class="dashboard-card" :bordered="true">
        <template #title>
            <slot name="header">
                {{ title }}
            </slot>
        </template>

        <!-- 부모가 SearchBar / WeatherCard 를 넣는 자리 -->
        <slot></slot>
    </a-card>
</template>

<style scoped>
.dashboard-card {
    margin-bottom: 16px;
}
</style>
