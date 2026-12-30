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
    '大隐隐于市　至雅雅于心',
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
    name: 'Now',
    url: '/now',
  },
  {
    name: 'Story',
    url: '/story',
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
    name: 'Now',
    url: '/now',
  },
  {
    name: 'Story',
    url: '/story',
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
  // 名称与文章标签一致；首页会自动点亮最近发表文章用到的标签
  SKILLS_DATA: [
    {
      direction: 'left',
      skills: [
        { name: '徒步', icon: 'icon-[mdi--hiking]' },
        { name: '摄影', icon: 'icon-[tabler--camera]' },
        { name: '访寺', icon: 'icon-[mdi--temple-buddhist]' },
        { name: '鲜花', icon: 'icon-[lucide--rose]' },
        { name: '绿植', icon: 'icon-[tabler--plant-2]' },
        { name: '闲逛', icon: 'icon-[tabler--walk]' },
      ],
    },
    {
      direction: 'right',
      skills: [
        { name: 'Writing', icon: 'icon-[tabler--pencil]' },
        { name: '读书', icon: 'icon-[tabler--book]' },
        { name: 'Digital', icon: 'icon-[tabler--device-laptop]' },
        { name: '博客', icon: 'icon-[tabler--world]' },
        { name: 'AI Tech', icon: 'icon-[tabler--robot]' },
        { name: '旅游', icon: 'icon-[tabler--plane]' },
      ],
    },
    {
      direction: 'left',
      skills: [
        { name: '厨艺', icon: 'icon-[tabler--chef-hat]' },
        { name: '家居', icon: 'icon-[tabler--home]' },
        { name: 'Sports', icon: 'icon-[tabler--run]' },
        { name: '健康', icon: 'icon-[tabler--heartbeat]' },
        { name: '地铁', icon: 'icon-[mdi--subway-variant]' },
        { name: '通信', icon: 'icon-[tabler--broadcast]' },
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
  introduce: 'Capturing the lovely, interesting moments of life.',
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
