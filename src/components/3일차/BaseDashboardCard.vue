<script setup>
// 검색박스와 리스트박스의 공통 껍데기.
// 내용은 slot 으로 부모가 채운다.
defineProps({
    title: { type: String, default: '' },
})
</script>

<template>
    <section class="dashboard-card">
        <slot name="header">
            <h2>{{ title }}</h2>
        </slot>

        <!-- 부모가 SearchBar / WeatherCard 를 넣는 자리 -->
        <div class="card-body">
            <slot></slot>
        </div>
    </section>
</template>

<style scoped>
.dashboard-card {
    border: 1px solid;
    padding: 10px;
    margin-bottom: 20px;
}

.card-body {
    margin-top: 10px;
}
</style>
