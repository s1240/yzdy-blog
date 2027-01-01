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
    '大隐隐于市，至雅雅于心。记录生活，收藏时光，沉淀思想。',
  website: 'https://blog.186033.xyz',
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
    name: 'INA',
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
        { name: '徒步', icon: 'icon-[lucide--mountain]' },
        { name: '摄影', icon: 'icon-[lucide--camera]' },
        { name: '访寺', icon: 'icon-[lucide--landmark]' },
        { name: '鲜花', icon: 'icon-[lucide--flower-2]' },
        { name: '绿植', icon: 'icon-[lucide--sprout]' },
        { name: '闲逛', icon: 'icon-[lucide--footprints]' },
      ],
    },
    {
      direction: 'right',
      skills: [
        { name: 'Writing', icon: 'icon-[lucide--pen-line]' },
        { name: '读书', icon: 'icon-[lucide--book-open]' },
        { name: 'Digital', icon: 'icon-[lucide--laptop]' },
        { name: '博客', icon: 'icon-[lucide--globe]' },
        { name: 'AI Tech', icon: 'icon-[lucide--bot]' },
        { name: '旅游', icon: 'icon-[lucide--plane]' },
      ],
    },
    {
      direction: 'left',
      skills: [
        { name: '厨艺', icon: 'icon-[lucide--chef-hat]' },
        { name: '家居', icon: 'icon-[lucide--house]' },
        { name: 'Sports', icon: 'icon-[lucide--activity]' },
        { name: '健康', icon: 'icon-[lucide--heart-pulse]' },
        { name: '地铁', icon: 'icon-[lucide--train-front]' },
        { name: '通信', icon: 'icon-[lucide--radio-tower]' },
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
  description: 'Collected writings on life, work, journeys and quiet reflections.',
  introduce: 'Notes from everyday life, journeys through Chongqing, thoughtful discoveries and moments worth keeping.',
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
  description: 'Explore the themes behind the stories.',
  introduce: 'A quiet index of interests, ideas and moments collected over time.',
}

export const PHOTOS_CONFIG: PhotosConfig = {
  title: 'Photos',
  description: 'A collection of moments from everyday life.',
  introduce: 'Small scenes, familiar places and memories worth keeping.',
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
