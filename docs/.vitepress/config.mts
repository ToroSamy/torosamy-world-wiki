import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "BitLie Wiki",
  srcDir: './src',
  cleanUrls: false,
  appearance: 'dark',
  lastUpdated: true,
  description: "Minecraft BitLie Server Wiki",
  themeConfig: {
    search: {
      provider: 'local'
    },
    outlineTitle: '章节目录',
    outline: 'deep',
    siteTitle: "Welcome to BitLie Wiki",
    // nav: [
    //   { text: 'Home', link: '/' }
    // ],
    // socialLinks: [
    //   { icon: 'github', link: 'https://github.com/ToroSamy' },
    //   { icon: 'bilibili', link: 'https://live.bilibili.com/13130873' },
    //   { icon: 'qq', link: 'https://qm.qq.com/q/jn3iX2qppu', },
    // ],
    lastUpdated: {
      text: '最后更新于',
      formatOptions: {
        dateStyle: 'medium',
        timeStyle: 'medium'
      }
    },
    docFooter: {
      prev: '上一篇',
      next: '下一篇'
    },
    darkModeSwitchTitle: "dark",
    lightModeSwitchTitle: "dark",
    sidebar: {},
    // sidebar: [
    //   {
    //     text: 'Examples',
    //     items: [
    //       { text: 'Markdown Examples', link: '/markdown-examples' },
    //       { text: 'Runtime API Examples', link: '/api-examples' }
    //     ]
    //   }
    // ],

  }
})
