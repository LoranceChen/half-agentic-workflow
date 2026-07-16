# 02 Common Commands

本文列常用操作和命令。不同 Agent 工具的界面不同，但底层常见动作类似：读上下文、查文件、看 diff、修改、测试、review。

## 常用 Agent 指令

### 上下文生命周期

不同工具的命令名会变化，但底层动作通常是这几类：

| 动作 | 作用 | 什么时候用 | 注意 |
|------|------|------------|------|
| `compact` | 把长对话压缩成摘要，释放上下文空间 | 长任务推进多轮后，仍想保留关键上下文继续做 | 摘要可能丢细节；重要事实要写进 `plan.md`、docs 或代码 owner |
| `clear` / `new` | 重开对话上下文，清掉噪声或错误方向 | 当前线程跑偏、上下文污染、任务已经结束 | 重开前先确认 `git diff` 和任务计划状态 |
| `resume` | 恢复旧线程或会话 | 继续同一上下文的未完成工作 | 恢复后仍应先读当前 `tasks/<task-id>/plan.md` 第一未完成项 |
| `status` / `context` | 查看会话、上下文容量、配置或环境状态 | 判断是否接近上下文瓶颈，或权限 / 模型 / 工作目录是否符合预期 | 命令名因工具而异，重点是先确认运行状态 |
| `plan` | 先让 Agent 调研、提问、形成计划 | 复杂、模糊或高风险任务 | plan 会随新事实调整，不是一次性冻结 |

核心原则：聊天线程是工作过程，`plan.md` 和稳定文档才是可恢复 source of truth。

### 理解代码，不修改

```text
请只读分析，不修改文件。
先读 AGENTS.md 和相关文档，然后说明这个功能的入口、调用链、关键文件、风险点和未确认问题。
```

用途：让 Agent 帮你理解系统，不产生 diff。

### 需求转计划

```text
请先不要写代码。
把下面需求整理成目标、范围、非目标、验收标准、风险和实施计划。
如果信息不足，列出 P0/P1/P2 待确认问题。
```

用途：适合策划、产品、TL 或开发开工前收敛边界。

### 执行修复

```text
按当前计划做最小修复。
先运行或说明复现方式，再修改代码，最后运行最小相关验证。
报告改了哪些文件、验证命令、结果和剩余风险。
```

用途：适合 bugfix 或小范围实现。

### 做 review

```text
请只读当前 diff，不修改文件。
按严重程度输出 Findings / Open Questions / Verification Gaps。
每个 finding 必须包含文件路径、行为风险、证据和建议。
```

用途：实现后复核风险。

### 长任务恢复

```text
请从 tasks/<task-id>/plan.md 恢复。
读取第一未完成 checklist；如果该项有 Latest handoff，先读取 handoff record；再读取链接的 phase 作为上下文，然后继续该项。
```

用途：跨会话、跨天、换人继续任务。

### 显式交接

```text
workflow handoff tasks/<task-id> [原因]
workflow handoff tasks/<task-id> --controlled [原因]
workflow handoff tasks/<task-id> --emergency [原因]
```

用途：换会话、换 Agent 或上下文已接近边界时，保留可验证的 transition context。省略 mode 时由 Agent 根据意图和可观察风险选择；计划交接通常是 controlled，立即止损、在途或外部状态不明时是 emergency。成功持久化后必须停止原任务，恢复时先校验 record；emergency 先做 `stabilize-first`。

## 常用终端命令

### 看工作区

```bash
git status --short
git diff --stat
git diff
git diff --name-only
```

用途：

- 确认改了哪些文件。
- 区分本轮改动和已有脏改动。
- review 前先看范围。

### 找文件和文本

```bash
rg --files
rg -n "keyword" path
rg -l "keyword" path
```

用途：

- 快速定位入口。
- 找配置、接口、日志关键词。
- 先定位，再读局部文件。

### 读取局部文件

```bash
sed -n '1,160p' path/to/file.md
sed -n '120,220p' path/to/source-file
```

用途：

- 避免一次输出过多内容。
- 让 Agent 只看需要的上下文。

### 运行测试

按项目技术栈选择：

```bash
npm test
npm run test -- --runInBand
pytest path/to/test_file.py
./gradlew test
./gradlew :module:test --tests SomeTest
mvn test
go test ./...
cargo test
```

用途：

- bugfix 先 red，再 green。
- 复杂改动至少跑最小相关测试。

### 检查文档空白

```bash
rg -n "[[:blank:]]$" docs tasks .agents
```

用途：

- 快速发现尾随空白。
- 适合文档型任务的轻量检查。

## 常见输出要求

### 让 Agent 区分证据等级

```text
输出时请区分：
- 已由命令或文件确认的事实。
- 只读代码后的静态推断。
- 需要 owner 确认的问题。
- 未验证风险。
```

### 控制日志输出

```text
日志只摘关键 20 行以内。
不要粘贴完整大日志；如果需要扩大范围，先说明要验证的假设。
```

### 控制修改范围

```text
只允许修改以下文件：
- `<path/to/allowed-file>`

禁止修改：
- `<path/to/forbidden-file-or-directory>`

如果必须越界，先停止并说明原因。
```

## 低风险起步练习

适合第一次使用 Agent 的任务：

1. 让 Agent 只读解释一个模块。
2. 让 Agent 把模糊需求整理成计划。
3. 让 Agent 为一个小函数补测试。
4. 让 Agent review 一个很小的 diff。
5. 让 Agent 把一次问题复盘整理成 bugfix note。
