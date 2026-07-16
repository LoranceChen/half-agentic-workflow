# Service Module Verification Template

## Test Layers

| Layer | Command Template | Covers | When Required |
|-------|------------------|--------|---------------|
| Unit | `<test-command --unit>` | domain rule, mapper, validator | 小范围规则变化 |
| Integration | `<test-command --integration>` | repository, config, service wiring | 存储、配置、跨模块调用 |
| E2E / Blackbox | `<test-command --e2e>` | full request path | 协议、部署、真实依赖风险 |
| Manual | `<manual checklist>` | UI / ops / external dependency | 自动化不可覆盖时 |

## Minimal Verification Matrix

| Change Type | Minimum Verification | Residual Risk Note |
|-------------|----------------------|--------------------|
| domain rule only | unit test | 说明未覆盖的外部依赖 |
| config mapping | config load test or startup check | 说明环境差异 |
| storage schema / key | integration test or migration dry-run | 说明回滚策略 |
| async lifecycle | integration or controlled blackbox test | 说明重试、幂等和清理风险 |

## Reporting Format

```text
Verification:
- Command:
- Result:
- Evidence:
- Not verified:
- Residual risk:
```
