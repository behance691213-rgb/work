# GitHub 手动上传说明

## 第一步：解压文件

解压 `yang-hao-resume-github-v8.zip`，进入 `yang-hao-resume-github-v8` 文件夹。

## 第二步：上传全部文件

打开你已经创建好的公开仓库，选择：

```text
Add file → Upload files
```

将文件夹内的全部文件和目录拖入上传区域。重点确认以下文件也已上传：

```text
.github/workflows/deploy-pages.yml
.gitignore
app/
public/
package.json
package-lock.json
next.config.ts
```

不要上传以下内容：

```text
node_modules/
.next/
out/
.env.local
真实 API Key
```

填写提交说明，例如：

```text
Upload latest online resume
```

然后点击 **Commit changes**。

## 第三步：开启 GitHub Pages

进入：

```text
Settings → Pages → Build and deployment
```

将 **Source** 设置为 **GitHub Actions**。

进入仓库顶部的 **Actions**，等待 `Deploy resume to GitHub Pages` 变成绿色。首次发布通常需要几分钟。

## 第四步：检查访问地址

部署完成后，在：

```text
Settings → Pages
```

可以看到公开访问地址。

如果工作流失败，请保留 Actions 页面中的错误截图，再进行排查，不要反复删除或重新创建仓库。
