export default defineAppConfig({
  pages: [
    'pages/home/index',
    'pages/brand/index',
    'pages/insights/index',
    'pages/contact/index',
    'pages/article-detail/index',
    'pages/mp-webview/index',
    'pages/activity-detail/index',
    'pages/faq/index',
    'pages/legal/index',
  ],
  window: {
    navigationBarBackgroundColor: '#FFFFFF',
    navigationBarTextStyle: 'black',
    backgroundTextStyle: 'dark',
  },
  tabBar: {
    color: '#8C939D',
    selectedColor: '#8C1D24',
    backgroundColor: '#FFFFFF',
    borderStyle: 'black',
    list: [
      { pagePath: 'pages/home/index', text: '首頁' },
      { pagePath: 'pages/brand/index', text: '品牌介紹' },
      { pagePath: 'pages/insights/index', text: '洞察' },
      { pagePath: 'pages/contact/index', text: '聯繫我們' },
    ],
  },
});
