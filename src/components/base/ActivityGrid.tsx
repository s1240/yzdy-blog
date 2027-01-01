'use client'

import { useEffect, useRef, useState } from 'react'
import { newYear } from '~/scripts/newyear'
import { cn } from '~/lib/utils'
import Tooltip, { TooltipProvider } from './Tooltip.tsx'

interface Props {
  activity: Record<string, number>
  start: string
  end: string
  tooltipEnabled: boolean
}

const DAY = 24 * 60 * 60 * 1000

// 点阵看板的 7 行字体
const FONT: Record<string, string[]> = {
  '2': ['0011100', '0111110', '1100011', '0000011', '0000110', '0001100', '0011000', '0110000', '1111111'],
  '0': ['0011100', '0110110', '1100011', '1100011', '1100011', '1100011', '1100011', '0110110', '0011100'],
  '7': ['1111111', '0000011', '0000110', '0001100', '0011000', '0011000', '0110000', '0110000', '0110000'],
  Y: ['1100011', '1100011', '0110110', '0011100', '0011100', '0011100', '0011100', '0011100', '0011100'],
  a: ['0000000', '0000000', '0011100', '0000011', '0011111', '0110011', '1100011', '0110111', '0011101'],
  '♡': ['000000000', '000000000', '001100110', '011111110', '011111110', '001111100', '000111000', '000010000', '000000000'],
  '❥': ['000000000', '000000000', '001100110', '011111110', '011111110', '001111100', '000111000', '000010000', '000000000'],
  '♥': ['000000000', '011001100', '111111110', '111111110', '111111110', '011111100', '001111000', '000110000', '000000000'],
  ' ': ['0', '0', '0', '0', '0', '0', '0', '0', '0'],
}
// 把文字拆成一列一列（字与字之间空一列）
function toColumns(text: string) {
  const columns: string[] = []
  Array.from(text).forEach((ch, i) => {
    const glyph = FONT[ch]
    if (i) columns.push('0000000')
    for (let x = 0; x < glyph[0].length; x++) columns.push(glyph.map((row) => row[x]).join(''))
  })
  return columns
}
const BEFORE = '♥ 2027'
// 2027 零点起显示 5 小时
const NEW_YEAR_TEXT = '♥ YaYa'
const NEW_YEAR_HOURS = 5
const HEARTS = [toColumns('♡'), toColumns('❥'), toColumns('♥')]
const BLANK = '000000000'

// 9 行高分辨率字模：增加纵向像素层次，保持原配色和点击交互
function Board() {
  const ref = useRef<HTMLDivElement>(null)
  const [cols, setCols] = useState(49)
  const [label, setLabel] = useState(BEFORE)
  const beat = 2 // 爱心固定为完整形态，不再跳动

  useEffect(() => {
    const check = () => {
      const { left } = newYear()
      setLabel(left <= 0 && left > -NEW_YEAR_HOURS * 3600000 ? NEW_YEAR_TEXT : BEFORE)
    }
    check()
    const timer = window.setInterval(check, 500)
    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    const fit = () => ref.current && setCols(ref.current.clientWidth >= 560 ? 69 : 49)
    fit()
    window.addEventListener('resize', fit)
    return () => window.removeEventListener('resize', fit)
  }, [])

  const TEXT = toColumns(label)
  HEARTS[beat].forEach((column, i) => (TEXT[i] = column))
  const left = Math.floor((cols - TEXT.length) / 2)

  return (
    <div
      ref={ref}
      role="img"
      aria-label={label}
      className="grid w-full"
      style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`, gap: cols > 49 ? 2.5 : 1.25 }}
    >
      {Array.from({ length: cols * 11 }, (_, i) => {
        const column = TEXT[(i % cols) - left] ?? BLANK
        const y = Math.floor(i / cols) - 1
        const lit = column[y] === '1'
        return (
          <div
            key={i}
            style={{
              width: '100%',
              aspectRatio: '1 / 1',
              borderRadius: '22%',
              boxShadow: lit
                ? 'inset 0 1px 0 rgba(255,255,255,0.16), inset 0 -1px 0 rgba(0,0,0,0.10)'
                : 'inset 0 0 0 0.6px rgba(0,0,0,0.045)',
            }}
            className={cn(
              'transition-colors duration-300',
              lit ? 'bg-[hsl(var(--foreground))]' : 'bg-[#ececef] dark:bg-[#33333a]'
            )}
          />
        )
      })}
    </div>
  )
}

// Spotlight：默认点阵看板；点一下切换到写作记录（固定日期范围，每列 7 天，有博客改动的日子点亮）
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
        <Board />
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
