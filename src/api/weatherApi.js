import axios from 'axios'
import { cityList, findCityById } from '../data/cityList'

// .env.local 의 값. 파일을 고쳤으면 dev 서버를 껐다 켜야 반영된다
const API_KEY = import.meta.env.VITE_WEATHER_API_KEY
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather'

// API 응답을 앱이 쓰던 모양으로 바꾼다
// 여기서 { id, name, temp, status, ... } 를 맞춰 주면
// WeatherCard / TempBadge 는 API 가 붙은 줄도 모르고 그대로 돈다
function toCityItem(city, data) {  //city 는 한글 도시 이름 사용을 위해 입력받기
    return {
        id: city.id,
        name: city.name, //
        temp: Math.round(data.main.temp), // 섭씨 원본. units=metric 이라 그대로 쓴다
        status: data.weather[0].description, // '온흐림' 같은 한글 설명 (lang=kr)
        humidity: data.main.humidity,
        wind: data.wind.speed,
        rainfall: data.rain?.['1h'] ?? 0, // 비가 안 오면 rain 키 자체가 없다
        observedAt: new Date(data.dt * 1000).toLocaleTimeString('ko-KR'),
    }
}

// 도시 한 곳의 현재 날씨.
export async function fetchCityWeather(cityId) {
    const city = findCityById(cityId)
    if (city === null) {
        return null
    }

    // URL 을 문자열로 조립하지 않고 params 로 넘긴다. ${} 실수를 막아 준다.
    const response = await axios.get(BASE_URL, {
        params: {
            lat: city.lat,
            lon: city.lon,
            appid: API_KEY,
            units: 'metric', // 섭씨. 빼면 켈빈(298) 이 와서 TempBadge 가 다 깨진다
            lang: 'kr',
        },
    })

    return toCityItem(city, response.data)
}

// 명단의 모든 도시를 '동시에' 조회한다.
// for 안에서 await 하면 도시 수만큼 느려지므로 Promise.allSettled 로 한 번에 던진다.
// allSettled 라서 한 도시가 실패해도 나머지는 살아 남는다.
export async function fetchAllWeather() {
    const results = await Promise.allSettled(cityList.map((c) => fetchCityWeather(c.id)))

    const list = []
    const failed = []
    for (let i = 0; i < results.length; i++) {
        if (results[i].status === 'fulfilled' && results[i].value !== null) {
            list.push(results[i].value)
        } else {
            failed.push(cityList[i].name)
            console.error(`[weatherApi] ${cityList[i].name} 조회 실패`, results[i].reason)
        }
    }

    return { list, failed }
}
