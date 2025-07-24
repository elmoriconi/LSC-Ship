import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/cruises/$cruiseId')({
  component: RouteComponent,
})

function RouteComponent() {
  const { cruiseId } = Route.useParams()
  return <div>Hello "/cruises/${cruiseId}"!</div>
}
