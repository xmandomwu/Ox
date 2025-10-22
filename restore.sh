#!/bin/bash

# 蓝鲸观测平台 - 版本恢复脚本
# 使用方法: ./restore.sh [backup-directory]
# 示例: ./restore.sh backups/v1.0-baseline_20251017_164605

# 颜色定义
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# 显示可用的备份版本
show_available_backups() {
    echo -e "${BLUE}📂 可用的备份版本:${NC}"
    echo ""
    ls -1 backups/ | while read dir; do
        if [ -d "backups/$dir" ]; then
            # 提取版本信息
            version=$(echo "$dir" | cut -d'_' -f1)
            timestamp=$(echo "$dir" | cut -d'_' -f2-)
            
            # 检查文件是否存在
            if [ -f "backups/$dir/index.html" ] && [ -f "backups/$dir/styles.css" ] && [ -f "backups/$dir/script.js" ]; then
                echo -e "  ${GREEN}✓${NC} $dir"
                echo "     版本: $version"
                echo "     时间: $timestamp"
                
                # 显示文件行数
                html_lines=$(wc -l < "backups/$dir/index.html" | tr -d ' ')
                css_lines=$(wc -l < "backups/$dir/styles.css" | tr -d ' ')
                js_lines=$(wc -l < "backups/$dir/script.js" | tr -d ' ')
                echo "     文件: HTML($html_lines行) CSS($css_lines行) JS($js_lines行)"
                echo ""
            fi
        fi
    done
}

# 如果没有参数，显示可用备份并退出
if [ -z "$1" ]; then
    echo -e "${YELLOW}使用方法:${NC} ./restore.sh [backup-directory]"
    echo -e "${YELLOW}示例:${NC} ./restore.sh backups/v1.0-baseline_20251017_164605"
    echo ""
    
    # 检查是否有备份
    if [ -d "backups" ] && [ "$(ls -A backups 2>/dev/null)" ]; then
        show_available_backups
        echo -e "${YELLOW}提示:${NC} 复制上面的备份目录路径作为参数运行此脚本"
    else
        echo -e "${RED}❌ 没有找到任何备份${NC}"
    fi
    exit 1
fi

BACKUP_DIR="$1"

# 检查备份目录是否存在
if [ ! -d "$BACKUP_DIR" ]; then
    echo -e "${RED}❌ 错误: 备份目录不存在: $BACKUP_DIR${NC}"
    echo ""
    show_available_backups
    exit 1
fi

# 检查备份文件是否完整
echo -e "${BLUE}🔍 检查备份文件...${NC}"
FILES_OK=true

if [ ! -f "$BACKUP_DIR/index.html" ]; then
    echo -e "${RED}  ✗ 缺少 index.html${NC}"
    FILES_OK=false
fi

if [ ! -f "$BACKUP_DIR/styles.css" ]; then
    echo -e "${RED}  ✗ 缺少 styles.css${NC}"
    FILES_OK=false
fi

if [ ! -f "$BACKUP_DIR/script.js" ]; then
    echo -e "${RED}  ✗ 缺少 script.js${NC}"
    FILES_OK=false
fi

if [ "$FILES_OK" = false ]; then
    echo -e "${RED}❌ 备份文件不完整，无法恢复${NC}"
    exit 1
fi

echo -e "${GREEN}  ✓ 备份文件完整${NC}"
echo ""

# 确认恢复操作
echo -e "${YELLOW}⚠️  警告: 此操作将覆盖当前的文件！${NC}"
echo -e "${YELLOW}确定要恢复到: $BACKUP_DIR ?${NC}"
echo -n "输入 'yes' 确认，或按 Enter 取消: "
read -r CONFIRM

if [ "$CONFIRM" != "yes" ]; then
    echo -e "${BLUE}已取消恢复操作${NC}"
    exit 0
fi

# 备份当前版本（防止误操作）
SAFETY_BACKUP="backups/before-restore_$(date +%Y%m%d_%H%M%S)"
mkdir -p "$SAFETY_BACKUP"
echo ""
echo -e "${BLUE}📦 创建安全备份到: $SAFETY_BACKUP${NC}"
cp index.html "$SAFETY_BACKUP/" 2>/dev/null && echo "  ✓ index.html"
cp styles.css "$SAFETY_BACKUP/" 2>/dev/null && echo "  ✓ styles.css"
cp script.js "$SAFETY_BACKUP/" 2>/dev/null && echo "  ✓ script.js"

# 恢复文件
echo ""
echo -e "${BLUE}🔄 正在恢复文件...${NC}"
cp "$BACKUP_DIR/index.html" . && echo "  ✓ index.html"
cp "$BACKUP_DIR/styles.css" . && echo "  ✓ styles.css"
cp "$BACKUP_DIR/script.js" . && echo "  ✓ script.js"

echo ""
echo -e "${GREEN}✅ 恢复完成！${NC}"
echo -e "${BLUE}已恢复到版本:${NC} $BACKUP_DIR"
echo -e "${BLUE}安全备份保存在:${NC} $SAFETY_BACKUP"
echo ""
echo -e "${YELLOW}💡 提示:${NC} 如果恢复有误，可以使用安全备份快速回退"
echo "   ./restore.sh $SAFETY_BACKUP"
echo ""

