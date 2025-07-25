import { createFileRoute, redirect } from '@tanstack/react-router'

export const Route = createFileRoute('/admin/cruises')({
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
  return <div>Hello "/admin/cruises"!</div>
}
