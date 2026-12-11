import type { PropsWithChildren } from 'react';

/**
 * 小程序根入口骨架（后续接入静默匿名会话、全局订阅/语言/字号状态与首屏合规声明门禁）。
 */
export default function App({ children }: PropsWithChildren) {
  return children;
}
