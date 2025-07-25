import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/admin/cruises/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello list of cruises!</div>
}
