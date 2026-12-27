<script setup>
import DefaultTheme from 'vitepress/theme'
// 导入默认主题自带的布局
const { Layout } = DefaultTheme
// 导入我们写好的返回顶部组件
import BackToTop from './components/BackToTop.vue'
</script>

<template>
  <!-- 使用 VitePress 默认布局 -->
  <Layout>
    <!-- layout-bottom 插槽：页面最底部，全局放返回顶部 -->
    <template #layout-bottom>
      <BackToTop />
    </template>
  </Layout>
</template>
