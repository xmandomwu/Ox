# 蓝鲸观测平台原型

这是一个交互式的蓝鲸观测平台Web原型，包含完整的导航系统和用户交互功能。

## 📁 项目结构

```
bluewhale-prototype/
├── index.html          # 主HTML文件
├── styles.css          # 样式表
├── script.js           # JavaScript交互逻辑
├── backup.sh           # 备份脚本
├── restore.sh          # 恢复脚本
├── VERSION_HISTORY.md  # 版本历史记录
├── README.md           # 项目说明文档
└── backups/            # 备份目录
    └── v1.0-baseline_20251017_164605/  # 基础版本备份
```

## 🚀 快速开始

### 运行原型
直接在浏览器中打开 `index.html` 文件即可。

### 功能特性
- ✅ 三级菜单导航系统
- ✅ 动态面包屑导航
- ✅ 菜单折叠/展开
- ✅ 业务切换
- ✅ 深色主题（顶部和侧边栏）
- ✅ 响应式布局
- ✅ Hover交互效果

## 📦 版本管理

### 创建新备份

```bash
# 基本用法
./backup.sh v1.1-description "版本描述"

# 示例
./backup.sh v1.1-homepage "添加首页内容和交互"
./backup.sh v1.2-issues "实现Issues页面表格"
```

备份会自动创建到 `backups/` 目录，包含时间戳。

### 查看可用备份

```bash
./restore.sh
```

这会列出所有可用的备份版本及其详细信息。

### 恢复到某个版本

```bash
# 基本用法
./restore.sh backups/版本目录名

# 示例
./restore.sh backups/v1.0-baseline_20251017_164605
```

恢复前会自动创建安全备份，以防误操作。

### 手动备份（不使用脚本）

```bash
# 创建备份目录
mkdir -p backups/v1.x-name_$(date +%Y%m%d_%H%M%S)

# 复制文件
cp index.html styles.css script.js backups/v1.x-name_YYYYMMDD_HHMMSS/
```

### 手动恢复（不使用脚本）

```bash
# 恢复文件
cp backups/v1.0-baseline_20251017_164605/* .
```

## 📚 版本历史

查看 `VERSION_HISTORY.md` 文件了解详细的版本历史和变更记录。

### 当前版本

**v1.0-baseline** (2025-10-17)
- 基础导航系统
- 三级菜单
- 面包屑导航
- 菜单交互功能
- 深色主题

## 🛠️ 开发指南

### 文件说明

#### index.html
- HTML结构定义
- 包含顶部导航、侧边栏、内容区域
- 使用语义化标签

#### styles.css
- 所有样式定义
- 使用Flexbox布局
- CSS过渡动画
- 响应式设计
- 深色主题变量

#### script.js
- 交互逻辑实现
- 事件处理
- 状态管理
- DOM操作

### 修改建议

1. **添加新菜单**
   - 在 `index.html` 中添加菜单项
   - 在 `script.js` 中更新 `menuBreadcrumbs` 和 `quickSwitchMenus`
   - 必要时添加样式到 `styles.css`

2. **添加页面内容**
   - 在 `script.js` 中创建内容生成方法
   - 在 `selectMenu` 方法中调用相应的内容生成
   - 在 `styles.css` 中添加页面特定样式

3. **修改主题色**
   - 在 `styles.css` 开头定义颜色变量
   - 全局替换颜色值

### 最佳实践

1. **修改前先备份**
   ```bash
   ./backup.sh v1.x-before-changes "修改前的备份"
   ```

2. **测试后再备份**
   ```bash
   ./backup.sh v1.x-after-changes "功能实现完成"
   ```

3. **更新版本历史**
   - 每次备份后更新 `VERSION_HISTORY.md`
   - 记录主要变更和注意事项

4. **保持代码整洁**
   - 使用一致的缩进（2空格）
   - 添加注释说明复杂逻辑
   - 删除无用代码

## 🐛 常见问题

### Q: 如何查看当前是哪个版本？
A: 查看 `VERSION_HISTORY.md` 最后的版本记录，或者对比 `backups/` 目录中的文件。

### Q: 恢复后出现问题怎么办？
A: 恢复操作会自动创建安全备份在 `backups/before-restore_*` 目录，可以快速回退：
```bash
./restore.sh backups/before-restore_YYYYMMDD_HHMMSS
```

### Q: 如何比较两个版本的差异？
A: 使用 `diff` 命令：
```bash
diff backups/v1.0-baseline_*/script.js backups/v1.1-homepage_*/script.js
```

### Q: 备份占用空间太大怎么办？
A: 可以删除旧的备份：
```bash
# 查看备份大小
du -sh backups/*

# 删除特定备份
rm -rf backups/版本目录名
```

## 📝 待办事项

- [ ] 实现首页内容
- [ ] 实现Issues页面
- [ ] 实现仪表盘页面
- [ ] 实现监控告警页面
- [ ] 添加数据可视化图表
- [ ] 优化移动端显示
- [ ] 添加搜索功能
- [ ] 添加用户偏好设置

## 📄 许可

此项目仅供学习和演示使用。

## 🔗 相关资源

- [蓝鲸智云官网](https://bk.tencent.com/)
- [MDN Web Docs](https://developer.mozilla.org/)
- [CSS Tricks](https://css-tricks.com/)

---

*最后更新: 2025-10-17*
