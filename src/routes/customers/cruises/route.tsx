import { createFileRoute, redirect } from '@tanstack/react-router'

export const Route = createFileRoute('/customers/cruises')({
  component: RouteComponent,
   beforeLoad: ({ context, location }) => {
                 console.log("CONTEXT CHECK: ", context)

      }
})

function RouteComponent() {
  return <div>Hello "/customers/cruises"!</div>
}
