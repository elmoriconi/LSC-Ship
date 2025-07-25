import HeaderUserV1 from '@/components/HeaderUserV1'
import { createFileRoute, Outlet, redirect } from '@tanstack/react-router'

export const Route = createFileRoute('/admin')({
  component: RouteComponent,

   beforeLoad: ({ context, location }) => {
        if (!context.auth.isAuthenticated) {
          throw redirect({
            to: '/login',
            search: {
              redirect: location.href,
            },
          })
        }
      },
})

function RouteComponent() {
  return <div>
    <HeaderUserV1 />
    <a>ao</a>
    <Outlet />
  </div>
}
