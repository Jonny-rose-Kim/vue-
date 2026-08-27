<script setup>
    import { ref } from 'vue'
    const city = ref('')
    const weatherList = ref([
        {id: 'city_01', name: '서울', temp: 25,status: '흐림'},
        {id: 'city_02', name: '울산', temp: 21,status: '비'},
        {id: 'city_03', name: '파주', temp: 24,status: '무지개'},
        {id: 'city_04', name: '광주', temp: 39,status: '푹푹찜'},
        {id: 'city_05', name: '판교', temp: 22,status: '안개'},
    ])
</script>
<template>
    <div class = "practice">
        <h1>과제1: 날씨(Mockup)</h1>
        <div style="padding: 20px; background-color: pink">
            <h2>도시 검색</h2>
            <input type="text" :value="city" @input="city = $event.target.value" placeholder="도시를 검색하세요">
            <p> 검색 중인 도시: <strong>"{{ city }}"</strong></p>
        </div>
        
        <div class="weather_broadcast">

        </div>
    </div>

</template>
