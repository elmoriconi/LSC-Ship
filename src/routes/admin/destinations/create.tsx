import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/admin/destinations/create')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/admin/destinations/create"!</div>
}
