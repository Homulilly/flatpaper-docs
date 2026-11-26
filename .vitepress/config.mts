import { defineConfig } from 'vitepress'

const footer = {
  message: 'Sponsor: <a href="https://folio.nep.me/" target="_blank">Folio 看图</a> | <a href="https://endfield.zip/" target="_blank">基质工具箱</a> ',
  copyright: 'Copyright © 2026-present Homulilly'
}

const zhThemeConfig = {
  nav: [
    { text: '首页', link: '/' },
    { text: '安装', link: '/zh/installation' },
    { text: '配置', link: '/zh/config' },
    { text: '更新日志', link: '/zh/changelog' },
    { text: '演示站点', link: 'https://flatpaper.nep.me/' },
    { text: '主题工具', link: 'https://hexotag.nep.me/' },
    { text: '作者博客', link: 'https://homulilly.com/' }
  ],
  sidebar: [
    {
      text: '开始',
      items: [
        { text: '安装教程', link: '/zh/installation' },
        { text: '配置总览', link: '/zh/config' },
        { text: '更新日志', link: '/zh/changelog' }
      ]
    },
    {
      text: '特色功能',
      items: [
        { text: '提示块', link: '/zh/features/note' },
        { text: '选项卡', link: '/zh/features/tabs' },
        { text: '留言板', link: '/zh/features/guestbook' },
        { text: '堆叠相册', link: '/zh/features/stackalbum' },
        { text: '赞赏名单', link: '/zh/features/reward-list' }
      ]
    },
    {
      text: '功能设置',
      items: [
        { text: '图标介绍', link: '/zh/features/icons' },
        {
          text: '特殊页面创建',
          items: [
            { text: '分类页面', link: '/zh/pages/categories' },
            { text: '标签页面', link: '/zh/pages/tags' },
            { text: '404 错误页', link: '/zh/pages/404' },
            { text: '友情链接 ', link: '/zh/pages/links' },
            { text: '朋友圈', link: '/zh/pages/fcircle' }
          ]
        }
      ]
    },
    {
      text: '其他',
      items: [
        { text: '封面图片生成', link: '/zh/others/cover' }
      ]
    }
  ],
  docFooter: {
    prev: '上一页',
    next: '下一页'
  },
  footer,
  outline: {
    label: '页面导航',
    level: [2, 3] as [number, number]
  },
  langMenuLabel: '切换语言'
}

const enThemeConfig = {
  nav: [
    { text: 'Home', link: '/en/' },
    { text: 'Install', link: '/en/installation' },
    { text: 'Config', link: '/en/config' },
    { text: 'Changelog', link: '/en/changelog' },
    { text: 'Demo', link: 'https://flatpaper.nep.me/' },
    { text: 'Tools', link: 'https://hexotag.nep.me/' },
    { text: 'Author', link: 'https://homulilly.com/' }
  ],
  sidebar: [
    {
      text: 'Getting Started',
      items: [
        { text: 'Installation', link: '/en/installation' },
        { text: 'Configuration', link: '/en/config' },
        { text: 'Changelog', link: '/en/changelog' }
      ]
    },
    {
      text: 'Features',
      items: [
        { text: 'Note Block', link: '/en/features/note' },
        { text: 'Tabs', link: '/en/features/tabs' },
        { text: 'Guestbook', link: '/en/features/guestbook' },
        { text: 'Stack Album', link: '/en/features/stackalbum' },
        { text: 'Reward List', link: '/en/features/reward-list' }
      ]
    },
    {
      text: 'Setup',
      items: [
        { text: 'Icons', link: '/en/features/icons' },
        {
          text: 'Special Pages',
          items: [
            { text: 'Categories', link: '/en/pages/categories' },
            { text: 'Tags', link: '/en/pages/tags' },
            { text: '404 Page', link: '/en/pages/404' },
            { text: 'Friend Links', link: '/en/pages/links' },
            { text: 'Friends Circle', link: '/en/pages/fcircle' }
          ]
        }
      ]
    },
    {
      text: 'Others',
      items: [
        { text: 'Cover Images', link: '/en/others/cover' }
      ]
    }
  ],
  docFooter: {
    prev: 'Previous',
    next: 'Next'
  },
  footer,
  outline: {
    label: 'On this page',
    level: [2, 3] as [number, number]
  },
  logoLink: '/en/'
}

export default defineConfig({
  title: "FlatPaper",
  description: "A beautiful Hexo theme",
  lang: 'zh-CN',
  head: [
    ['link', { rel: 'icon', href: '/icon-64.png' }]
  ],

  // There is deliberately no `root` locale. The language switcher hides every
  // locale whose label matches the current one, so a root locale labelled
  // 简体中文 would show up twice on /en/ pages, with the root copy pointing at
  // paths like /config that do not exist. `/` (index.md) and the 404 page fall
  // back to the top-level config below instead; since the switcher does not
  // render there, `/` gets an English entry in its nav.
  locales: {
    zh: {
      label: '简体中文',
      lang: 'zh-CN',
      link: '/zh/',
      themeConfig: zhThemeConfig
    },
    en: {
      label: 'English',
      lang: 'en-US',
      link: '/en/',
      description: 'A paper-inspired Hexo theme',
      themeConfig: enThemeConfig
    }
  },

  themeConfig: {
    ...zhThemeConfig,
    nav: [...zhThemeConfig.nav, { text: 'English', link: '/en/' }],
    logo: '/icon-64.png',
    logoLink: '/',
    socialLinks: [
      { icon: 'github', link: 'https://github.com/Homulilly/hexo-theme-flatpaper' }
    ]
  }
})
