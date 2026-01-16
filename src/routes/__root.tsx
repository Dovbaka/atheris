import { createRootRoute, Outlet } from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools'

export const Route = createRootRoute({
  component: () => (
    <>
      <main className={'w-full flex-1'}>
        <Outlet />
      </main>
      <TanStackRouterDevtools />
    </>
  ),
})
