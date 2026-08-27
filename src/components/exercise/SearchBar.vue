<script setup>
import { SearchOutlined } from '@ant-design/icons-vue'

// 부모에게 검색어를 받아 표시만 한다.
defineProps({
    query: { type: String, required: true },
})

// 입력이 바뀌면 부모에게 전달한다. emit 계약은 그대로라 부모는 안 바뀐다.
const emit = defineEmits(['update-query'])

// a-input 은 이벤트 객체를 그대로 넘겨준다.
const onInput = (e) => {
    emit('update-query', e.target.value)
}
</script>

<template>
    <div class="search-bar">
        <a-input
            :value="query"
            placeholder="검색할 도시 이름 입력"
            allow-clear
            size="large"
            @input="onInput"
        >
            <template #prefix>
                <SearchOutlined />
            </template>
        </a-input>

        <a-typography-text type="secondary" class="hint">
            검색 중인 도시: {{ query === '' ? '(전체)' : query }}
        </a-typography-text>
    </div>
</template>

<style scoped>
.hint {
    display: block;
    margin-top: 8px;
    font-size: 13px;
}
</style>
