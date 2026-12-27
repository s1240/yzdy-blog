'use client'

import { useEffect, useRef } from 'react'
import { cn } from '~/lib/utils'
import Tooltip, { TooltipProvider } from './Tooltip.tsx'

interface Props {
  activity: Record<string, number>
  start: string
  end: string
  tooltipEnabled: boolean
}

const DAY = 24 * 60 * 60 * 1000

// Spotlight：固定日期范围，每列 7 天，有博客改动的日子点亮
export default function ActivityGrid({ activity, start, end, tooltipEnabled }: Props) {
  const containerRef = useRef<HTMLDivElement>(null)

  // 窄屏时横向滚动到今天所在的那一周
  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    const week = Math.floor((Date.now() - Date.parse(start)) / (7 * DAY))
    container.scrollLeft = Math.max(0, (week + 2) * 12 - container.clientWidth)
  }, [start])

  const weeks: { date: string; count: number }[][] = []
  for (let time = Date.parse(start), i = 0; time <= Date.parse(end); time += DAY, i++) {
    const date = new Date(time).toISOString().slice(0, 10)
    if (i % 7 === 0) weeks.push([])
    weeks[weeks.length - 1].push({ date, count: activity[date] ?? 0 })
  }

  // 今天（北京时间），之后的日子还没到
  const today = new Date(Date.now() + 8 * 60 * 60 * 1000).toISOString().slice(0, 10)

  return (
    <TooltipProvider>
      <div ref={containerRef} className="grid grid-flow-col gap-1 overflow-x-auto py-2 px-2 max-md:px-0 scroll-smooth">
        {weeks.map((week, weekIndex) => (
          <div key={weekIndex} className="grid grid-rows-7 gap-1">
            {week.map(({ date, count }, dayIndex) => {
              const tooltipContent = `${date} · ${count > 0 ? `${count} 次更新` : date > today ? '期待中...' : '休息 🪴'}`

              return (
                <Tooltip key={dayIndex} content={tooltipContent} disabled={!tooltipEnabled}>
                  <div
                    className={cn(
                      'size-2 relative transition-colors duration-500 rounded-[1px]',
                      // 颜色写成旧版浏览器也认识的格式（不用 oklch / color-mix）
                      count === 0
                        ? 'bg-[#e4e4e7] dark:bg-[#3f3f46]'
                        : count < 5
                          ? 'bg-[hsl(var(--foreground)/0.45)]'
                          : count < 10
                            ? 'bg-[hsl(var(--foreground)/0.7)]'
                            : 'bg-[hsl(var(--foreground))]'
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
