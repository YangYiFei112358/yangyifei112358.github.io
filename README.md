# 个人主页 · GitHub Pages

一个适合放在 GitHub Pages 上的单页个人主页。页面包含个人介绍、项目、能力、经历与联系方式，并会在每次推送到 `main` 分支时自动构建和发布。

## 先替换你的资料

所有主要文案都集中在 [`app/content.ts`](app/content.ts)。发布前至少替换：

- `name` 与 `shortName`
- `role`、`location` 与首页介绍
- `projects` 中的示例项目
- `experience` 中带方括号的占位内容
- `contact.email` 与 `contact.socials` 中准备公开的联系方式

页面结构在 `app/page.tsx`，视觉样式在 `app/globals.css`。

## 本地预览

需要 Node.js 22.13 或更高版本。

```bash
npm install
npm run dev
```

然后访问 <http://localhost:3000>。

如果 Windows PowerShell 阻止执行 `npm.ps1`，可以把命令中的 `npm` 改成 `npm.cmd`，或在 Git Bash / 命令提示符中运行。

构建静态文件：

```bash
npm run build
```

构建结果会写入 `out/`。

## 发布到 GitHub Pages

### 1. 新建 GitHub 仓库

- 想使用根地址 `https://你的用户名.github.io/`：仓库必须命名为 `你的用户名.github.io`。
- 使用其他仓库名也可以：地址会是 `https://你的用户名.github.io/仓库名/`。

本地文件夹叫什么不影响最终地址。GitHub Free 用户需要使用公开仓库。

### 2. 推送当前代码

把下面的地址替换成你的仓库地址：

```bash
git add .
git commit -m "Create personal homepage"
git remote add origin https://github.com/你的用户名/你的仓库名.git
git push -u origin main
```

### 3. 启用 Pages

打开 GitHub 仓库：

`Settings → Pages → Build and deployment → Source → GitHub Actions`

之后每次推送到 `main`，`.github/workflows/pages.yml` 都会自动构建并发布。工作流会自动适配根域个人站和带仓库路径的项目站。

可参考 GitHub 官方文档：[创建 Pages 站点](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site) 与 [使用自定义工作流](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)。

## 项目结构

```text
app/
  content.ts       # 个人资料与项目内容
  page.tsx         # 页面结构
  globals.css      # 视觉样式与响应式布局
  layout.tsx       # 标题和分享元信息
public/            # 静态资源
.github/workflows/ # GitHub Pages 自动发布
```

## 技术说明

- Next.js 静态导出，不需要服务器或数据库
- 使用系统字体，无需从 Google Fonts 下载字体
- 支持键盘导航、减少动态效果偏好和手机布局
- 自动处理 GitHub Pages 的仓库子路径
