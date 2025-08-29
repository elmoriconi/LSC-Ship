import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/admin/itineraries/create')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/admin/itineraries/create"!</div>
}
