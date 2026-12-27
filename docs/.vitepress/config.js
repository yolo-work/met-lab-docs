import { defineConfig } from 'vitepress';
import mathjax3 from 'markdown-it-mathjax3';
// pagefind搜索
import { pagefindPlugin, chineseSearchOptimize } from 'vitepress-plugin-pagefind';
// 自动侧边栏
import { withSidebar } from 'vitepress-sidebar';

const customElements = [
  'mjx-container','mjx-assistive-mml','math','maction','maligngroup','malignmark','menclose','merror','mfenced','mfrac','mi','mlongdiv','mmultiscripts','mn','mo','mover','mpadded','mphantom','mroot','mrow','ms','mscarries','mscarry','msgroup','msline','msrow','mspace','msqrt','mstack','mstyle','msub','msup','msubsup','mtable','mtd','mtext','mtr','munder','munderover','semantics','annotation','annotation-xml',
];

// vitepress基础配置
const vitePressConfig = {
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
      { text: '试验作业指导书', link: '/sop/' },
	  { text: '标准规范', link: '/standard/' },
      //{ text: '设备操作手册', link: '/equipment/' },
      //{ text: '记录模板下载', link: '/template/' }
    ],
    // 侧边栏 交由withSidebar自动生成
    //sidebar: {},
	// 全局关闭上一篇、下一篇
    docFooter: {
      prev: false,
      next: false
    },
    lastUpdated: {
      text: '最后更新于',
      formatOptions: { dateStyle: 'full', timeStyle: 'short' }
    },
	// 编辑此页链接
    editLink: {
      pattern: 'https://github.com/yolo-work/met-lab-docs/edit/master/docs/:path',
      text: '编辑此页'
    },
  }
};

// vitepress‑sidebar自动侧边栏配置
const sidebarOption = {
  documentRootPath:"/docs", // 文档根目录，你的md文件都在这里！重要！
  scanStartPath:null,
  resolvePath:"/",
  useTitleFromFrontmatter:true, //优先读取md frontmatter title作为侧边栏显示文字
  useTitleFromFileHeading:false, //关闭读取#一级标题，避免干扰
  //hyphenToSpace:true, // 将文件名中横线转空格
  sortMenusOrderNumericallyFromLink:true, // 按磁盘文件名做数字自然排序
  collapsed:false, // 目录默认展开
  // 排除不需要扫描的文件
  excludeByGlobPattern:["index.md"],
  debugPrint:false // 设置true，构建控制台打印侧边栏生成结果调试
};

// 导出包装好的配置
export default defineConfig(withSidebar(vitePressConfig, sidebarOption));