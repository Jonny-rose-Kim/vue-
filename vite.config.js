import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import Components from 'unplugin-vue-components/vite'
import { AntDesignVueResolver } from 'unplugin-vue-components/resolvers'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    vueDevTools(),
    // <a-card> 처럼 쓰면 알아서 import 해 준다.
    // 전체 등록(app.use(Antd))과 달리 실제로 쓴 것만 번들에 들어간다.
    Components({
      resolvers: [
        AntDesignVueResolver({
          // v4 는 CSS-in-JS 라서 컴포넌트별 style import 가 필요 없다.
          importStyle: false,
        }),
      ],
      dts: false,
    }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
})
