import { createFileRoute } from '@tanstack/react-router'
import { Map, Rocket, BookOpen } from 'lucide-react'
import { CommandPanel } from '@/components/CommandPanel.tsx'

export const Route = createFileRoute('/')({
  component: IndexPage,
})

function IndexPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-black p-6">
      <div className="border-ui-blue relative w-full max-w-4xl border-2 p-4 backdrop-blur-sm">
        <div className="border-ui-blue mb-8 flex items-end justify-between border-b pb-2">
          <div className="text-ui-blue font-mono text-xs tracking-tighter uppercase">
            Robert OS
          </div>
          <div className="text-ui-blue font-mono text-xs uppercase">Status: System Online</div>
        </div>

        <div className="flex flex-col gap-4">
          <CommandPanel title="Map" to="/map" icon={Map} />
          <CommandPanel title="Ship" to="/ship" icon={Rocket} />
          <CommandPanel title="Journal" to="/journal" icon={BookOpen} />
        </div>

        <div className="text-ui-blue mt-8 flex justify-between font-mono text-[10px] uppercase">
          <span>Location: Vinderu System</span>
          <span>Auth: Captain Robert</span>
        </div>
      </div>
    </div>
  )
}
