# met-lab-docs
理化试验文档，放标准、手册等

基于 VitePress 的文档库，用于在线浏览 PDF、docx、xlsx 等资料



## 目录结构说明

```
met-lab-docs/
├── docs/
│   ├── .vitepress/
│   │   └── config.js        # VitePress 主配置
│   ├── public/              # 放静态附件：PDF、Excel、Word、图片
│   │   ├── demo.pdf
│   │   └── report.xlsx
│   ├── index.md             # 首页
│   └── *.md                 # 其他文档页面
├── .gitignore
├── package.json
└── README.md
```

> ✅ 附件存放规则：
> 所有 PDF / docx / xlsx / 图片，统一放到 `docs/public/`
> 打包后访问路径和目录一致：`docs/public/demo.pdf` → 访问 `/demo.pdf`
> ❌ 不要放到 `.vitepress` 里面，不会被作为静态资源输出。



## 本地开发运行

### 前置要求
- 版本：推荐 Node 22 LTS

```powershell
# 1. 切换 node（已经装好 22）
nvm use 22

# 2. 安装依赖（首次拉取仓库后执行）
npm install -D vitepress

# 3. 本地开发服务（热更新）
npm run docs:dev

# 4. 打包静态产物（用于部署）
npm run docs:build

# 5. 本地预览打包后的静态站
npm run docs:preview
```

本地默认地址：`http://localhost:5173`



## 其他

### Vitepress说明

产物默认输出：`docs/.vitepress/dist`，这是给各个平台上传 / 构建的静态文件夹



base 配置

- 如果部署在独立域名、`xxx.github.io`（用户主页仓库）：`base: '/'`
- 如果部署在项目子路径：`https://user.github.io/repo-name/`，则 `base: '/repo-name/'`（前后斜杠不能少）[Vite](https://main.vitejs.dev/guide/static-deploy?f_link_type=f_linkinlinenote&flow_extra=eyJpbmxpbmVfZGlzcGxheV9wb3NpdGlvbiI6MCwiZG9jX3Bvc2l0aW9uIjowLCJkb2NfaWQiOiJlN2VhNzFkOWQzOTlmOGFhLTc4NGI1MWE4ODcyZWExMWMifQ%3D%3D)
- Vercel、Cloudflare Pages 独立域名一般保持 `base: '/'` 即可。



#### 插件

##### pagefind

pagefind 开启中文分词优化`chineseSearchOptimize()`，替换掉官方`search.provider:local`

**npm run dev 看不到搜索！**pagefind 索引只在构建阶段生成，测试执行：

```bash
npm run docs:build
# 打开 preview 预览页面才能看到搜索框与搜索结果
npm run docs:preview
```



pagefind 提取页面标题的规则：优先取页面内`<h1>`的文本，**不会读取 md frontmatter，也不会读取磁盘 md 文件名**

每篇 md 文档，第一行写`# {{ $frontmatter.title }}`，把 frontmatter 标题渲染成页面`<h1>`，pagefind 自动抓取 h1 作为文档标题参与索引。



##### vitepress‑sidebar

vitepress‑sidebar：`documentRootPath: "/docs"` 适配目录；自动生成多组侧边栏 `/standard/` `/sop/` `/equipment/` `/template/`，不再手写 items 数组

vitepress‑sidebar 工作说明

- 它会扫描`docs/standard/`、`docs/sop/`、`docs/equipment/`、`docs/template/`下全部 md，自动生成多侧边栏，和手写 `sidebar:{ "/sop/": [...] }` 效果完全一致 [VitePress ...](https://vitepress-sidebar.cdget.com/?f_link_type=f_linkinlinenote&flow_extra=eyJpbmxpbmVfZGlzcGxheV9wb3NpdGlvbiI6MCwiZG9jX3Bvc2l0aW9uIjowLCJkb2NfaWQiOiJkMGJjZTI3NjYwOWYwMzU0LWMxMjA1NjYyMzQ1ZTBhMzYifQ%3D%3D)。

- 文件命名：支持 `3‑1.GBT228.1‑2021_xxx.md` 这种带序号文件名，自动剥离前缀，提取标题。

- 如果需要手动覆盖个别条目的显示名称：在 md 头部写 frontmatter：

  ```
  ---
  title: GB/T228.1‑2021金属材料拉伸试验
  ---
  正文...
  ```



排序：

- 排序依据永远是磁盘上的文件名，不是 frontmatter 的 title！ frontmatter title 只控制侧边栏显示文字，不参与排序。



##### vitepress‑plugin‑image‑viewer

弃用之前 `medium‑zoom`，改用基于 viewerjs 的 `vitepress‑plugin‑image‑viewer`，markdown 内图片自动支持点击放大、轮播、拖拽、旋转，理化标准文档截图、试验照片体验更好。

**功能说明**

1. Markdown 普通图片 `![图注](./xxx.png)` 自动支持点击放大，支持旋转、缩放、轮播切换多张图片，不需要写任何额外标签。

2. 手动组件用法（md 中使用）：

   ```html
   <vImageViewer src="images/1.png" alt="图片1" :inline="false" />
   ```



### `<table>` 内部的 LaTeX 公式渲染问题

在 VitePress 中，原生 HTML 块级标签（如 `<table>`）内部的内容默认会被 Markdown 解析器视为纯 HTML，从而**跳过 Markdown 语法和 LaTeX 公式（`markdown-it-mathjax3` 或 `markdown-it-katex`）的渲染**。 

根据 CommonMark 规范，在 HTML 标签内部加上**空行**，可以强制让 VitePress 的 Markdown 解析器重新接管标签内部的内容，从而正常渲染 LaTeX 公式。

**修改示例：**
在包含公式的 `<td>` 标签前后加上换行

修改前：

```html
<table><tr><td rowspan="3">钢级</td><td rowspan="3">质量等级</td><td colspan="12">化学成分a(质量分数)%</td></tr><tr><td>C</td><td>Si</td><td rowspan="2">Mn</td><td rowspan="2"> $Nb^b$ </td><td rowspan="2"> $V^b$ </td><td rowspan="2"> $Ti^b$ </td><td rowspan="2"> $Als^{b,c}$ </td><td rowspan="2">Cr</td><td rowspan="2">Ni</td><td rowspan="2">Cu</td><td rowspan="2">Mo</td><td rowspan="2">N</td></tr><tr><td colspan="2">不大于</td></tr><tr><td>Q500q</td><td rowspan="4">DEF</td><td>0.11</td><td rowspan="4">0.55</td><td rowspan="4">0.80~1.70</td><td rowspan="2">0.005~0.060</td><td rowspan="4">0.010~0.080</td><td rowspan="4">0.006~0.030</td><td rowspan="4">0.010~0.045</td><td rowspan="2">≤0.80</td><td rowspan="2">≤0.70</td><td rowspan="2">≤0.30</td><td rowspan="2">≤0.30</td><td rowspan="4">≤0.0080</td></tr><tr><td>Q550q</td><td>0.12</td></tr><tr><td>Q620q</td><td>0.14</td><td rowspan="2">0.005~0.090</td><td>0.40~0.80</td><td>0.25~1.00</td><td rowspan="2">0.15~0.55</td><td>0.20~0.50</td></tr><tr><td>Q690q</td><td>0.15</td><td>0.40~1.00</td><td>0.25~1.20</td><td>0.20~0.60</td></tr><tr><td colspan="14">a可添加B元素0.0005%~0.0030%。b钢中Al、Nb、V、Ti可单独或组合加入,单独加入时,应符合表中规定;组合加入时,应至少保证一种合金元素含量达到表中下限规定,上限不做限制,但应满足Nb+V+Ti≤0.22%。c当采用全铝(Alt)含量计算时,全铝(Alt)含量应为0.015%~0.050%。</td></tr></table>
```

修改后：

```html
<table><tr><td rowspan="3">钢级</td><td rowspan="3">质量等级</td><td colspan="12">化学成分a(质量分数)%</td></tr><tr><td>C</td><td>Si</td><td rowspan="2">Mn</td><td rowspan="2"> 

$Nb^b$
</td><td rowspan="2">

$V^b$
</td><td rowspan="2">

$Ti^b$
</td><td rowspan="2">

$Als^{b,c}$
</td><td rowspan="2">Cr</td><td rowspan="2">Ni</td><td rowspan="2">Cu</td><td rowspan="2">Mo</td><td rowspan="2">N</td></tr><tr><td colspan="2">不大于</td></tr><tr><td>Q500q</td><td rowspan="4">D E F</td><td>0.11</td><td rowspan="4">0.55</td><td rowspan="4">0.80~1.70</td><td rowspan="2">0.005~0.060</td><td rowspan="4">0.010~0.080</td><td rowspan="4">0.006~0.030</td><td rowspan="4">0.010~0.045</td><td rowspan="2">≤0.80</td><td rowspan="2">≤0.70</td><td rowspan="2">≤0.30</td><td rowspan="2">≤0.30</td><td rowspan="4">≤0.0080</td></tr><tr><td>Q550q</td><td>0.12</td></tr><tr><td>Q620q</td><td>0.14</td><td rowspan="2">0.005~0.090</td><td>0.40~0.80</td><td>0.25~1.00</td><td rowspan="2">0.15~0.55</td><td>0.20~0.50</td></tr><tr><td>Q690q</td><td>0.15</td><td>0.40~1.00</td><td>0.25~1.20</td><td>0.20~0.60</td></tr><tr><td colspan="14">a 可添加B元素0.0005%~0.0030%。<br/>b 钢中Al、Nb、V、Ti可单独或组合加入,单独加入时,应符合表中规定;组合加入时,应至少保证一种合金元素含量达到表中下限规定,上限不做限制,但应满足Nb+V+Ti≤0.22%。<br/>c 当采用全铝(Alt)含量计算时,全铝(Alt)含量应为0.015%~0.050%。</td></tr></table>
```

> table标签类latex所在行的上面一行必须空一行，latex所在行不能有table标签（`<br/>`可以有），否则无法成功渲染。
>
> latex和前后的表格标签所在行的开头不能有空格，否则渲染报错。在typora编辑时使用源代码模式更方便



详情：[渲染 LaTeX 公式](https://share.google/aimode/Xk4FSNs6zmfjhGGXq)
