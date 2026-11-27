import { createMarkdownRenderer, defineConfig } from "vitepress";
import { defineTeekConfig } from "vitepress-theme-teek/config";
import { createAnnouncementNavMenuItems } from "./shared/announcementNav.mjs";
import { navPopoverData } from "./shared/navPopover.mjs";
import { head } from "./config/head";
import { heroRandomImagesPlugin } from "./plugins/heroRandomImages.mjs";

const showYechengEvent = false;
const yechengEventLink = "/Activity/YechengzhizhanV3";
const announcementMarkdownRenderer = await createMarkdownRenderer(process.cwd());
const announcementNavMenuItems = createAnnouncementNavMenuItems(content =>
  announcementMarkdownRenderer.render(content)
);
const icpBeianNumber = process.env.ICP_BEIAN_NUMBER?.trim();
const publicSecurityBeianNumber = process.env.PUBLIC_SECURITY_BEIAN_NUMBER?.trim();
const publicSecurityRecordCode = publicSecurityBeianNumber?.match(/\d+/g)?.join("");
const footerMessage =
  'MaaYuan Docs 为免费开源项目，欢迎前往 <a href="https://github.com/syoius/MaaYuan-docs" target="_blank" rel="noreferrer">GitHub</a> 关注文档更新。';
const footerBeianLinks = [
  publicSecurityBeianNumber && publicSecurityRecordCode
    ? `<a class="footer-beian-link" href="https://beian.mps.gov.cn/#/query/webSearch?code=${publicSecurityRecordCode}" target="_blank" rel="noreferrer"><img class="footer-beian-icon" src="/beian-gongan.png" alt="公安备案图标" width="18" height="20">${publicSecurityBeianNumber}</a>`
    : "",
  icpBeianNumber
    ? `<a class="footer-beian-link" href="https://beian.miit.gov.cn" target="_blank" rel="noopener noreferrer">${icpBeianNumber}</a>`
    : "",
].filter(Boolean);
const footerCopyright = [
  'MaaYuan Docs · Built with VitePress',
  footerBeianLinks.length
    ? `<span class="footer-beian-links">${footerBeianLinks.join("")}</span>`
    : "",
].filter(Boolean).join("<br>");

export default defineConfig({
  extends: defineTeekConfig({
    teekHome: false,
    vpHome: true,
    // 保留手工导航和 zh/ 路由重写，不生成博客元数据或永久链接。
    vitePlugins: {
      sidebar: false,
      permalink: false,
      mdH1: false,
      docAnalysis: false,
      autoFrontmatter: false,
      fileContentLoaderIgnore: ["**"],
    },
    breadcrumb: { enabled: false },
    articleAnalyze: { showInfo: false, imageViewer: { enabled: false } },
    articleUpdate: { enabled: false },
    articleShare: { enabled: false },
    toComment: { enabled: false },
    footerInfo: { theme: { show: false }, copyright: { show: false } },
    anchorScroll: false,
    themeEnhance: {
      enabled: true,
      layoutSwitch: { defaultMode: "original" },
      themeColor: {
        defaultColorName: "vp-primary",
        defaultSpread: false,
        append: [
          {
            label: "扩展主题色板",
            tip: "MaaYuan 扩展主题色板",
            options: [
              { label: "紫色", value: "maayuan-purple", color: "#8b5cf6" },
              { label: "紫罗兰", value: "maayuan-violet", color: "#7166f0" },
              { label: "粉红", value: "maayuan-pink", color: "#f15bb5" },
              { label: "黄绿", value: "maayuan-yellow-green", color: "#8ac926" },
              { label: "薰衣草", value: "maayuan-lavender", color: "#967bb6" },
              { label: "橙红", value: "maayuan-orange-red", color: "#ff9e6b" },
              { label: "石板灰", value: "maayuan-slate-gray", color: "#708090" },
              { label: "深海蓝", value: "maayuan-ocean-blue", color: "#0077be" },
              { label: "橄榄绿", value: "maayuan-olive-green", color: "#808000" },
              { label: "琥珀色", value: "maayuan-amber", color: "#ffbf00" },
              { label: "日落橙", value: "maayuan-sunset-orange", color: "#ff7f50" },
              { label: "雾霾蓝", value: "maayuan-haze-blue", color: "#6699cc" },
              { label: "豆沙红", value: "maayuan-bean-paste-red", color: "#d27d7d" },
              { label: "玫瑰金", value: "maayuan-rose-gold", color: "#b76e79" },
            ],
          },
        ],
      },
      spotlight: { defaultValue: false, defaultStyle: "aside" },
    },
  }),
  title: "MaaYuan 文档站",
  description: "MaaYuan 是代号鸢/如鸢玩家的实用助手，日常、活动、高难关卡直接拿捏，解放双手，畅玩无忧！立即了解如何使用或参与开发 MaaYuan，并查看更多代号鸢/如鸢攻略与实用工具。",
  head,
  vite: {
    plugins: [heroRandomImagesPlugin()],
  },

  rewrites: {
    "zh/:rest*": ":rest*",
  },

  srcExclude: ["README.md", "AGENTS.md", "operations-log.md", "scripts/**", "tests/**"],

  lastUpdated: true,
  ignoreDeadLinks: true,

  transformPageData({ frontmatter }) {
    if (!showYechengEvent && frontmatter.layout === "home" && Array.isArray(frontmatter.hero?.actions)) {
      frontmatter.hero.actions = frontmatter.hero.actions.filter(action => action.link !== `.${yechengEventLink}.md`);
    }
  },

  locales: {
    root: {
      label: "简体中文",
      lang: "zh-CN",
      themeConfig: {
        nav: [
          ...(showYechengEvent ? [{ text: "邺城之战", link: yechengEventLink }] : []),
          {
            component: "NavPopoverBadge",
            props: { ...navPopoverData, link: "/Started/ConnectionAndUpdate#更新设置" },
          },
          {
            text: "📢 公告",
            items: announcementNavMenuItems,
          },
          {
            text: '📖 使用手册',
            items: [
              { text: '快速开始', link: '/Started/BeforeStart' },
              { text: '关于MaaYuan', link: '/Manual/Overview' },
              { text: '功能介绍', link: '/Features/HomeInterface' },
              { text: '任务介绍', link: '/Activity/Current' },
              { text: '常见问题', link: '/FAQ/01-general-issues' },
            ],
          },
          { 
            text: '🛠️ 开发手册', 
            items: [
              { text: "MaaYuan零基础开发指南", link: "/Developer/0.0-MaaYuan零基础开发指南" },
              { text: "开发工具介绍", link: "/Developer/0.1-开发工具介绍" },
              { text: "MaaYuan开发规范", link: "/Developer/1.0-MaaYuan开发规范" },
              { text: "节点信息输出", link: "/Developer/1.1-节点信息输出" },
              { text: "interface字段配置", link: "/Developer/1.2-interface字段配置" },
              { text: "日常行动通用模块", link: "/Developer/4.1-日常行动通用模块" },
              { text: "其它通用模块", link: "/Developer/4.3-其它通用模块" },
            ],
          },
          {
            text: '🔗 友情链接',
            items: [
              { text: 'Maa', link: 'https://maa.plus/' },
              { text: 'biubiu', link: 'https://www.biubiu001.com/?cfrom=maayuan' },
              { text: 'Mirror酱', link: 'https://mirrorchyan.com/zh/projects?rid=MaaYuan&source=navtop' },
              { text: 'MaaLYSK', link: 'https://maalysk.top/zh_cn/' },
              { text: '代号鸢BWiki', link: 'https://wiki.biligame.com/yuan/%E9%A6%96%E9%A1%B5' },
              { text: '小红书', link: 'https://www.xiaohongshu.com/user/profile/685e3301000000001b0229ed' },
              { text: 'B站', link: 'https://space.bilibili.com/3690998968355771' },
            ],
          },
        ],
        sidebar: {
          "/Developer/": [
            {
              text: "🛠️ 开发手册",
              items: [
                { text: "MaaYuan零基础开发指南", link: "/Developer/0.0-MaaYuan零基础开发指南" },
                { text: "开发工具介绍", link: "/Developer/0.1-开发工具介绍" },
                { text: "MaaYuan开发规范", link: "/Developer/1.0-MaaYuan开发规范" },
                { text: "节点信息输出", link: "/Developer/1.1-节点信息输出" },
                { text: "interface字段配置", link: "/Developer/1.2-interface字段配置" },
                { text: "日常行动通用模块", link: "/Developer/4.1-日常行动通用模块" },
                { text: "其它通用模块", link: "/Developer/4.3-其它通用模块" },
              ],
            },
          ],
          "/": [
            ...(showYechengEvent ? [{ text: "邺城之战 V3", link: yechengEventLink }] : []),
            {
              text: "快速开始",
              items: [
                { text: "写在前面", link: "/Started/BeforeStart" },
                { text: "下载与安装", link: "/Started/Install" },
                { text: "首次启动", link: "/Started/FirstLaunch" },
                { text: "连接与更新", link: "/Started/ConnectionAndUpdate" },
              ],
            },
            {
              text: "关于MaaYuan",
              items: [
                { text: "项目概览", link: "/Manual/Overview" },
                { text: "反馈方式", link: "/Manual/Feedback" },
                { text: "公告存档", link: "/Manual/AnnouncementArchive" },
                { text: "加入我们", link: "/Manual/JoinUs" },
              ],
            },
            {
              text: "功能介绍",
              items: [
                { text: "主页界面", link: "/Features/HomeInterface" },
                // { text: "日常任务说明", link: "/Features/DailyTasks" },
                // { text: "进阶功能说明", link: "/Features/AdvancedTasks" },
                { text: "自动战斗", link: "/Features/AutoBattle" },
                // { text: "录制作业", link: "/Features/RecordHomework" },
                // { text: "通知设置", link: "/Features/Notifications" },
                // { text: "作业功能", link: "/Features/HomeworkShare" },
                { text: "设置界面", link: "/Features/Settings" },
                { text: "多开操作", link: "/Features/MultiInstance" },
              ],
            },
            {
              text: "任务介绍",
              items: [
                { text: "当前活动", link: "/Activity/Current" },
                { text: "常驻任务", link: "/Activity/Permanent" },
                { text: "往期任务", link: "/Activity/EventArchive"},
              ],
            },
            {
              text: "常见问题",
              items: [
                { text: "问题排查", link: "/FAQ/01-general-issues" },
                { text: "下载安装", link: "/FAQ/02-installation-issues" },
                { text: "连接错误", link: "/FAQ/04-connection-issues" },
                { text: "任务运行", link: "/FAQ/05-runtime-issues" },
              ],
            },
          ],
        },

        outline: {
          level: [2, 3],
          label: "目录",
        },
        darkModeSwitchLabel: "切换主题",
        sidebarMenuLabel: "文档目录",
        returnToTopLabel: "返回顶部",
        docFooter: {
          prev: "上一篇",
          next: "下一篇",
        },
        editLink: {
          pattern: "https://github.com/Syoius/MaaYuan-docs/edit/main/:path",
          text: "在 GitHub 上编辑此页",
        },
        siteTitle: "MaaYuan",
        logo: "/icon.png",
        socialLinks: [{ icon: "github", link: "https://github.com/Syoius/MaaYuan-docs" }],
        footer: {
          message: footerMessage,
          copyright: footerCopyright,
        },
      },
    },
  },

  themeConfig: {
    showYechengEvent,
    search: {
      provider: "local",
      options: {
        locales: {
          root: {
            translations: {
              button: {
                buttonText: "搜索文档",
                buttonAriaLabel: "搜索文档",
              },
              modal: {
                noResultsText: "无法找到相关结果",
                resetButtonTitle: "清除查询条件",
                footer: {
                  selectText: "选择",
                  navigateText: "切换",
                  closeText: "关闭",
                },
              },
            },
          },
        },
      },
    },
  },
});
