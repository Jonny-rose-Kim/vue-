// 과제 공통 Mock Data.
// temp 는 언제나 '섭씨 원본' 이다. 화씨 변환은 화면에서만 한다.
export const weatherMockList = [
    {
        id: 'city_01',
        name: '서울',
        temp: 25,
        status: '흐림',
        humidity: 68,
        wind: 2.4,
        rainfall: 0,
        observedAt: '오전 9시',
    },
    {
        id: 'city_02',
        name: '울산',
        temp: 21,
        status: '비',
        humidity: 88,
        wind: 4.1,
        rainfall: 12,
        observedAt: '오전 9시',
    },
    {
        id: 'city_03',
        name: '파주',
        temp: 24,
        status: '무지개',
        humidity: 74,
        wind: 1.8,
        rainfall: 3,
        observedAt: '오전 9시',
    },
    {
        id: 'city_04',
        name: '광주',
        temp: 39,
        status: '푹푹찜',
        humidity: 55,
        wind: 0.9,
        rainfall: 0,
        observedAt: '오전 9시',
    },
    {
        id: 'city_05',
        name: '판교',
        temp: 22,
        status: '안개',
        humidity: 92,
        wind: 1.2,
        rainfall: 0,
        observedAt: '오전 9시',
    },
]

// 도시 코드(cityId)로 한 건 찾기. 상세 페이지가 사용한다.
export function findCityById(cityId) {
    for (let i = 0; i < weatherMockList.length; i++) {
        if (weatherMockList[i].id === cityId) {
            return weatherMockList[i]
        }
    }
    return null
}
