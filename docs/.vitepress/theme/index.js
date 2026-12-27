import DefaultTheme from 'vitepress/theme'
import mediumZoom from 'medium-zoom'
import { onMounted, watch, nextTick } from 'vue'
import { useRoute } from 'vitepress'
import './style/var.css'
import Layout from './Layout.vue'

export default {
  ...DefaultTheme,
  // 替换默认布局为自己包装过的布局
  Layout,
  
  setup() {
    const route = useRoute()
	let zoomInstance = null
	
	// 图片缩放初始化：销毁旧实例，避免路由切换重复绑定
    const initZoom = () => {
      if (zoomInstance) {
        zoomInstance.detach()
      }
      zoomInstance = mediumZoom('.main img', {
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
  },
}
