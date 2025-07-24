import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/admin/cruises/create')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/cruises/create"!</div>
}
