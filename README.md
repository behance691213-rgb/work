# 杨浩｜在线简历

这是一份可同时适配手机与电脑的个人在线简历，使用 Next.js 构建，并通过 GitHub Actions 自动发布到 GitHub Pages。页面将项目能力明确分为三种状态：

- 真实业务：任职期间已经实际交付的项目与结果。
- 交互原型：使用预设案例和模拟数据验证流程、交互与产品方案。
- 规划能力：尚未在生产环境上线的 Agent 升级设计。

当前小红书笔记生成 Agent 和 AdPilot 广告投放 Agent 均属于交互原型。页面中的结果、运行日志和置信度为模拟内容，尚未调用真实模型，也未连接真实内容或广告平台。

## 上传到 GitHub

1. 在 GitHub 新建一个公开仓库，例如 `yang-hao-resume`。
2. 将本项目中的全部文件上传到仓库的 `main` 分支。
3. 打开仓库的 **Settings → Pages**。
4. 在 **Build and deployment** 中，将 **Source** 设为 **GitHub Actions**。
5. 打开仓库的 **Actions** 页面，等待 `Deploy resume to GitHub Pages` 工作流完成。

发布完成后，默认访问地址为：

```text
https://你的GitHub用户名.github.io/仓库名/
```

如果仓库名就是 `你的GitHub用户名.github.io`，地址则为：

```text
https://你的GitHub用户名.github.io/
```

项目会读取 GitHub Pages 的实际发布路径，自动处理普通仓库、`用户名.github.io` 仓库和自定义域名之间的路径差异，无需手动修改代码。

## 可选：后续接入 DeepSeek Agent 接口

GitHub Pages 是静态网站，不能安全保存 DeepSeek API Key。项目在 `worker/` 目录保留了 Cloudflare Worker 接入方案，可提供两个接口：

```text
POST /api/xhs
POST /api/ads
GET  /health
```

### 1. 注册并登录 Cloudflare

在项目根目录执行：

```bash
npx wrangler login
```

### 2. 配置允许访问的域名

打开 `worker/wrangler.jsonc`，把 `ALLOWED_ORIGINS` 改成你的 GitHub Pages 地址和自定义域名，多个域名用英文逗号分隔：

```json
"ALLOWED_ORIGINS": "https://用户名.github.io,https://你的域名.com"
```

### 3. 安全保存 DeepSeek API Key

执行：

```bash
npx wrangler secret put DEEPSEEK_API_KEY --config worker/wrangler.jsonc
```

根据提示粘贴 API Key。真实密钥只保存在 Cloudflare，不要写入代码、`.env` 或 GitHub 仓库。

### 4. 发布接口

```bash
npm run deploy:worker
```

发布成功后会得到类似地址：

```text
https://yang-hao-agent-api.你的账户.workers.dev
```

访问 `/health`，看到 `{"status":"ok"}` 说明接口正常。

### 5. 让 GitHub Pages 连接接口

打开 GitHub 仓库：

```text
Settings → Secrets and variables → Actions → Variables
```

新建仓库变量：

```text
名称：NEXT_PUBLIC_AGENT_API_URL
值：https://yang-hao-agent-api.你的账户.workers.dev
```

设置变量后，还需要将当前使用的 `XhsWorkflow.tsx` 和 `AdOpsConsole.tsx` 接入上述接口，并完成真实返回、失败重试、结构校验和状态标识。仅配置变量不会把当前交互原型自动变成真实模型生成。

## 绑定自己的域名

网站成功发布后，可在 **Settings → Pages → Custom domain** 填写已购买的域名，再按照域名服务商的要求配置 DNS。域名保存后重新运行一次部署工作流，项目会自动改用域名根路径。建议等 GitHub Pages 默认地址可以正常访问后，再配置自定义域名。

## 本地构建检查

```bash
npm install
GITHUB_PAGES=true NEXT_PUBLIC_BASE_PATH=/yang-hao-resume npm run build:github
```

静态网站会生成在 `out/` 目录中。

本地同时调试 Agent 时：

```bash
cp worker/.dev.vars.example worker/.dev.vars
# 在 worker/.dev.vars 中填写本地 DeepSeek Key，该文件不会被 Git 提交
npm run dev:worker
```

另开一个终端：

```bash
cp .env.example .env.local
npm run dev
```

## 内容入口

- 首页：`app/page.tsx`
- 全局样式：`app/globals.css`
- 小红书交互原型：`app/agents/components/XhsWorkflow.tsx`
- AdPilot交互原型：`app/agents/components/AdOpsConsole.tsx`
- DeepSeek接口接入参考组件：`app/agents/components/AgentStudio.tsx`
- 小红书Agent：`app/agents/xhs/page.tsx`
- 广告投放Agent：`app/agents/adpilot/page.tsx`
- DeepSeek后端：`worker/src/index.ts`
- “如何分析需求”：`app/thinking/analyzing-needs/page.tsx`
- “如何定义需求”：`app/thinking/defining-needs/page.tsx`
- GitHub Pages 自动部署：`.github/workflows/deploy-pages.yml`

## 注意

- GitHub Pages 只发布静态前端，DeepSeek Key必须保存在Worker的Secret中。
- 当前两个在线 Agent 页面明确使用模拟数据，不会伪装成真实模型生成。
- Worker默认对单个访问来源做轻量次数限制；正式大规模开放前，建议再配置Cloudflare平台级限流或Turnstile。
- 联系按钮采用邮件链接，不依赖后端服务。
- 后续每次向 `main` 分支提交修改，GitHub Actions 都会自动重新构建并发布。
