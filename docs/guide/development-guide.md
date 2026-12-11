# 前端开发指南（pb-wealth-web）

本指南补充 `AGENTS.md` 的落地实施约定，确保微信小程序与管理后台共享同一套业务类型、多语言规则与视觉 Token，避免重复造轮子。

## 1. Monorepo 边界与复用原则

- **`@pb-wealth/shared`**：只能包含纯 TypeScript 类型、常量、i18n 回退工具、`UTC+8` 时间工具与设计 Token，**严禁依赖** `react`、`@tarojs/taro` 或 `antd`。
- **`apps/miniapp`** 与 **`apps/admin`**：直接从 `@pb-wealth/shared` 导入共享模型与 Token；各自仅维护平台相关的请求客户端、路由和视图组件。

## 2. 集中式 API 客户端约定

- 禁止在页面组件中散落 `Taro.request`、`fetch` 或 `axios`。
- **小程序端（`/api/mp/**`）**：
  - 统一请求客户端自动挂载匿名会话 Token 与 `X-Lang` Header；
  - 遇到 `40100` 自动静默重新执行 `wx.login` 换取 Token 并重放一次原请求；
  - 订阅态变更后同步更新全局 Store，确保 4 Tab 悬浮胶囊、详情底栏与联系我们开关实时一致。
- **管理后台（`/api/admin/**`）**：
  - 统一请求客户端挂载 `Authorization: Bearer <jwt>`；
  - 遇到 `40100`（含改密/停用即时失效）清空本地状态并跳转登录页。

## 3. 多语言与英文排版规范

- 语种枚举与缺省逻辑统一复用 `@pb-wealth/shared` 的 `DEFAULT_LANG`（`zh-HK`）、`resolveI18nFallback`、`resolveI18nStrict`。
- **英文排版硬规则**：
  - 洞察页两行筛选栏必须采用**横向平滑滚动 + 右侧渐隐遮罩**，严禁英文标签折成多行挤占首屏；
  - 卡片标题与摘要设置明确的 `line-clamp`（如 2 行截断），避免长英文单词撑爆高度；
  - 管理后台「繁（必填）/ 简 / 英」三语表单复用同一 `I18nFormTabs` 公共组件，PC 端手机框预览复用 `@pb-wealth/shared` 的色板与字号 Token 并支持三语切换。

## 4. 汇丰私行交互与微信合规清单

- **首屏合规门禁**：应用启动读取本地已确认的免责声明版本号，与服务端当前版本比对；未确认或版本升级时弹出精炼版「重要声明」弹窗。
- **导航防重叠**：自定义导航栏通过 `Taro.getMenuButtonBoundingClientRect()` 动态计算高度与右侧安全边距，仅保留「悬浮订阅胶囊 + Logo」，语言切换固定在首页次级轻栏与「联系我们」页顶部。
- **富文本与媒体**：
  - 正文富文本支持 `<Video>` 混排，正文图片统一接入 `Taro.previewImage` 实现全屏高清缩放；
  - 品牌宣传视频禁止自动有声播放，`useDidHide` / `onHide` 时自动调用视频上下文暂停；
  - 分享卡片封面默认遵循 **5:4 安全比例**（后台上传组件标注提示），转发路径统一附带 `lang` 参数。
- **We 分析埋点**：所有 15 项自定义事件统一调用 `apps/miniapp/src/services/analytics.ts`，禁止散落裸 `wx.reportEvent`。
