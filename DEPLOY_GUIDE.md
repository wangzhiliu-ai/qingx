# GitHub 部署指南

## 方式 1：使用 GitHub CLI（推荐）

```bash
# 安装 gh CLI: https://cli.github.com/

# 登录 GitHub
gh auth login

# 创建仓库并推送
gh repo create 倾心-酒店合作站 --public --source=. --push

# 启用 GitHub Pages
gh repo edit --enable-pages --pages-source-branch=master
```

## 方式 2：手动创建仓库

### 步骤 1：在 GitHub 创建仓库
1. 访问 https://github.com/new
2. 仓库名称：`倾心-酒店合作站` （或你喜欢的名字）
3. 选择 Public（公开）或 Private（私有）
4. 不要勾选 "Add a README file"
5. 点击 "Create repository"

### 步骤 2：推送代码
```bash
cd /Users/wangzhiliu/Git/倾心-酒店合作站

# 添加远程仓库（替换 YOUR_USERNAME 为你的 GitHub 用户名）
git remote add origin https://github.com/YOUR_USERNAME/倾心-酒店合作站.git

# 推送代码
git push -u origin master
```

### 步骤 3：启用 GitHub Pages
1. 打开仓库页面
2. 点击 Settings → Pages
3. Source 选择 "GitHub Actions"
4. 自动部署将开始运行

## 访问网站

部署完成后，网站将可通过以下地址访问：

```
https://YOUR_USERNAME.github.io/倾心-酒店合作站
```

或者如果使用自定义域名：

```
https://YOUR_USERNAME.github.io/REPO_NAME
```

## 部署状态检查

```bash
# 查看 Actions 运行状态
gh run list

# 或者访问网页
# https://github.com/YOUR_USERNAME/倾心-酒店合作站/actions
```

## 后续更新

```bash
# 修改代码后
git add .
git commit -m "更新说明"
git push

# 自动触发重新部署
```
