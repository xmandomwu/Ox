# 使用示例

## 场景1：开始新功能开发前备份

\`\`\`bash
# 备份当前稳定版本
./backup.sh v1.1-stable "开始Issues页面开发前的稳定版本"
\`\`\`

## 场景2：功能开发完成后备份

\`\`\`bash
# 开发完成，创建新版本备份
./backup.sh v1.2-issues "完成Issues页面的表格、过滤器和操作功能"
\`\`\`

## 场景3：发现问题需要回滚

\`\`\`bash
# 1. 查看可用版本
./restore.sh

# 2. 恢复到之前的版本
./restore.sh backups/v1.1-stable_20251017_150000

# 系统会自动创建安全备份，如：
# backups/before-restore_20251017_160000
\`\`\`

## 场景4：恢复后发现回滚错了

\`\`\`bash
# 使用自动创建的安全备份恢复
./restore.sh backups/before-restore_20251017_160000
\`\`\`

## 场景5：查看版本历史

\`\`\`bash
# 查看版本历史文档
cat VERSION_HISTORY.md

# 或在浏览器中打开
open VERSION_HISTORY.md
\`\`\`

## 场景6：比较不同版本

\`\`\`bash
# 比较两个版本的JavaScript文件差异
diff backups/v1.1-stable_*/script.js backups/v1.2-issues_*/script.js

# 使用彩色diff
diff -u backups/v1.1-stable_*/script.js backups/v1.2-issues_*/script.js | colordiff

# 比较所有文件
diff -r backups/v1.1-stable_* backups/v1.2-issues_*
\`\`\`

## 场景7：删除旧备份释放空间

\`\`\`bash
# 查看备份占用空间
du -sh backups/*

# 删除不需要的备份
rm -rf backups/v1.0-test_*

# 只保留最近5个备份（高级用法）
ls -t backups/ | tail -n +6 | xargs -I {} rm -rf backups/{}
\`\`\`

## 场景8：每日开发工作流

\`\`\`bash
# 早上开始工作 - 备份昨天的版本
./backup.sh v1.x-morning "早上工作开始前的版本"

# 中午测试完成 - 备份上午的工作
./backup.sh v1.x-noon "上午完成了XXX功能"

# 晚上下班前 - 备份今天的工作
./backup.sh v1.x-evening "今天完成了XXX和YYY功能"
\`\`\`

## 场景9：实验性修改

\`\`\`bash
# 准备尝试新的实现方式
./backup.sh v1.x-before-experiment "尝试新的侧边栏交互方式前"

# 实验失败，快速回滚
./restore.sh backups/v1.x-before-experiment_*

# 实验成功，创建新版本
./backup.sh v1.x-new-sidebar "新的侧边栏交互实现成功"
\`\`\`

## 场景10：团队协作

\`\`\`bash
# 分享特定版本给团队成员
# 将备份目录打包
tar -czf bluewhale-v1.2-issues.tar.gz backups/v1.2-issues_*/

# 团队成员解压并恢复
tar -xzf bluewhale-v1.2-issues.tar.gz
./restore.sh backups/v1.2-issues_*/
\`\`\`

## 快捷命令别名（可选）

可以在 \`~/.bashrc\` 或 \`~/.zshrc\` 中添加：

\`\`\`bash
# 添加到 shell 配置文件
alias bw-backup='./backup.sh'
alias bw-restore='./restore.sh'
alias bw-versions='./restore.sh'
alias bw-history='cat VERSION_HISTORY.md'

# 使用示例
bw-backup v1.3-homepage "完成首页开发"
bw-versions
bw-restore backups/v1.2-issues_*
\`\`\`

## 注意事项

1. **版本命名规范**
   - 使用有意义的版本号和描述
   - 格式：v主版本.次版本-功能描述
   - 示例：v1.1-homepage, v1.2-issues, v2.0-redesign

2. **定期清理**
   - 定期删除不需要的备份
   - 保留重要的里程碑版本
   - 建议每周清理一次

3. **文档更新**
   - 每次重要备份后更新 VERSION_HISTORY.md
   - 记录主要变更和注意事项
   - 便于后续查找和理解

4. **测试恢复**
   - 定期测试恢复功能是否正常
   - 确保备份文件完整可用
   - 避免在需要时发现备份损坏

---

*提示：所有脚本都有详细的帮助信息，直接运行即可查看*
