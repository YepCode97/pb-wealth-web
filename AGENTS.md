# 项目协作规则（pb-wealth-web）

本文件是所有编码代理（Codex / Claude / Antigravity 等）共用的项目级规则唯一事实源；`CLAUDE.md` 仅做 `@AGENTS.md` 桥接。用户当前指令优先；子包规则不得放宽以下硬约束。

## 一、项目定位与技术基线

`pb-wealth-web` 是面向香港私人银行及财富管理客群的前端 pnpm Monorepo，包含微信小程序与内容管理后台两端：

- **`packages/shared`**：零平台耦合的共享业务框架（通用类型、三语 `LangCode` 与回退工具、`UTC+8` 时间/活动归组工具、私行克制视觉与两档字号 Token）。
- **`apps/miniapp`**：微信小程序端，**Taro 4 + React 18 + TypeScript**（繁[默认]/简/英三语切换）。
- **`apps/admin`**：内容管理后台，**Vite + React 18 + Ant Design 5 + TypeScript**（操作界面单语言，表单支持三语内容维护与三语 PC 手机框预览）。
- **读取顺序**：先读本文件与根目录 `README.md`，编码前读取 [前端开发指南](docs/guide/development-guide.md)。

## 二、不可放宽的前端架构与体验约束

### 1. 类型、契约与请求层
- **TypeScript 严格模式**：所有包继承 `tsconfig.base.json`（`strict: true`），**禁止使用 `any`** 与无说明类型断言；组件 Props/Callbacks 须显式声明类型。
- **集中式 API 客户端**：禁止在页面或组件中直接散落 `Taro.request` / `fetch` / `axios` 裸调用。
  - `apps/miniapp`：统一请求封装自动注入服务端签发的匿名会话 Token 与 `X-Lang` 请求头，支持 401 静默续期，**绝不信任前端直接伪造 `openId`/`unionId`**。
  - `apps/admin`：统一请求封装自动注入管理员 JWT，401/Token 失效时强制清理态并回跳登录页。
- **共享优先**：公共枚举、DTO 类型、语种定义、时间格式化与色板/字号 Token 一律收敛到 `packages/shared`，禁止在 `miniapp` 与 `admin` 两边复制维护。

### 2. 多语言与预埋扩展开关（一期默认简体、不暴露切换入口）
- **底层预埋、一期单语**：底层类型、词条 Key 与接口保留 `zh-CN` / `zh-HK` / `en` 三语能力，**一期默认固定为 `zh-CN`（简体中文）且不暴露语言切换入口与后台三语 Tab**（管理后台表单只录入简体中文，由 API 适配层自动封装为 `zh-CN` 结构），未来二期仅需补词条并打开 `featureFlags.i18nSwitcherEnabled`。
- **其余预埋开关**：首屏重要免责声明弹窗（`noticeGateEnabled`）、文章底部延伸阅读（`articleRelatedEnabled`）、两档字号切换一期默认关闭不暴露，保留底层结构以便二期按需开启。
- **活动预览**：管理后台文章与活动均支持 PC 端手机框模拟预览。

### 3. 分享海报、私行体验与微信合规硬约束
- **文章/活动分享海报（v4 B7）**：详情页底部分享面板提供「转发微信好友」与「生成分享海报」；通过通用 **Canvas 2D 海报组件**合成私行海报并保存相册（需 `writePhotosAlbum` 授权容错与 COS `downloadFile` 合法域名）；`onLoad` 解析 `a_<id>_p` / `e_<id>_p` 扫码直达详情页并上报 `poster_scan_enter`。
- **零营销打扰**：坚持大面积留白、低饱和度品牌主色与深灰/纯白层级；**严禁营销弹窗、红点角标与浮夸动效**；正文图表支持 `wx.previewImage` 全屏缩放；品牌宣传视频**严禁自动有声播放**且 `onHide` 自动暂停；FAQ 手风琴展开；活动详情支持一键复制地点；转发封面按 **5:4** 安全比例适配。
- **微信隐私与埋点**：复制邮箱/地点与保存二维码/海报必须适配微信《用户隐私保护指引》原生授权弹窗；We 分析 **17 项事件**全部走 `services/analytics.ts` 统一封装并自动注入 `lang` 维度。

## 三、验证与 Git 规范

- 修改代码后至少执行对应包的 `typecheck`、`lint` 与 `test`；改动 `packages/shared` 须执行 `pnpm --filter @pb-wealth/shared test`。
- 实证原则：只汇报真实运行通过的命令结果；微信真机兼容、公众号回调与 We 分析验数需明确区分“本机静态/单测验证”与“真机实测”。
- 默认主分支 `main`；中文 Conventional Commits：`<type>(<scope>): <subject>`。
- 提交前检查 `git status --short` 与 `git diff --check`，显式暂存文件，**禁止 `git add .` / `git add -A`**；不提交真实 AppID/密钥或 `project.private.config.json`。
