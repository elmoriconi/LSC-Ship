import { createFileRoute, redirect } from '@tanstack/react-router'

export const Route = createFileRoute('/admin/users/itineraries')({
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
  return <div>Hello "/admin/users/itineraries"!</div>
}
