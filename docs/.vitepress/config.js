import { defineConfig } from 'vitepress'

export default defineConfig({
  title: "理化试验文档库",
  description: "文档在线浏览",
  base: '/',
  ignoreDeadLinks: true, // 关闭死链接检查
  themeConfig: {
	 outline: {
      level: 'deep', // 等价 [2,6]，h2～h6 全部展示
      label: '本页目录'
    },
    // 顶部导航栏
    nav: [
      { text: '首页', link: '/' },
      { text: '标准规范', link: '/standard/' },
      { text: '试验作业指导书', link: '/sop/' },
      { text: '设备操作手册', link: '/equipment/' },
      { text: '记录模板下载', link: '/template/' }
    ],

    // 侧边栏，按路由前缀分开
    sidebar: {
      '/standard/': [
        {
          text: '标准规范',
          items: [
            { text: 'GB/T 714-2025 桥梁用结构钢', link: '/standard/1-13.GBT714-2025_桥梁用结构钢' }
            // 新增标准在这里追加
          ]
        }
      ],

      '/sop/': [
        {
          text: '试验作业指导书',
          items: [
            // 示例：{ text: "拉伸试验 SOP", link: "/sop/tensile" }
          ]
        }
      ],

      '/equipment/': [
        {
          text: '设备操作手册',
          items: [
            // 示例：{ text: "万能试验机操作", link: "/equipment/waw-600d" }
          ]
        }
      ],

      '/template/': [
        {
          text: '记录模板下载',
          items: [
            // 示例：{ text: "拉伸原始记录", link: "/template/tensile-record" }
          ]
        }
      ]
    }
  }
})