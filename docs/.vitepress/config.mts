import { defineConfig } from 'vitepress'

const GITHUB_URL = 'https://github.com/gpnulab'

export default defineConfig({
  lang: 'zh-CN',
  // Local maintenance notes are not public research outputs.
  srcExclude: ['2026-12-05-站点文档与程序结构分析.md'],
  title: 'GPNULab（广师大科研工具箱）',
  description:
    '围绕职业教育与中小学科技教育，介绍 GPNULab 的开放研究计划、六类开放科研工具、课程案例与合作方向。',
  appearance: 'dark',
  lastUpdated: true,
  head: [['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }]],
  themeConfig: {
    logo: '/logo.svg',
    siteTitle: 'GPNULab',
    nav: [
      { text: '首页', link: '/' },
      { text: '开放研究计划', link: '/research.html' },
      {
        text: '开放科研工具', activeMatch: '^/(projects|tools/)',
        items: [
          { text: '开放科研工具总览', link: '/projects.html' },
          { text: 'AI科研工具箱', link: '/tools/ai-research.html' },
          { text: '科创教学工具箱', link: '/tools/maker-classroom.html' },
          { text: '互动式3D电子教材', link: '/tools/interactive-3d-textbook.html' },
          { text: '3D教学实验工具', link: '/tools/3d-lab.html' },
          { text: '虚拟电路实验工具', link: '/tools/virtual-lab.html' },
          { text: '虚拟机器人实验工具', link: '/tools/robot-lab.html' },
        ],
      },
      { text: '成果与资源', link: '/resources.html', activeMatch: '^/(resources|cases/)' },
      { text: '专业服务', link: '/services.html' },
      { text: '参与共创', link: '/contribute.html' },
      { text: '关于我们', link: '/about.html', activeMatch: '^/about' },
    ],
    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: '搜索', buttonAriaLabel: '搜索本站' },
          modal: {
            noResultsText: '没有找到相关内容',
            resetButtonTitle: '清除查询条件',
            footer: {
              selectText: '选择',
              navigateText: '切换',
              closeText: '关闭',
            },
          },
        },
      },
    },
    outline: { level: [2, 3], label: '本页目录' },
    docFooter: { prev: '上一篇', next: '下一篇' },
    lastUpdated: {
      text: '最后更新于',
      formatOptions: { dateStyle: 'short', timeStyle: 'short' },
    },
    notFound: {
      title: '未找到页面',
      quote: '请检查网址，或返回首页查找工具和项目。',
      linkText: '返回首页',
      linkLabel: '返回首页',
    },
    skipToContentLabel: '跳至正文',
    darkModeSwitchLabel: '外观',
    darkModeSwitchTitle: '切换至深色模式',
    lightModeSwitchTitle: '切换至浅色模式',
    returnToTopLabel: '回到顶部',
    sidebarMenuLabel: '目录',
    externalLinkIcon: true,
    footer: {
      message: `开源共享 · 智创未来 · <a href="/projects.html">开放科研工具</a> · <a href="/about.html">关于我们</a>`,
      copyright:
        '© 2026 GPNULab（广师大科研工具箱）<br>各项目的使用与转载条件以其许可说明为准。',
    },
    socialLinks: [{ icon: 'github', link: GITHUB_URL }],
  },
})
