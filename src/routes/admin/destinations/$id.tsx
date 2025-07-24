import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/admin/destinations/$id')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/admin/destinations/$id"!</div>
}
