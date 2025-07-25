import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/customers/cruises/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/_customerLayout/cruises/"ao!</div>
}
