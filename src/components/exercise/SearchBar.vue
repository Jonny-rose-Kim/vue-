<script setup>
// 부모에게 검색어를 받아 표시만 한다.
defineProps({
    query: { type: String, required: true },
})

// 입력이 바뀌면 부모에게 전달한다.
const emit = defineEmits(['update-query'])

const onInput = (e) => {
    emit('update-query', e.target.value)
}
</script>

<template>
    <div class="search-bar">
        <input type="text" :value="query" @input="onInput" placeholder="검색할 도시 이름 입력" />
        <p>검색 중인 도시: {{ query }}</p>
    </div>
</template>

<style scoped>
input {
    width: 100%;
    padding: 5px;
}
</style>
