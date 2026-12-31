'use client'

import { useEffect, useRef, useState } from 'react'
import { cn } from '~/lib/utils'
import Tooltip, { TooltipProvider } from './Tooltip.tsx'

interface Props {
  activity: Record<string, number>
  start: string
  end: string
  tooltipEnabled: boolean
}

const DAY = 24 * 60 * 60 * 1000

// 滚动字幕的 7 行点阵字体
const FONT: Record<string, string[]> = {
  L: ['10000', '10000', '10000', '10000', '10000', '10000', '11111'],
  I: ['11111', '00100', '00100', '00100', '00100', '00100', '11111'],
  N: ['10001', '11001', '11001', '10101', '10011', '10011', '10001'],
  E: ['11111', '10000', '10000', '11110', '10000', '10000', '11111'],
  '6': ['01110', '10000', '10000', '11110', '10001', '10001', '01110'],
  '2': ['01110', '10001', '00001', '00010', '00100', '01000', '11111'],
  '0': ['01110', '10001', '10011', '10101', '11001', '10001', '01110'],
  '7': ['11111', '00001', '00010', '00100', '01000', '01000', '01000'],
  '♥': ['0000000', '0110110', '1111111', '1111111', '0111110', '0011100', '0001000'],
  ' ': ['00', '00', '00', '00', '00', '00', '00'],
}
// 把文字拆成一列一列，末尾留一段空白再循环
const COLUMNS: string[] = []
for (const ch of 'LINE 6 ♥ 2027') {
  const glyph = FONT[ch]
  for (let x = 0; x < glyph[0].length; x++) COLUMNS.push(glyph.map((row) => row[x]).join(''))
  COLUMNS.push('0000000')
}
for (let i = 0; i < 10; i++) COLUMNS.push('0000000')

function Marquee() {
  const ref = useRef<HTMLDivElement>(null)
  const [cols, setCols] = useState(29)
  const [offset, setOffset] = useState(0)

  useEffect(() => {
    // 按容器宽度决定显示多少列（每列 12px）
    const fit = () => ref.current && setCols(Math.max(10, Math.floor((ref.current.clientWidth + 4) / 12)))
    fit()
    window.addEventListener('resize', fit)
    const timer = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 0
      : window.setInterval(() => setOffset((v) => (v + 1) % COLUMNS.length), 130)
    return () => {
      window.removeEventListener('resize', fit)
      window.clearInterval(timer)
    }
  }, [])

  return (
    <div ref={ref} role="img" aria-label="LINE 6 ♥ 2027" className="flex justify-center gap-1 overflow-hidden">
      {Array.from({ length: cols }, (_, x) => (
        <div key={x} className="grid grid-rows-7 gap-1">
          {Array.from(COLUMNS[(offset + x) % COLUMNS.length], (bit, y) => (
            <div key={y} className={cn('size-2 rounded-[1px]', bit === '1' ? 'bg-[hsl(var(--foreground))]' : 'bg-[#e4e4e7] dark:bg-[#3f3f46]')} />
          ))}
        </div>
      ))}
    </div>
  )
}

// Spotlight：默认滚动字幕；点一下切换到写作记录（固定日期范围，每列 7 天，有博客改动的日子点亮）
export default function ActivityGrid({ activity, start, end, tooltipEnabled }: Props) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [log, setLog] = useState(false)

  // 窄屏时横向滚动到今天所在的那一周
  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    const week = Math.floor((Date.now() - Date.parse(start)) / (7 * DAY))
    container.scrollLeft = Math.max(0, (week + 2) * 12 - container.clientWidth)
  }, [start, log])

  const weeks: { date: string; count: number }[][] = []
  for (let time = Date.parse(start), i = 0; time <= Date.parse(end); time += DAY, i++) {
    const date = new Date(time).toISOString().slice(0, 10)
    if (i % 7 === 0) weeks.push([])
    weeks[weeks.length - 1].push({ date, count: activity[date] ?? 0 })
  }

  // 今天（北京时间），之后的日子还没到
  const today = new Date(Date.now() + 8 * 60 * 60 * 1000).toISOString().slice(0, 10)

  if (!log)
    return (
      <button type="button" onClick={() => setLog(true)} title="Tap to see the writing log" className="block w-full cursor-pointer py-2 px-2 max-md:px-0">
        <Marquee />
      </button>
    )

  return (
    <TooltipProvider>
      <div onClick={() => setLog(false)} ref={containerRef} className="grid grid-flow-col gap-1 overflow-x-auto py-2 px-2 max-md:px-0 scroll-smooth">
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
