# pb-wealth-web

面向香港私人银行及财富管理客群的前端 Monorepo（微信小程序 + 内容管理后台）。

## 技术栈

| 工程 | 路径 | 核心技术栈 | 说明 |
| :--- | :--- | :--- | :--- |
| 共享业务底座 | `packages/shared` | TypeScript 5 + Vitest | 公共类型、三语常量与回退工具、`UTC+8` 时间/归组、私行设计 Token |
| 微信小程序 | `apps/miniapp` | Taro 4 + React 18 + TypeScript | 繁（默认）/ 简 / 英三语展示、不登录一键订阅、We 分析 15 项埋点 |
| 内容管理后台 | `apps/admin` | Vite + React 18 + Ant Design 5 + TypeScript | 单语言界面、一文三语 Tab 表单、COS 上传、三语 PC 手机框预览 |

## 仓库结构

```text
pb-wealth-web/
├── AGENTS.md                       # AI 与团队协作唯一规则源
├── CLAUDE.md                       # @AGENTS.md 桥接入口
├── README.md                       # 项目说明与快速开始
├── package.json                    # 根工作区脚本
├── pnpm-workspace.yaml             # pnpm Monorepo 工作区定义
├── tsconfig.base.json              # strict: true 统一 TS 基准
├── eslint.config.mjs               # 统一 ESLint 规范（禁 any）
├── .prettierrc.json                # 统一 Prettier 格式
├── docs/                           # 开发规范与前端架构文档
├── packages/
│   └── shared/                     # 零平台耦合的共享业务框架
└── apps/
    ├── miniapp/                    # Taro + React 微信小程序
    └── admin/                      # React + Ant Design 管理后台
```

## 快速开始

### 环境要求

- Node.js 20 LTS+
- pnpm 9+
- 微信开发者工具（用于 `apps/miniapp` 真机预览与调试）

### 常用命令

```bash
# 安装全部工作区依赖
pnpm install

# 运行共享包单元测试
pnpm test

# 全仓类型检查与代码规范检查
pnpm typecheck
pnpm lint
pnpm format:check

# 启动管理后台本地开发（默认代理 /api -> http://127.0.0.1:8080）
pnpm dev:admin

# 启动微信小程序构建监听（输出至 apps/miniapp/dist，供微信开发者工具导入）
pnpm dev:miniapp
```

## 文档导航

- [协作规则（AGENTS.md）](AGENTS.md)
- [文档索引](docs/README.md)
- [前端开发指南](docs/guide/development-guide.md)
