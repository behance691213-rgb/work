# 杨浩｜AI 产品经理在线简历

这是当前在线简历的 GitHub 交付版（Version 8），使用 Next.js 构建，支持手机、iPad 和电脑端，并包含两个可交互的 Agent 作品：

- 小红书内容运营 Agent：Brief、Planner、Writer、Visual、Publisher、Review 六角色协作
- AdPilot 广告投放 Agent：Supervisor、Strategy、Audience、Budget、Analytics、Human Review 六角色协作

## 当前状态

- 网站可完整静态导出并部署到 GitHub Pages。
- 两个 Agent 当前运行作品演示数据，不会登录小红书或广告账户，也不会创建真实投放计划。
- `worker/` 保留了后续服务端接入的代码骨架，但尚未与当前两个演示页面正式连通。
- DeepSeek API Key 不能写入前端源码或公开 GitHub 仓库，正式接入时必须放在服务端 Secret 中。

## 手动上传到 GitHub

请先阅读 [UPLOAD-GUIDE.md](./UPLOAD-GUIDE.md)。上传时必须包含隐藏目录 `.github` 和文件 `.gitignore`，否则 GitHub Pages 自动发布不会生效。

## GitHub Pages 发布

1. 将全部文件上传到公开仓库的 `main` 分支。
2. 打开仓库的 **Settings → Pages**。
3. 在 **Build and deployment** 中把 **Source** 设置为 **GitHub Actions**。
4. 打开仓库的 **Actions** 页面，等待 `Deploy resume to GitHub Pages` 运行完成。

默认访问地址：

```text
https://你的GitHub用户名.github.io/仓库名/
```

如果仓库名是 `你的GitHub用户名.github.io`，地址则为：

```text
https://你的GitHub用户名.github.io/
```

项目通过 GitHub Pages 的实际发布路径设置 `basePath`，不需要手动修改页面链接。

## 本地运行

建议使用 Node.js 22：

```bash
npm install
npm run dev
```

生产构建：

```bash
npm run build
```

构建成功后，静态网站位于 `out/` 目录。

## 绑定自定义域名

先确保 GitHub Pages 默认地址可以正常访问，然后：

1. 打开 **Settings → Pages → Custom domain**。
2. 填写已购买的域名。
3. 按域名服务商要求设置 DNS。
4. DNS 生效后启用 **Enforce HTTPS**。
5. 在 Actions 页面重新运行一次部署。

## 后续接入 DeepSeek

推荐结构：

```text
浏览器页面 → 服务端接口/Cloudflare Worker → DeepSeek API
```

正式接入前需要完成：

1. 根据 DeepSeek 实际开放文档确认接口地址、模型 ID 和返回结构。
2. 把 `DEEPSEEK_API_KEY` 保存为服务端 Secret。
3. 将 `XhsWorkflow.tsx` 和 `AdOpsConsole.tsx` 的生成流程接入服务端接口。
4. 增加超时、限流、错误提示、内容审核和人工确认。
5. 不在浏览器代码、`.env.example` 或 GitHub 仓库中保存真实密钥。

## 主要目录

```text
app/page.tsx                              首页
app/globals.css                           首页及文章样式
app/agents.css                            Agent 页面样式
app/agents/components/XhsWorkflow.tsx     小红书 Agent 演示
app/agents/components/AdOpsConsole.tsx    AdPilot Agent 演示
app/thinking/                             三篇思考文章
.github/workflows/deploy-pages.yml        GitHub Pages 自动部署
worker/                                   后续模型服务端接入骨架
```

## 安全提醒

- 不要把真实 DeepSeek API Key 上传到 GitHub。
- 不要把广告账户 Token、小红书账号信息或用户隐私数据写入演示代码。
- 正式开放真实模型调用前，应增加服务端限流和成本保护。
