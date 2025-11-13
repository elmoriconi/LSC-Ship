import { Outlet, createRootRouteWithContext } from '@tanstack/react-router'
import type { QueryClient } from '@tanstack/react-query'
import type { AuthContext } from '@/integrations/auth/auth-provider.tsx'
import type { CartContextType } from '@/integrations/cart/cart-provider.tsx'

interface MyRouterContext {
  queryClient: QueryClient
  auth: AuthContext
  cart: CartContextType
}

export const Route = createRootRouteWithContext<MyRouterContext>()({
  component: () => (
    <>
      <Outlet />
    </>
  ),
  pendingComponent : () => <div>Loading...</div>,
})