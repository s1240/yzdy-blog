'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { cn } from '~/lib/utils'
import Tooltip, { TooltipProvider } from './Tooltip.tsx'

// API from https://github.com/grubersjoe/github-contributions-api
interface Contribution {
  date: string
  count: number
  level: 0 | 1 | 2 | 3 | 4
}

interface Response {
  total: {
    [year: number]: number
    [year: string]: number // 'lastYear'
  }
  contributions: Array<Contribution>
}

interface ErrorData {
  error: string
}

interface Props {
  username: string
  tooltipEnabled: boolean
}

// ERROR图案配置
const ERROR_PATTERN = [
  [1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1],
  [1, 0, 0, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1],
  [1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1, 0, 1, 0, 1, 1, 1],
  [1, 0, 0, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1],
  [1, 1, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 1, 1, 0, 1, 0, 1],
] as const

// 生成ERROR贡献数据
function generateErrorContributions(): Response {
  const contributions = Array.from({ length: 371 }, (_, index): Contribution => {
    const weekIndex = Math.floor(index / 7)
    const dayIndex = index % 7

    // 计算居中位置
    const patternStartWeek = Math.floor((53 - 19) / 2)
    const patternStartRow = Math.floor((7 - 5) / 2)
    const relativeWeek = weekIndex - patternStartWeek
    const relativeRow = dayIndex - patternStartRow

    let count = 0
    if (relativeWeek >= 0 && relativeWeek < 19 && relativeRow >= 0 && relativeRow < 5) {
      count = ERROR_PATTERN[relativeRow]?.[relativeWeek] === 1 ? 10 : 0 // 10表示最深色
    }

    return {
      date: '1',
      count,
      level: 0,
    }
  })

  return {
    contributions,
    total: {
      lastYear: 0,
    },
  }
}

// Spotlight 固定显示的日期范围（起始日是周日，保证每列为一周）
const RANGE_START = '2026-12-20'
const RANGE_END = '2027-12-31'

// 按固定范围生成数据，没有记录的日期（包括未来）记为 0
function buildRange(source: Contribution[] = []): Response {
  const byDate = new Map(source.map((item) => [item.date, item]))
  const contributions: Contribution[] = []
  for (let time = Date.parse(RANGE_START); time <= Date.parse(RANGE_END); time += 24 * 60 * 60 * 1000) {
    const date = new Date(time).toISOString().slice(0, 10)
    contributions.push(byDate.get(date) ?? { date, count: 0, level: 0 })
  }

  return {
    contributions,
    total: {
      lastYear: 0,
    },
  }
}

async function fetchContributions(username: string): Promise<Response> {
  const response = await fetch(`https://github-contributions-api.jogruber.de/v4/${username}?y=all`)
  const data: Response | ErrorData = await response.json()

  if (!response.ok) {
    throw Error(`Fetching GitHub contribution data for "${username}" failed: ${(data as ErrorData).error}`)
  }

  return data as Response
}

export default function GithubContributions({ username, tooltipEnabled }: Props) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [data, setData] = useState<Response | null>(() => buildRange())
  const [errorVisible, setErrorVisible] = useState(true)

  // 窄屏时横向滚动到今天所在的那一周
  const scrollToToday = useCallback(() => {
    const container = containerRef.current
    if (!container) return
    const week = Math.floor((Date.now() - Date.parse(RANGE_START)) / (7 * 24 * 60 * 60 * 1000))
    container.scrollLeft = Math.max(0, (week + 2) * 12 - container.clientWidth)
  }, [])

  const fetchData = useCallback(() => {
    fetchContributions(username)
      .then((result) => {
        setData(buildRange(result.contributions))
        setErrorVisible(false)
        scrollToToday()
      })
      .catch(() => {
        setData(generateErrorContributions())
      })
  }, [username])

  useEffect(fetchData, [fetchData])

  // 将贡献数据按周分组
  const weeks =
    data?.contributions.reduce<Contribution[][]>((acc, day, index) => {
      const weekIndex = Math.floor(index / 7)
      if (!acc[weekIndex]) {
        acc[weekIndex] = []
      }
      acc[weekIndex].push(day)
      return acc
    }, []) || []

  return (
    <TooltipProvider>
      <div ref={containerRef} className="grid grid-flow-col gap-1 overflow-x-auto py-2 px-2 max-md:px-0 scroll-smooth">
        {weeks.map((week, weekIndex) => (
          <div key={weekIndex} className="grid grid-rows-7 gap-1">
            {week.map((contribution, dayIndex) => {
              const { date, count } = contribution
              const formattedDate = new Date(date).toLocaleDateString('en-US', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })

              const tooltipContent = `${formattedDate} — ${
                count === 1 ? '1 contribution 💤' : count === 0 ? 'Rest day 🪴' : `${count} contributions`
              }`

              return (
                <Tooltip key={dayIndex} content={tooltipContent} disabled={!tooltipEnabled || errorVisible}>
                  <div
                    className={cn(
                      'size-2 relative transition-colors duration-500 rounded-[1px]',
                      count === 0
                        ? 'bg-zinc-200/70 dark:bg-zinc-900'
                        : count < 5
                          ? 'bg-zinc-400/70 dark:bg-zinc-700'
                          : count < 10
                            ? 'bg-zinc-500'
                            : 'bg-zinc-900 dark:bg-zinc-50'
                    )}
                  />
                </Tooltip>
              )
            })}
          </div>
        ))}
      </div>
    </TooltipProvider>
  )
}
