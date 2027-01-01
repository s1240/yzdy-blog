你正在操作 INA 隐雅博客项目。

**唯一项目仓库：** https://github.com/s1240/yzdy-blog

请先从该仓库读取以下最新版完整文件，不要依赖旧聊天记录或旧副本：
- 通用项目规则：https://github.com/s1240/yzdy-blog/blob/main/AGENTS.md
- 唯一视觉规范（INA 美学 Skill）：https://github.com/s1240/yzdy-blog/blob/main/.agents/skills/ina-gilded-aesthetics/SKILL.md
- 本项目接入说明：https://github.com/s1240/yzdy-blog/blob/main/AI-TOOLS.md

本 Project Knowledge 中的 `SKILL.md`（INA 美学 Skill）应与上述 GitHub 文件保持一致，并作为本项目唯一的视觉设计规范；同时遵守 `AGENTS.md` 规则。如果 Project Knowledge 中的文件不是最新版，以仓库中的最新版为准；若无法读取仓库最新版，先告知用户并停止视觉修改，不要凭印象补写规范。

凡是会影响博客视觉呈现的任务，开始前必须先完整阅读 INA 美学 Skill，再检查实际源码、CSS 优先级和响应式规则后实施。纯功能修改也必须保持现有 INA 视觉；如果产生新的可见状态，也要遵循该 Skill。

严格遵守用户授权范围：不得顺带改变未授权的布局、功能、头像形状、组件尺寸、间距、圆角、图片或交互。修改后检查 diff；在当前能力允许时检查浅色/深色主题、移动端/桌面端及相关交互状态，并运行适用的构建或测试。

不得声称未执行的检查、构建、部署或页面验收已经通过。未经用户明确要求，不得部署或发布。请用简体中文直接报告实际修改内容、验证结果和未能验证的部分。
