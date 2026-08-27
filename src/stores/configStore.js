import { defineStore } from 'pinia'

// 과제 4: 날씨 단위를 세팅하는 스토어.
export const useConfigStore = defineStore('config', {
    state: () => ({
        // 단위를 저장하는 변수 (초기값: celsius)
        unit: 'celsius',

        // [추가] 상세 페이지에서 조회한 도시 코드를 쌓아 둔다.
        recentCityIds: [],
    }),

    getters: {
        // 현재 단위 상태에 맞는 기호 (℃ / ℉)
        unitSymbol: (state) => (state.unit === 'celsius' ? '℃' : '℉'),

        // [추가] 버튼에 보여줄 한글 라벨
        unitLabel: (state) => (state.unit === 'celsius' ? '섭씨' : '화씨'),

        // [추가] 최근 조회 건수
        recentCount: (state) => state.recentCityIds.length,
    },

    actions: {
        // 'celsius' 와 'fahrenheit' 를 토글(스위칭)하는 함수
        toggleUnit() {
            this.unit = this.unit === 'celsius' ? 'fahrenheit' : 'celsius'
        },

        // [추가] a-segmented 는 토글이 아니라 '값 선택' 이라 지정형 action 이 필요하다.
        setUnit(unit) {
            if (unit === 'celsius' || unit === 'fahrenheit') {
                this.unit = unit
            }
        },

        // [추가] 같은 도시는 한 번만 남기고, 가장 최근 것이 앞으로 오게 한다.
        addRecentCity(cityId) {
            const rest = []
            for (let i = 0; i < this.recentCityIds.length; i++) {
                if (this.recentCityIds[i] !== cityId) {
                    rest.push(this.recentCityIds[i])
                }
            }
            this.recentCityIds = [cityId, ...rest]
        },
    },
})
