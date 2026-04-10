# 倾心-酒店合作站

酒店合作风险保障体系展示网站

## 项目结构

```
倾心-酒店合作站/
├── app/                    # 源代码（开发用）
│   ├── src/               # React 源代码
│   ├── dist/              # 构建输出（GitHub Pages 部署用）
│   └── package.json       # 项目依赖
└── .gitignore             # Git 忽略配置
```

## GitHub Pages 部署指南

### 方法 1：直接部署 dist 目录

1. 在 GitHub 创建新仓库
2. 将项目推送到仓库：
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/你的用户名/仓库名.git
   git push -u origin main
   ```

3. 启用 GitHub Pages：
   - 进入仓库 Settings → Pages
   - Source 选择 "Deploy from a branch"
   - Branch 选择 `main`，文件夹选择 `/ (root)`
   - 点击 Save

4. 访问网站：`https://你的用户名.github.io/仓库名`

### 方法 2：使用 GitHub Actions 自动部署

创建 `.github/workflows/deploy.yml`：

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Deploy to GitHub Pages
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./app/dist
```

## 本地开发

```bash
cd app
npm install
npm run dev
```

## 构建

```bash
cd app
npm run build
```

构建后的文件位于 `app/dist/` 目录。

## 技术栈

- React + TypeScript
- Vite
- Tailwind CSS
- shadcn/ui

## 许可证

私有项目，未经授权不得转载或使用。
