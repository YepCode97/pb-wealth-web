import { ConfigProvider, Typography } from 'antd';
import zhCN from 'antd/locale/zh_CN';
import { PB_THEME_TOKENS } from '@pb-wealth/shared';

/**
 * 内容管理后台根入口骨架（单语言操作界面，表单支持繁/简/英三语内容维护与三语手机框预览）。
 */
export function App() {
  return (
    <ConfigProvider
      locale={zhCN}
      theme={{
        token: {
          colorPrimary: PB_THEME_TOKENS.colors.brandPrimary,
        },
      }}
    >
      <main style={{ padding: 32 }}>
        <Typography.Title level={3}>PB Wealth 内容管理后台</Typography.Title>
        <Typography.Paragraph type="secondary">
          项目骨架已初始化完成，后续按业务模块接入鉴权、三语内容管理、PC 手机框预览与推送操作台。
        </Typography.Paragraph>
      </main>
    </ConfigProvider>
  );
}
