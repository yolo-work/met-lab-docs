<template>
  <!-- 返回顶部按钮 -->
  <button
    v-show="isShow"
    class="back-to-top"
    @click="scrollToTop"
    aria-label="返回页面顶部"
  >
    ↑
  </button>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

// 是否展示按钮
const isShow = ref(false)
// 滚动阈值：超过 300px 才出现，短文档不会乱显示
const SCROLL_THRESHOLD = 300

// 滚动监听回调
const handleScroll = () => {
  // 获取页面滚动距离
  const scrollY = window.scrollY
  // 大于阈值显示，否则隐藏
  isShow.value = scrollY > SCROLL_THRESHOLD
}

// 滚动到顶部，平滑动画
const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  })
}

onMounted(() => {
  // 挂载时绑定滚动事件
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  // 组件销毁移除监听，防止内存泄漏
  window.removeEventListener('scroll', handleScroll)
})
</script>

<style scoped>
.back-to-top {
  position: fixed;
  /* 右下角固定位置 */
  right: 2rem;
  bottom: 2rem;
  z-index: 9999; /* 层级足够高，不被导航栏、图片放大遮挡 */

  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: none;
  cursor: pointer;
  font-size: 18px;

  /* 跟随 VitePress 主题变量，亮色/暗色自动适配 */
  background-color: var(--vp-c-brand);
  color: white;
  opacity: 0.8;
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.back-to-top:hover {
  opacity: 1;
  transform: translateY(-3px);
}

.back-to-top:active {
  transform: translateY(0);
}
</style>
