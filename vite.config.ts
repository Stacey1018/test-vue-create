import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'
import ElementPlus from 'unplugin-element-plus/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    vueDevTools(),
    AutoImport({
      resolvers: [ElementPlusResolver()],
    }),
    Components({
      resolvers: [
        ElementPlusResolver({
          importStyle: 'sass',
        }),
      ],
    }),
    ElementPlus({
      useSource: true,
    }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  css: {
    // css 用于配置 CSS 预处理器（less、scss、sass、stylus 等）的选项。
    preprocessorOptions: {
      // 表示对所有 .scss 文件统一添加一段内容。
      scss: {
        // 在 Vite 的配置中，让所有 .scss 文件自动注入
        // 你项目里的每一个 SCSS 文件在编译前，都会自动加上这一句，无需手动在每个文件里写 @use。
        additionalData: `@use "@/styles/element/index.scss" as *;`,
      },
    },
  },
})
