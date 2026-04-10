#!/bin/bash
set -e

echo "🚀 开始部署到 GitHub..."

# 检查 gh CLI
if ! command -v gh &> /dev/null; then
    echo "❌ 请先安装 GitHub CLI: https://cli.github.com/"
    exit 1
fi

# 登录检查
if ! gh auth status &> /dev/null; then
    echo "🔐 请先登录 GitHub..."
    gh auth login
fi

# 获取用户名
USERNAME=$(gh api user -q '.login')
echo "✅ 已登录: $USERNAME"

# 创建仓库
echo "📦 创建 GitHub 仓库..."
if gh repo view "$USERNAME/倾心-酒店合作站" &> /dev/null; then
    echo "⚠️  仓库已存在，跳过创建"
else
    gh repo create "倾心-酒店合作站" --public --description "酒店合作风险保障体系展示网站" --source=. --push
    echo "✅ 仓库创建完成"
fi

# 设置 Pages
echo "📄 启用 GitHub Pages..."
gh api repos/$USERNAME/倾心-酒店合作站/pages \
  --method POST \
  --input - <<JSON 2>/dev/null || echo "Pages 可能已启用"
{
  "source": {
    "branch": "master",
    "path": "/"
  }
}
JSON

echo ""
echo "========================================"
echo "✅ 部署完成！"
echo "========================================"
echo ""
echo "📍 仓库地址:"
echo "   https://github.com/$USERNAME/倾心-酒店合作站"
echo ""
echo "🌐 网站地址（约 1-2 分钟后可用）:"
echo "   https://$USERNAME.github.io/倾心-酒店合作站"
echo ""
echo "📊 查看部署状态:"
echo "   https://github.com/$USERNAME/倾心-酒店合作站/actions"
echo ""
