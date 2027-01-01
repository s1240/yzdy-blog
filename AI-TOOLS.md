# INA 隐雅博客 — AI 工具统一接入指南

本指南说明不同 AI 工具如何使用同一份 **INA 美学 Skill**。视觉规范只维护在 `.agents/skills/ina-gilded-aesthetics/SKILL.md`，不要为不同工具复制出多套互相独立的设计标准。

## 官方仓库与权威文件（必须先识别）

- **唯一项目仓库：** https://github.com/s1240/yzdy-blog
- **通用 AI 项目规则：** https://github.com/s1240/yzdy-blog/blob/main/AGENTS.md
- **唯一视觉规范 INA 美学 Skill：** https://github.com/s1240/yzdy-blog/blob/main/.agents/skills/ina-gilded-aesthetics/SKILL.md
- **Claude 手机 App 项目指令：** https://github.com/s1240/yzdy-blog/blob/main/CLAUDE-PROJECT-INSTRUCTIONS.md

以上链接均指向本仓库 `main` 分支。凡是工具能够访问 GitHub 或读取仓库的，应优先从上述链接读取最新版完整文件，不要依赖旧聊天记录、旧副本或自行重建规则。若无法访问链接，必须明确告知用户，不得假称已读取最新版。

## 统一原则

1. 以仓库根目录的 `AGENTS.md` 作为通用项目入口。
2. 以 `.agents/skills/ina-gilded-aesthetics/SKILL.md` 作为唯一视觉规范来源。
3. 工具开始任何视觉相关任务前，必须读取完整 Skill；完成后按 Skill 的流程检查并如实报告。
4. 工具未能自动读取项目规则时，必须通过该工具的项目指令/知识库手动接入，不能假定 GitHub 文件会自动进入对话上下文。
5. 更新 Skill 后，自动读取仓库文件的工具在新会话中重新加载；手动上传文件的工具需要重新上传最新版。

## 各工具接入方式

### Codex

- 将本仓库（https://github.com/s1240/yzdy-blog）作为工作目录打开，工作目录应位于仓库根目录。
- Codex 从仓库根目录读取 `AGENTS.md`；项目 Skill 位于标准的 `.agents/skills/` 路径。
- 开始新会话后，要求它说明已读取 `AGENTS.md` 和 INA 美学 Skill，再执行视觉任务。

### Google Antigravity

- 将本仓库（https://github.com/s1240/yzdy-blog）根目录作为 Workspace 打开。
- Antigravity 原生读取 Workspace 中的 `AGENTS.md`，并支持项目级 `.agents/skills/`。
- 开始新任务时，要求它确认已读取项目规则和 INA 美学 Skill。

### Claude Code

- 在本仓库（https://github.com/s1240/yzdy-blog）根目录启动 Claude Code。
- 根目录 `CLAUDE.md` 会指向 INA 美学 Skill，并要求同时遵守 `AGENTS.md`。
- 开始新会话后，要求它确认已加载这两份规则。

### Claude 手机 App（Projects）

Claude 手机 App 的 Project Knowledge / Project Instructions 与 Claude Code 的本地文件自动发现机制不同。仅把文件提交到 GitHub，不代表 Claude Project 已经读取它们。

1. 在对应 Project 的 Knowledge 中上传从以下仓库路径取得的最新版完整文件：
   - `.agents/skills/ina-gilded-aesthetics/SKILL.md`（https://github.com/s1240/yzdy-blog/blob/main/.agents/skills/ina-gilded-aesthetics/SKILL.md）
   - `AGENTS.md`（https://github.com/s1240/yzdy-blog/blob/main/AGENTS.md）
2. 打开该 Project 的 Instructions，将本仓库的 `CLAUDE-PROJECT-INSTRUCTIONS.md` 全文复制进去（https://github.com/s1240/yzdy-blog/blob/main/CLAUDE-PROJECT-INSTRUCTIONS.md）。
3. Skill 更新后，重新上传最新版 `SKILL.md`，避免项目知识库继续使用旧版本。
4. 每次开始博客视觉任务时，先让 Claude 明确确认已读取项目规则和 Skill。

### 其他 AI 工具

优先确认工具是否支持仓库级 `AGENTS.md` 和 `.agents/skills/`。若支持，将 https://github.com/s1240/yzdy-blog 作为项目工作区打开；若不支持，则把上述链接中的最新版 Skill 加入该工具的项目知识库，并把 `AGENTS.md` 的项目约束加入项目指令。不要只在单次聊天中口头提及“遵循 INA 风格”就认为接入完成。

## 接入验收

每个工具至少进行一次实际读取测试和一次受控视觉任务测试：

- 读取测试：准确指出 INA 美学 Skill 的路径、正式名称和主要适用边界，并能指出其来源仓库为 https://github.com/s1240/yzdy-blog。
- 执行测试：在明确授权的测试范围内修改一个颜色 token，检查它是否保持布局、组件几何属性和功能不变，并考虑浅色/深色主题。
- 验证测试：检查 diff、可用的构建/测试结果，以及实际渲染；不能把未执行的检查报告为通过。

只有完成上述测试，才能标记该工具“已验证遵循”。文件存在或规则已上传，只能标记为“已接入”，不能标记为“已验收”。
