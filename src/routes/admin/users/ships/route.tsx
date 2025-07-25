import { createFileRoute, redirect } from '@tanstack/react-router'

export const Route = createFileRoute('/admin/users/ships')({
  component: RouteComponent,
  beforeLoad: ({ context, location }) => {
               console.log("CONTEXT CHECK: ", context)

    }
})

function RouteComponent() {
  return <div>Hello "/ships"!</div>
}
