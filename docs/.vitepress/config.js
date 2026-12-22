import { defineConfig } from 'vitepress'

export default defineConfig({
  title: "理化试验文档库",
  description: "文档在线浏览",
  base: '/',
  ignoreDeadLinks: true, // 关闭死链接检查
  themeConfig: {
    nav: [
      { text: '首页', link: '/' }
    ],
    sidebar: []
  }
})
