# 🚀 快速部署指南

## 用户名确认
GitHub 账号: `wangzhiliu-ai`

---

## 步骤 1：在 GitHub 创建仓库

访问：https://github.com/new

填写信息：
- **Repository name**: `倾心-酒店合作站`
- **Description**: 酒店合作风险保障体系展示网站
- **Public** (推荐) 或 Private
- **不要勾选** "Add a README file"

点击 **"Create repository"**

---

## 步骤 2：推送代码

在终端执行：

```bash
cd /Users/wangzhiliu/Git/倾心-酒店合作站

# 推送代码
git push -u origin master
```

---

## 步骤 3：启用 GitHub Pages

1. 打开仓库页面：
   `https://github.com/wangzhiliu-ai/倾心-酒店合作站`

2. 点击顶部菜单 **Settings**

3. 左侧菜单点击 **Pages**

4. Source 选择：
   - **GitHub Actions** (推荐，使用工作流自动部署)

5. 等待 1-2 分钟，自动部署完成

---

## 访问网站

✅ 部署成功后访问：
```
https://wangzhiliu-ai.github.io/倾心-酒店合作站
```

---

## 查看部署状态

- Actions 页面：
  `https://github.com/wangzhiliu-ai/倾心-酒店合作站/actions`

- 如果显示绿色 ✅，表示部署成功
- 如果显示红色 ❌，点击查看错误日志

---

## 后续更新

```bash
cd /Users/wangzhiliu/Git/倾心-酒店合作站

git add .
git commit -m "更新内容"
git push

# 自动触发重新部署
```
