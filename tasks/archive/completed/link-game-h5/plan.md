# H5 连连看

## Requirement

交付一个可在现代桌面和移动浏览器直接运行的 H5 连连看游戏，使用原生 JavaScript 实现配对与至多两次转弯的连线路径。

## Approach

在 `link-game/` 中保留无依赖的静态页面；将连线判定和棋盘操作集中在可测试的 `game-core.js`，页面层负责计时、提示、洗牌、难度选择和状态展示。主要风险是路径算法边界处理与小屏棋盘可用性，分别以单元测试和浏览器双视口验证覆盖。

## Key Requirements

| ID | Requirement | Acceptance |
|----|-------------|------------|
| R1 | 可选择难度并开始、重开一局 | 三个棋盘尺寸均可生成配对棋盘 |
| R2 | 仅允许相同图案且不超过两次转弯的连线消除 | 核心算法测试覆盖直连、绕边、阻塞和洗牌 |
| R3 | 游戏流程完整 | 计时、得分、提示、洗牌、胜利和失败状态可用 |
| R4 | 页面适配桌面与手机 | 真实浏览器在桌面与 390px 视口内无溢出或遮挡 |

## Plan

### Phase 1 核心逻辑与兼容性

- [x] W01 完成核心算法的兼容性修正，并运行 Node 逻辑测试。

### Phase 2 界面与游戏流程

- [x] W02 检查棋盘渲染、提示、洗牌、计时和结束状态，修复发现的问题。

### Phase 3 浏览器验证

- [x] W03 在桌面与移动视口进行交互和截图验证，记录实际结果与剩余风险。

### Phase 4 死局恢复

- [x] W04 保证新棋盘与洗牌后的棋盘至少存在一对可消除图案，并验证死局恢复。

## Quality Gates

| Gate | Result | Notes |
|------|--------|-------|
| Automated verification | `execute` | 运行 `node link-game/test-game-core.js` 与 JavaScript 语法检查 |
| Browser verification | `execute` | 本地静态服务器，检查 1280px 和 390px 视口 |
| Explicit implementation review | `skip` | 独立静态游戏，核心逻辑已有聚焦测试与浏览器行为验证 |

## Verification

- `node link-game/test-game-core.js`：7 项核心算法断言通过，包含死局恢复。
- Node 语法检查：`game-core.js`、`app.js`、两个测试文件通过。
- 浏览器冒烟测试：在 `1280x900` 与 `390x844` 中均完成启动、配对消除、提示与洗牌；棋子由 36 变为 34，剩余配对由 18 变为 17。
- 未覆盖项：没有对完整通关或倒计时结束进行端到端自动化演练；它们由独立的 `finishGame` 分支处理，仍建议人工试玩时覆盖。

## Closeout

- 文档：未发现需要推广到 `docs/` 的稳定架构、规则或技能候选。
- 待办：完整可通关棋盘生成已按用户决定暂缓，当前所有权在 `backlog/modules/link-game.md`。
- 剩余风险：当前实现保证死局恢复时至少有一对可消除图案，但不保证整局无需提示或洗牌即可完成。
- 文档质量门：`markdownlint-cli2` 与 `lychee` 在当前环境中未安装；未执行 Markdown 格式与链接校验。
- 仓库结构门：`./scripts/verify-kit-structure.sh` 需要 `scripts/requirements-verification.txt` 中的 Python 依赖；当前未安装，未执行完整结构校验。
