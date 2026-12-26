import type {
  AnalyticsConfig,
  CommentConfig,
  GithubConfig,
  Link,
  PhotosConfig,
  PostConfig,
  Site,
  SkillsShowcaseConfig,
  SocialLink,
  TagsConfig,
} from '~/types'

//--- Readme Page Config ---
export const SITE: Site = {
  title: 'INA.隐雅博客',
  description:
    '大隐隐于市 至雅雅于心',
  website: 'https://blog.186023.xyz',
  lang: 'zh-CN',
  base: '/',
  author: 'DingYin',
  ogImage: '/og-image.webp',
  transition: false,
  themeAnimation: true,
}

export const HEADER_LINKS: Link[] = [
  {
    name: 'Posts',
    url: '/posts',
  },
  {
    name: 'About',
    url: '/about',
  },
  {
    name: 'Photos',
    url: '/photos',
  },
  {
    name: 'Guestbook',
    url: '/guestbook',
  },
]

export const FOOTER_LINKS: Link[] = [
  {
    name: 'space',
    url: '/',
  },
  {
    name: 'Posts',
    url: '/posts',
  },
  {
    name: 'About',
    url: '/about',
  },
  {
    name: 'Tags',
    url: '/tags',
  },
  {
    name: 'Photos',
    url: '/photos',
  },
  {
    name: 'Guestbook',
    url: '/guestbook',
  },
]

// get icon https://icon-sets.iconify.design/
export const SOCIAL_LINKS: SocialLink[] = [
  {
    name: 'github',
    url: 'https://github.com/s1240',
    icon: 'icon-[ri--github-fill]',
  },
]

/**
 * SkillsShowcase 配置接口 / SkillsShowcase configuration type
 * @property {boolean} SKILLS_ENABLED  - 是否启用SkillsShowcase功能 / Whether to enable SkillsShowcase features
 * @property {Object} SKILLS_DATA - 技能展示数据 / Skills showcase data
 * @property {string} SKILLS_DATA.direction - 技能展示方向 / Skills showcase direction
 * @property {Object} SKILLS_DATA.skills - 技能展示数据 / Skills showcase data
 * @property {string} SKILLS_DATA.skills.icon - 技能图标 / Skills icon
 * @property {string} SKILLS_DATA.skills.name - 技能名称 / Skills name
 * get icon https://icon-sets.iconify.design/
 */
// 首页“生活爱好”滚动标签：icon 填一个表情或 /icons/ 下的图片路径，highlight 为 true 时用金色点亮
export const SKILLSSHOWCASE_CONFIG: SkillsShowcaseConfig = {
  SKILLS_ENABLED: true,
  SKILLS_DATA: [
    {
      direction: 'left',
      skills: [
        { name: '徒步', icon: 'icon-[mdi--hiking]', highlight: true },
        { name: '爬山', icon: 'icon-[tabler--mountain]' },
        { name: '摄影', icon: 'icon-[tabler--camera]', highlight: true },
        { name: '访寺', icon: 'icon-[mdi--temple-buddhist]' },
        { name: '看雾', icon: 'icon-[tabler--mist]' },
      ],
    },
    {
      direction: 'right',
      skills: [
        { name: '喝茶', icon: 'icon-[tabler--teapot]' },
        { name: '小面', icon: 'icon-[mdi--noodles]' },
        { name: '养花', icon: 'icon-[tabler--flower]', highlight: true },
        { name: '绿植', icon: 'icon-[tabler--plant-2]', highlight: true },
        { name: '爬坡上坎', icon: 'icon-[tabler--stairs-up]' },
        { name: '闲逛', icon: 'icon-[tabler--walk]' },
      ],
    },
    {
      direction: 'left',
      skills: [
        { name: '写作', icon: 'icon-[tabler--pencil]', highlight: true },
        { name: '读书', icon: 'icon-[tabler--book]' },
        { name: '抄经', icon: 'icon-[tabler--script]' },
        { name: '数码', icon: 'icon-[tabler--device-laptop]', highlight: true },
        { name: '博客', icon: 'icon-[tabler--world]', highlight: true },
      ],
    },
  ],
}

/**
 * GitHub配置 / GitHub configuration
 *
 * @property {boolean} ENABLED - 是否启用GitHub功能 / Whether to enable GitHub features
 * @property {string} GITHUB_USERNAME - GITHUB用户名 / GitHub username
 * @property {boolean} TOOLTIP_ENABLED - 是否开启Tooltip功能 / Whether to enable Github Tooltip features
 */

export const GITHUB_CONFIG: GithubConfig = {
  ENABLED: true,
  GITHUB_USERNAME: 's1240',
  TOOLTIP_ENABLED: true,
}

//--- Posts Page Config ---
export const POSTS_CONFIG: PostConfig = {
  title: 'Posts',
  description: 'Posts by DingYin',
  introduce: 'Mountain walks, life in Chongqing, digital tinkering and everyday essays.',
  author: 'DingYin',
  homePageConfig: {
    size: 5,
    type: 'time-line',
  },
  postPageConfig: {
    size: 10,
    type: 'image',
    coverLayout: 'left',
  },
  tagsPageConfig: {
    size: 10,
    type: 'time-line',
  },
  ogImageUseCover: false,
  postType: 'coverTop',
  imageDarkenInDark: true,
  readMoreText: 'Read more',
  prevPageText: 'Prev',
  nextPageText: 'Next',
  tocText: 'On this page',
  backToPostsText: 'Back to posts',
  nextPostText: 'Next post',
  prevPostText: 'Prev post',
  recommendText: 'REC',
  wordCountView: true,
}

export const COMMENT_CONFIG: CommentConfig = {
  enabled: true,
  system: 'twikoo',
}

export const TAGS_CONFIG: TagsConfig = {
  title: 'Tags',
  description: 'All tags of Posts',
  introduce: 'Browse all posts grouped by topics, tech stacks, and tags.',
}

export const PHOTOS_CONFIG: PhotosConfig = {
  title: 'Photos',
  description: 'Here I will record some photos taken in daily life.',
  introduce: 'Capturing everyday moments, life reflections, and visual snaps.',
  pageSize: 8, // 每页显示几个相册
}

export const ANALYTICS_CONFIG: AnalyticsConfig = {
  vercount: {
    enabled: true,
  },
  busuanzi: {
    enabled: true,
  },
  umami: {
    enabled: false,
    websiteId: 'Your websiteId in umami',
    serverUrl: 'https://cloud.umami.is/script.js',
  },
}
