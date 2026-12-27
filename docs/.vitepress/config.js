import { defineConfig } from 'vitepress';
import mathjax3 from 'markdown-it-mathjax3';
// pagefind搜索
import { pagefindPlugin, chineseSearchOptimize } from 'vitepress-plugin-pagefind';

const customElements = [
  'mjx-container',
  'mjx-assistive-mml',
  'math',
  'maction',
  'maligngroup',
  'malignmark',
  'menclose',
  'merror',
  'mfenced',
  'mfrac',
  'mi',
  'mlongdiv',
  'mmultiscripts',
  'mn',
  'mo',
  'mover',
  'mpadded',
  'mphantom',
  'mroot',
  'mrow',
  'ms',
  'mscarries',
  'mscarry',
  'msgroup',
  'msline',
  'msrow',
  'mspace',
  'msqrt',
  'mstack',
  'mstyle',
  'msub',
  'msup',
  'msubsup',
  'mtable',
  'mtd',
  'mtext',
  'mtr',
  'munder',
  'munderover',
  'semantics',
  'annotation',
  'annotation-xml',
];

export default defineConfig({
  title: "理化试验文档库",
  description: "文档在线浏览",
  base: '/',
  ignoreDeadLinks: true, // 关闭死链接检查
  markdown: {
    config: (md) => {
      md.use(mathjax3);
    },
  },
  vue: {
    template: {
      compilerOptions: {
        // 让 Vue 识别 MathJax 生成的自定义标签
        isCustomElement: (tag) => customElements.includes(tag),
      },
    },
  },
  lastUpdated: true, // 开启 Git 时间戳
  // 注册pagefind vite插件
  vite:{
    plugins:[
      pagefindPlugin({
        ...chineseSearchOptimize(), // 中文分词优化（必须）
        btnPlaceholder:"搜索",
        placeholder:"搜索标准、SOP、设备文档",
        emptyText:"未找到匹配文档"
      })
    ]
  },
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
			{ text: 'GB/T 700-2006 碳素结构钢', link: '/standard/GBT700-2006_碳素结构钢' },
            { text: 'GB/T 714-2025 桥梁用结构钢', link: '/standard/1-13.GBT714-2025_桥梁用结构钢' },
            { text: 'GB/T 1591-2018 低合金高强度结构钢', link: '/standard/1-60.GBT1591-2018_低合金高强度结构钢' },
            { text: 'GB/T 1231-2024 钢结构用高强度大六角头螺栓连接副', link: '/standard/6-4.GBT1231-2024_钢结构用高强度大六角头螺栓连接副' },
			{ text: 'GB/T 8163-2008 输送流体用无缝钢管', link: '/standard/GBT8163-2008_输送流体用无缝钢管' },
            { text: 'NB/T 47014-2023 承压设备焊接工艺评定', link: '/standard/12-8.NBT47014-2023_承压设备焊接工艺评定' }
          ]
        }
      ],

      '/sop/': [
        {
          text: '试验作业指导书',
          items: [
            { text: 'GB/T 4336-2016 碳素钢和中低合金钢 多元素含量的测定 火花放电原子发射光谱法', link: '/sop/2-24.GBT4336-2016_碳素钢和中低合金钢_多元素含量的测定_火花放电原子发射光谱法' },
            { text: 'GB/T 228.1-2021 金属材料-拉伸试验', link: '/sop/3-1.GBT228.1-2021_金属材料-拉伸试验_第1部分_室温试验方法' },
            { text: 'GB/T 232-2024 金属材料-弯曲试验方法', link: '/sop/3-5.GBT232-2024_金属材料-弯曲试方法' },
            { text: 'GB/T 2653-2008 焊接接头弯曲试验方法', link: '/sop/GBT2653-2008_焊接接头弯曲试验方法' }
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
    },
	lastUpdated: {
      text: '最后更新于',
      formatOptions: { dateStyle: 'full', timeStyle: 'short' }
    },
    // 编辑此页链接，方便溯源
    editLink: {
      pattern: 'https://github.com/yolo-work/met-lab-docs/edit/master/docs/:path',
	  text: '编辑此页'
    },
  }
})