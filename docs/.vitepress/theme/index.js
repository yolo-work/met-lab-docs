import DefaultTheme from 'vitepress/theme'
import 'viewerjs/dist/viewer.min.css';
import imageViewer from 'vitepress-plugin-image-viewer';
import vImageViewer from 'vitepress-plugin-image-viewer/lib/vImageViewer.vue';
import { useRoute } from 'vitepress'

import './style/var.css'
import Layout from './Layout.vue' // 引入包装好的布局

export default {
  ...DefaultTheme,
  // 使用自定义Layout
  Layout,
  
  enhanceApp(ctx) {
    DefaultTheme.enhanceApp(ctx);
    // 注册vImageViewer全局组件，md内可手动调用 <vImageViewer />
    ctx.app.component('vImageViewer', vImageViewer);
  },
  
  setup() {
    const route = useRoute();
    // 开启全局图片预览，自动识别 .vp-doc 文档区域图片
    imageViewer(route);
  },
}
