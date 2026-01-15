import { createRootRoute, Outlet } from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools'

export const Route = createRootRoute({
  component: () => (
    <>
      <div className="border-b border-cyan-500/20 bg-slate-900 p-4 text-white">
        <h1 className="font-mono text-xs tracking-[0.2em] uppercase">Ship Systems Online</h1>
      </div>
      <Outlet /> {/* (Dashboard, Map etc) */}
      <TanStackRouterDevtools />
    </>
  ),
})
