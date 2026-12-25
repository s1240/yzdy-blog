import { execFileSync } from 'node:child_process'
import { getAllPosts } from '~/lib/data'
import albums from '~/data/albums.json'

// 构建时统计每天的博客改动次数。每次保存文章、相册或改页面都会触发重新构建，所以数据自动更新。
export const RANGE_START = '2026-12-19'
export const RANGE_END = '2027-12-31'

// 按北京时间取日期
const toDay = (ms: number) => new Date(ms + 8 * 60 * 60 * 1000).toISOString().slice(0, 10)

const git = (...args: string[]) => execFileSync('git', args, { encoding: 'utf8', timeout: 60_000 }).trim()

function commitDays(): Record<string, number> {
  const days: Record<string, number> = {}
  try {
    // 部署平台可能只拉取了最近的提交，先补齐历史
    if (git('rev-parse', '--is-shallow-repository') === 'true') {
      try {
        git('fetch', '--quiet', '--unshallow')
      } catch (error) {
        console.warn('[activity] 补齐提交历史失败', error)
      }
    }
    for (const line of git('log', '--no-merges', '--pretty=%ct').split('\n')) {
      const day = toDay(Number(line) * 1000)
      days[day] = (days[day] ?? 0) + 1
    }
  } catch (error) {
    console.warn('[activity] 读取提交记录失败', error)
  }
  return days
}

export async function getActivity(): Promise<Record<string, number>> {
  const days = commitDays()
  // 文章和相册的日期也要点亮（提交记录读不到时仍然有数据）
  const contentDays = [
    ...(await getAllPosts()).map((post) => toDay(post.data.pubDate.getTime())),
    ...albums.albums.map((album) => String(album.date).slice(0, 10)),
  ]
  for (const day of contentDays) days[day] ??= 1

  return Object.fromEntries(Object.entries(days).filter(([day]) => day >= RANGE_START && day <= RANGE_END))
}
