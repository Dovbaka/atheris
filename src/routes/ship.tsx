import { createFileRoute } from '@tanstack/react-router'
import { ShipStatus } from '@/features/ship/components/ShipStatus.tsx'

export const Route = createFileRoute('/ship')({
  component: ShipPage,
})

function ShipPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tighter text-cyan-500 uppercase italic">
          Ship Systems
        </h1>
        <p className="font-mono text-xs text-slate-500 uppercase">
          Onboard diagnostic and inventory management
        </p>
      </div>

      <ShipStatus />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="glass rounded-lg border border-slate-800 p-6">
          <h3 className="mb-4 font-mono text-sm text-cyan-400 uppercase">Inventory Preview</h3>
          <p className="font-mono text-xs text-slate-600 italic">Loading cargo manifest...</p>
        </div>
        <div className="glass rounded-lg border border-slate-800 p-6">
          <h3 className="mb-4 font-mono text-sm text-cyan-400 uppercase">Deck Plan</h3>
          <p className="font-mono text-xs text-slate-600 italic">Scanning room integrity...</p>
        </div>
      </div>
    </div>
  )
}
