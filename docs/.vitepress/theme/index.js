import DefaultTheme from 'vitepress/theme'
import mediumZoom from 'medium-zoom'
import { onMounted, watch, nextTick } from 'vue'
import { useRoute } from 'vitepress'
import './style/var.css'

export default {
  ...DefaultTheme,
  setup() {
    const route = useRoute()

    const initZoom = () => {
      // 选中文档区域内全部图片，背景跟随vitepress主题变量
      mediumZoom('.main img', {
        background: 'var(--vp-c-bg)'
      })
    }

    onMounted(() => {
      initZoom()
    })

    // 路由切换后重新初始化（SPA跳转新页面图片生效）
    watch(
      () => route.path,
      () => nextTick(() => initZoom())
    )
  }
}
