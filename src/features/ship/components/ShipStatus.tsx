import { Card, CardContent } from '@/components/ui/card.tsx'
import { useShipStore } from '@/store/useShipStore.ts'
import { Shield } from 'lucide-react'
import { Progress } from '@/components/ui/progress.tsx'

export function ShipStatus() {
  const name = useShipStore((state) => state.name)
  const health = useShipStore((state) => state.health)

  const healthPercent = (health.current / health.max) * 100

  return (
    <Card className={'glass overflow-hidden border-cyan-500/30'}>
      <CardContent className="flex flex-wrap items-center gap-8 p-6">
        <div className="flex flex-col">
          <span className="font-mono text-[10px] tracking-widest text-cyan-500 uppercase">
            Starship
          </span>
          <h2 className="text-xl font-bold tracking-tighter uppercase italic">{name}</h2>
        </div>

        <div className="min-w-50 flex-1 space-y-2">
          <div className="flex justify-between font-mono text-xs">
            <span className="flex items-center gap-1">
              <Shield size={12} /> Hull Integrity
            </span>
            <span className={healthPercent < 30 ? 'animate-pulse text-red-500' : ''}>
              {health.current} / {health.max}
            </span>
          </div>
          <Progress value={healthPercent} className="h-1.5 bg-slate-800" />
        </div>
      </CardContent>
    </Card>
  )
}
