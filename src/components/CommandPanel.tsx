import { Link } from '@tanstack/react-router'
import { LucideIcon } from 'lucide-react'
import { useSFX } from '@/hooks/useSFX.ts'

interface NavPanelProps {
  title: string
  to: string
  icon: LucideIcon
  image?: string
}

export function CommandPanel({ title, to, icon: Icon }: NavPanelProps) {
  const { playHover } = useSFX({volume: 0.1})
  return (
    <Link
      to={to}
      onMouseEnter={() => playHover()}
      className="group border-ui-blue/30 hover:border-ui-cyan hover:bg-ui-blue/10 relative flex h-40 w-full items-center justify-center overflow-hidden border-y bg-black/40 transition-all"
    >
      <div className="border-ui-blue/50 group-hover:border-ui-cyan absolute top-0 left-0 h-2 w-2 border-t-2 border-l-2" />
      <div className="border-ui-blue/50 group-hover:border-ui-cyan absolute right-0 bottom-0 h-2 w-2 border-r-2 border-b-2" />

      <div className="relative z-10 flex flex-col items-center gap-2">
        <Icon className="text-ui-blue group-hover:text-ui-cyan h-8 w-8 transition-all group-hover:scale-110 group-hover:drop-shadow-[0_0_8px_#00f3ff]" />
        <span className="text-ui-blue/80 group-hover:text-ui-cyan text-3xl font-black tracking-[0.4em] uppercase italic transition-all group-hover:tracking-[0.5em]">
          {title}
        </span>
      </div>

      <div className="via-ui-cyan/5 absolute inset-0 -translate-x-full bg-linear-to-r from-transparent to-transparent transition-transform duration-500 group-hover:translate-x-full" />
    </Link>
  )
}
