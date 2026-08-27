<script setup>
import { ref } from 'vue'
const colorIndex = ref(0)
const colorArray = ['blue','red','green','orange','cyan','pink']
function nextColor(){
    let i=colorIndex.value;let length =colorArray.length;
    colorIndex.value = (i+1) % length;
    countColorClicked()
}
function countColorClicked(){
    const now = colorArray[colorIndex.value]
    for (let i=0;i<colorCount.value.length;i++){
        if(now===colorCount.value[i].id){
            colorCount.value[i].count++
        }
    }
}
const colorCount = ref([
    { id : 'blue', count :1 },
    { id : 'red', count :0},
    { id : 'green', count :0},
    { id : 'orange', count :0},
    { id : 'cyan', count :0},
    { id : 'pink', count :0}
])
</script>


<template>
    <div class="bind-practice">
        <h2> 안녕하시긔 bind-practice 연습해보겠삼</h2>
        <p :style="{color:colorArray[colorIndex], fontWeight: 'bold'}">이 글자의 색상은 실시간으로 바뀝니다.</p>
        <button @click="nextColor">색이 바뀔지어다 </button>

        <h2> 이번엔 v-조건문 연습해보겠슴다</h2>
        <div v-if="colorIndex==0"> 파란색이다</div>
        <div v-else-if="colorIndex==1">빨간색이다</div>
        <div v-else-if="colorIndex==2">녹색이다</div>
        <div v-else-if="colorIndex==3">주황색이다</div>
        <div v-else-if="colorIndex==4">하늘색이다</div>
        <div v-else>보시다싶이 핑크색이다</div>

        <h2>마지막으로 v-for 반복문 연습 시작하겠슴다</h2>
        <ul>
            <li v-for="item in colorCount" :key="item.id">{{ item.id }}:{{ item.count }}회</li>
        </ul>
    </div>
</template>
