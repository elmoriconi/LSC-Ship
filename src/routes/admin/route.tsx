import { Outlet, createFileRoute, redirect } from '@tanstack/react-router'
import HeaderUserV1 from '@/components/HeaderUserV1'


export const Route = createFileRoute('/admin')({
  component: RouteComponent,

   beforeLoad: async ({ context, location }) => {
        const isAuthenticated = await context.auth.isAuthenticated
        if (!isAuthenticated) {
          return redirect({ to: '/login', search: { from: location.pathname } })
        }
   }
})

function RouteComponent() {
  return <div>
    <HeaderUserV1 />
    <a>ao</a>
    <Outlet />
  </div>
}
