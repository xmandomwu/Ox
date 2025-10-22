#!/bin/bash

# 蓝鲸观测平台 - 快速备份脚本
# 使用方法: ./backup.sh [version-name] [description]
# 示例: ./backup.sh v1.1-homepage "添加首页内容"

# 颜色定义
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# 检查参数
if [ -z "$1" ]; then
    echo -e "${YELLOW}使用方法:${NC} ./backup.sh [version-name] [description]"
    echo -e "${YELLOW}示例:${NC} ./backup.sh v1.1-homepage \"添加首页内容\""
    exit 1
fi

VERSION="$1"
DESCRIPTION="${2:-无描述}"
TIMESTAMP=$(date +%Y%m%d_%H%M%S)
BACKUP_DIR="backups/${VERSION}_${TIMESTAMP}"

# 创建备份目录
mkdir -p "$BACKUP_DIR"

# 复制文件
echo -e "${BLUE}📦 正在备份文件...${NC}"
cp index.html "$BACKUP_DIR/" && echo "  ✓ index.html"
cp styles.css "$BACKUP_DIR/" && echo "  ✓ styles.css"
cp script.js "$BACKUP_DIR/" && echo "  ✓ script.js"

# 统计文件信息
HTML_LINES=$(wc -l < index.html | tr -d ' ')
CSS_LINES=$(wc -l < styles.css | tr -d ' ')
JS_LINES=$(wc -l < script.js | tr -d ' ')

echo ""
echo -e "${GREEN}✅ 备份完成！${NC}"
echo -e "${BLUE}版本号:${NC} $VERSION"
echo -e "${BLUE}时间戳:${NC} $TIMESTAMP"
echo -e "${BLUE}备份位置:${NC} $BACKUP_DIR"
echo -e "${BLUE}描述:${NC} $DESCRIPTION"
echo ""
echo -e "${BLUE}📊 文件统计:${NC}"
echo "  • index.html: $HTML_LINES 行"
echo "  • styles.css: $CSS_LINES 行"
echo "  • script.js: $JS_LINES 行"
echo ""

# 添加到版本历史（可选）
echo -e "${YELLOW}💡 提示:${NC} 请手动更新 VERSION_HISTORY.md 文件记录版本信息"
echo ""
echo "建议添加的版本记录模板："
echo "---"
echo ""
echo "## $VERSION ($TIMESTAMP)"
echo ""
echo "### 版本描述"
echo "$DESCRIPTION"
echo ""
echo "### 备份位置"
echo "\`$BACKUP_DIR/\`"
echo ""
echo "### 主要变更"
echo "- 变更1"
echo "- 变更2"
echo ""
echo "### 文件统计"
echo "- index.html: $HTML_LINES 行"
echo "- styles.css: $CSS_LINES 行"
echo "- script.js: $JS_LINES 行"
echo ""

