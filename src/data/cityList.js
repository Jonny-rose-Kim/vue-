// 화면에 띄울 도시 명단.
// 날씨 수치(기온/습도/풍속)는 여기 없다. API 가 채워 준다.
//
// name 을 우리가 직접 들고 있는 이유:
// API 응답의 data.name 은 'Seoul' 처럼 영문이라, 그걸 쓰면
// 검색창에 '서울' 을 쳐도 걸리지 않는다.
export const cityList = [
    { id: 'city_01', name: '서울', lat: 37.5665, lon: 126.978 },
    { id: 'city_02', name: '울산', lat: 35.5384, lon: 129.3114 },
    { id: 'city_03', name: '파주', lat: 37.7599, lon: 126.78 },
    { id: 'city_04', name: '광주', lat: 35.1595, lon: 126.8526 },
    { id: 'city_05', name: '판교', lat: 37.3947, lon: 127.1112 },
]

// 도시 코드(cityId)로 명단에서 한 건 찾기.
export function findCityById(cityId) {
    for (let i = 0; i < cityList.length; i++) {
        if (cityList[i].id === cityId) {
            return cityList[i]
        }
    }
    return null
}
