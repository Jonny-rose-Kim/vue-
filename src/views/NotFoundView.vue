<script setup>
import { useRoute, useRouter } from 'vue-router'

// 정의되지 않은 경로로 들어왔을 때 보이는 화면.
const route = useRoute()
const router = useRouter()

const goHome = () => {
    router.push('/')
}
</script>

<template>
    <a-result status="404" title="404" :sub-title="'요청한 경로: ' + route.fullPath">
        <template #extra>
            <a-button type="primary" @click="goHome">대시보드로 돌아가기</a-button>
        </template>
    </a-result>
</template>
