# 洪荒神话项目 — 垃圾文件清理计划

**生成日期：2026-05-10 | 当前版本：v4.16.2**

---

## 🔒 核心文件（绝不删除 — 共8个）

| 文件 | 用途 |
|------|------|
| `game_data_full.json` | 主剧本数据文件（v4.16.2） |
| `game_data_full_v4.16.2.json` | v4.16.2 独立版本副本 |
| `game_engine.js` | 主游戏引擎 |
| `index_final.html` | 主网页版游戏 |
| `README.md` | 项目说明文档 |
| `tap_launch_plan.md` | 发布计划 |
| `validation_report_final.md` | 最终验证报告 |
| `package.json` / `package-lock.json` | npm依赖（构建需要） |

---

## 🛠 保留的实用脚本（共4个）

| 文件 | 用途 |
|------|------|
| `upgrade_to_v4.16.1.js` | v4.16.1 道魔之战修复脚本 |
| `upgrade_to_v4.16.2.js` | v4.16.2 节点扩充脚本 |
| `validate_v4.16.0.js` | 当前版本验证脚本 |
| `simulate_all_characters.js` | 全角色自动模拟脚本 |

---

## 🗑 待删除文件清单（共 93 个）

### 1. 历史版本剧本备份（29个）— 192K~467K each, ~9MB total
> 已有 game_data_full.json (v4.16.2) 作为主文件，历史追溯可通过 git 实现

| 文件 | 删除原因 |
|------|----------|
| `game_data.json` | v3.x 早期基础数据，已被取代 |
| `game_data_full_v4.0.json` | 历史版本备份 |
| `game_data_full_v4.1.json` | 历史版本备份 |
| `game_data_full_v4.2.json` | 历史版本备份 |
| `game_data_full_v4.3.json` | 历史版本备份 |
| `game_data_full_v4.4.json` | 历史版本备份 |
| `game_data_full_v4.5.json` | 历史版本备份 |
| `game_data_full_v4.6.json` | 历史版本备份 |
| `game_data_full_v4.7.json` | 历史版本备份 |
| `game_data_full_v4.8.json` | 历史版本备份 |
| `game_data_full_v4.8_fixed.json` | 修复版备份 |
| `game_data_full_v4.9.json` | 历史版本备份 |
| `game_data_full_v4.10.json` | 历史版本备份 |
| `game_data_full_v4.10.5.json` | 历史版本备份 |
| `game_data_full_v4.10.6.json` | 历史版本备份 |
| `game_data_full_v4.10.7.json` | 历史版本备份 |
| `game_data_full_v4.10.8.json` | 历史版本备份 |
| `game_data_full_v4.10.9.json` | 历史版本备份 |
| `game_data_full_v4.11.0.json` | 历史版本备份 |
| `game_data_full_v4.11.1.json` | 历史版本备份 |
| `game_data_full_v4.12.0.json` | 历史版本备份 |
| `game_data_full_v4.13.0.json` | 历史版本备份 |
| `game_data_full_v4.14.0.json` | 历史版本备份 |
| `game_data_full_v4.14.0_backup.json` | 历史版本备份 |
| `game_data_full_v4.16.0_backup.json` | 中间版本备份 |
| `game_data_full_v4.16.1.json` | 已被 v4.16.2 取代 |
| `game_data_full_v4.16.1_backup.json` | 中间版本备份 |

### 2. 旧版网页文件（6个）— ~2MB total
> index_final.html 为当前唯一网页版

| 文件 | 删除原因 |
|------|----------|
| `index.html` | 原始基础页面 |
| `index_v4.html` | 旧版网页 |
| `index_v5.html` | 旧版网页 |
| `index_v5.0.html` | 旧版网页 |
| `index_final_v2.html` | 旧版最终页 |
| `index_final_v4.14.0_backup.html` | v4.14.0 网页备份 |
| `index_final_v4.15.0_enhanced.html` | v4.15.0 增强版备份 |

### 3. 历代升级脚本（13个）
> v4.16.1~4.16.2 已保留，旧版升级流程已完成

| 文件 | 删除原因 |
|------|----------|
| `upgrade_to_v4.3.js` | 已执行完毕 |
| `upgrade_to_v4.4.js` | 已执行完毕 |
| `upgrade_to_v4.5.js` | 已执行完毕 |
| `upgrade_to_v4.12.0.js` | 已执行完毕 |
| `upgrade_to_v4.13.0.js` | 已执行完毕 |
| `upgrade_to_v4.14.0.js` | 已执行完毕 |
| `upgrade_to_v4.15.0.js` | 已执行完毕 |
| `upgrade_to_v4.16.0.js` | 已执行完毕（被 v4.16.1/4.16.2 包含） |
| `update_html_v4.14.0.js` | 旧版 HTML 同步脚本 |

### 4. 历代Bug修复脚本（11个）
> 所有修复已合并到当前版本

| 文件 | 删除原因 |
|------|----------|
| `fix_game_data_v4.8.js` | 已修复完毕 |
| `fix_game_data_v4.9.js` | 已修复完毕 |
| `fix_game_data_v4.10.js` | 已修复完毕 |
| `fix_game_data_v4.10.1.js` | 已修复完毕 |
| `fix_game_data_v4.10.2.js` | 已修复完毕 |
| `fix_game_data_v4.10.3.js` | 已修复完毕 |
| `fix_deadloop_v4.10.4.js` | 已修复完毕 |
| `fix_luohuo_conditions.js` | 已修复完毕 |
| `fix_orphan_nodes.js` | 已修复完毕 |
| `fix_three_ancestors.js` | 已修复完毕 |
| `fix_three_sages.js` | 已修复完毕 |
| `fix_tian_ting_timeline.js` | 已修复完毕 |

### 5. 旧版验证脚本和报告（14个）
> validate_v4.16.0.js 和 validation_report_final.md 已保留

| 文件 | 删除原因 |
|------|----------|
| `validate_game_data.js` | 早期版本 |
| `validate_exclusive_nodes.js` | 功能已合并 |
| `validate_all_characters_v4.8.js` | 旧版验证 |
| `validate_all_characters_v4.9.js` | 旧版验证 |
| `validate_all_characters_v4.10.js` | 旧版验证 |
| `validate_v4.10.7.js` | 旧版验证 |
| `validate_v4.10.8.js` | 旧版验证 |
| `validate_v4.14.0.js` | 旧版验证 |
| `final_validation.js` | 旧版终验 |
| `final_validation_v4.5.js` | 旧版终验 |
| `final_qa_test.js` | 旧版QA |
| `validation_report_v4.8.md` | 旧版报告 |
| `validation_report_v4.9.md` | 旧版报告 |
| `validation_report_v4.10.md` | 旧版报告 |
| `validation_report_v4.10_final.md` | 旧版报告 |
| `v4.10.4.FINAL_QA.md` | 旧版QA报告 |
| `validation_report_v4.10.7.json` | 旧版JSON报告 |
| `validation_report_v4.10.8.json` | 旧版JSON报告 |
| `validation_report_v4.16.0.json` | 已被 simulation_report 取代 |

### 6. 旧版验证/模拟脚本（9个）

| 文件 | 删除原因 |
|------|----------|
| `verify_v4.3.js` | 旧版验证 |
| `verify_v4.4.js` | 旧版验证 |
| `verify_v4.5.js` | 旧版验证 |
| `verify_luohuo_fix.js` | 已修复完毕 |
| `simulate_v4.4.js` | 旧版模拟 |
| `simulate_v4.4_fixed.js` | 旧版模拟 |
| `test_engine.js` | 旧版测试 |
| `test_dijun_path.js` | 已修复完毕 |
| `game_engine.test.js` | 旧版引擎测试 |

### 7. 旧版构建/生成脚本（5个）

| 文件 | 删除原因 |
|------|----------|
| `generate_web_game.js` | 旧版生成器 |
| `generate_web_game_v5.js` | 旧版生成器 |
| `generate_v5.js` | 旧版生成器 |
| `optimize_engine.js` | 优化已完成 |
| `merge_and_validate.js` | 合并已完成 |

### 8. 已完成的增强脚本（7个）

| 文件 | 删除原因 |
|------|----------|
| `add_exclusive_nodes.js` | 专属节点已添加 |
| `enhance_milestones.js` | 里程碑已增强 |
| `create_zixiao_nodes.js` | 紫霄宫节点已创建 |
| `expand_zixiao_nodes.js` | 紫霄宫已扩充 |
| `create_missing_nodes.js` | 缺失节点已补充 |
| `complete_nodes.js` | 节点已补全 |
| `beautify_ui.js` | UI美化脚本（保留待部署的建议移到新目录） |

### 9. 诊断/调试脚本（2个）

| 文件 | 删除原因 |
|------|----------|
| `diagnose_xiwangmu.js` | 诊断已完成 |
| `print_story_flow.js` | 调试已完成 |

### 10. 旧版数据模板/临时文件（5个）

| 文件 | 删除原因 |
|------|----------|
| `story_nodes_example.json` | 示例文件，已不再需要 |
| `game_schema.json` | 旧版schema |
| `new_story_nodes.json` | 已全量合并到主数据 |
| `expansion_results.json` | 临时结果文件 |
| `incomplete_nodes_list.json` | 已全部修补完毕 |

### 11. 旧版引擎备份（1个）

| 文件 | 删除原因 |
|------|----------|
| `game_engine_v4.2.js` | 旧版引擎备份 |

### 12. 旧版文档和日志（5个）

| 文件 | 删除原因 |
|------|----------|
| `PROGRESS_v4.15.0.md` | 旧版进度记录 |
| `PROJECT_STATUS.md` | 旧版状态报告 |
| `STORY_CONTENT.md` | v3.1 故事内容（已全量在JSON中） |
| `STORY_CONTENT_V3.1.md` | v3.1 故事修订版（已全量在JSON中） |
| `v4.4_simulation_log.txt` | 旧版模拟日志 |
| `v4.5_final_validation.txt` | 旧版验证日志 |
| `simulation_report_v4.16.2.json` | 同内容保留 validate 报告即可 |

---

## 📊 统计

| 分类 | 数量 | 估算体积 |
|------|------|----------|
| 历史剧本备份 | 27 | ~9 MB |
| 旧版网页 | 7 | ~2.3 MB |
| 升级脚本 | 9 | ~200 KB |
| Bug修复脚本 | 12 | ~80 KB |
| 验证脚本+报告 | 19 | ~120 KB |
| 验证/模拟/测试脚本 | 9 | ~60 KB |
| 构建/生成脚本 | 5 | ~120 KB |
| 增强脚本 | 7 | ~100 KB |
| 诊断调试 | 2 | ~10 KB |
| 模板/临时文件 | 5 | ~90 KB |
| 旧引擎 | 1 | ~19 KB |
| 旧文档/日志 | 7 | ~350 KB |
| **合计** | **~110** | **~12.5 MB** |

---

## ⚠️ 注意事项

1. 所有历史版本可通过 `git log` 恢复，无需保留物理备份
2. `beautify_ui.js` 如后续需要部署UI美化，建议移至 `tools/` 子目录保留
3. 删除前建议 `git add -A && git commit -m "backup before cleanup"` 创建恢复点
4. `.claude/` 目录不在清理范围内（Claude Code配置目录）
