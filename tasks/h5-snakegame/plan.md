# H5 Snake Game Plan

## Requirement

在仓库当前目录的 `project-snakegame/` 下创建一个使用 HTML5、CSS 和原生 JavaScript 实现的本地贪吃蛇小游戏。项目需具备完整、清晰的静态项目结构，并在现代桌面浏览器中提供可直接游玩的核心功能。

## Approach

使用 HTML5 Canvas 渲染固定网格棋盘，以单一 JavaScript 游戏循环维护蛇、食物、分数和游戏状态。实现范围限定为本地静态页面，不引入第三方框架、构建工具、后端、数据持久化、音效或联网功能。

预期文件：

- `project-snakegame/index.html`
- `project-snakegame/css/style.css`
- `project-snakegame/js/game.js`
- `project-snakegame/README.md`

主要风险是连续按键导致蛇立即反向、食物生成在蛇身上，以及游戏结束后计时循环未正确停止或重置；实现和验证需覆盖这些状态边界。

## Key Requirements

| ID | Requirement | Acceptance |
|----|-------------|------------|
| R1 | 提供完整的本地静态项目结构 | 直接打开 `index.html` 或通过本地静态服务器访问时，页面和资源均可正常加载 |
| R2 | 实现蛇的基础移动和方向控制 | 玩家可使用方向键或 WASD 控制蛇移动，且不能直接反向进入自身 |
| R3 | 实现食物、增长和计分 | 食物不会生成在蛇身上；吃到食物后蛇身增长且分数增加 |
| R4 | 实现失败判定 | 蛇撞到边界或自身时停止游戏并显示明确的结束状态 |
| R5 | 实现开始或重新开始流程 | 初次进入和游戏结束后均可通过清晰操作开始新游戏，状态与分数会正确重置 |
| R6 | 提供基本可用界面 | 页面包含游戏区域、当前分数和开始/重开控件，常见桌面视口下无重叠或溢出 |
| R7 | 提供本地运行说明 | `README.md` 说明项目结构、控制方式和启动方法 |

## Plan

### Phase 1 Core Game Implementation

- [x] W01 创建 `project-snakegame` 静态项目结构、页面骨架、Canvas 棋盘和基础界面样式。
- [x] W02 实现游戏状态、移动循环、方向控制、食物生成、增长、计分、碰撞检测和重开流程。

### Phase 2 Focused Verification And Delivery

- [ ] W03 执行 JavaScript 语法或静态检查，并在浏览器中验证 R1-R6 的核心交互和状态边界。
- [ ] W04 完成 README，复核变更范围、残余风险以及文档、技能和 backlog 是否需要处理，然后准备 closeout。

## Quality Gates

| Gate | Result | Notes |
|------|--------|-------|
| Requirement or design review | `skip` | 需求边界清晰、本地且可逆，不需要独立设计评审 |
| Solution evaluation | `skip` | 原生 Canvas 单循环方案足以覆盖核心功能，无需外部方案调研 |
| Explicit implementation review | `skip` | 行为局部且可直接检查；模型自审和聚焦验证足够 |
| Automated verification | `execute` | 对 `game.js` 执行可用的语法或静态检查，并验证静态资源路径 |
| Manual browser verification | `execute` | 验证移动、禁止反向、进食增长、计分、两类碰撞和重新开始 |
| Remote verification | `skip` | 纯本地静态项目无需远程环境 |
