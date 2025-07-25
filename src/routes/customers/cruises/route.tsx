import { createFileRoute, redirect } from '@tanstack/react-router'

export const Route = createFileRoute('/customers/cruises')({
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
  return <div>Hello "/customers/cruises"!</div>
}
