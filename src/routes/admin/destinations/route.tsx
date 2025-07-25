import { createFileRoute, redirect } from '@tanstack/react-router'

export const Route = createFileRoute('/admin/destinations')({
  component: RouteComponent,

   beforeLoad: ({ context, location }) => {
                console.log("CONTEXT CHECK: ", context)

      }
})

function RouteComponent() {
  return <div>Hello "/admin/destinations"!</div>
}
