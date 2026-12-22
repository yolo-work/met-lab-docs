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
