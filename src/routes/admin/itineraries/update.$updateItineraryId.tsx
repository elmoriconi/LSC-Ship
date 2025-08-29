import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute(
  '/admin/itineraries/update/$updateItineraryId',
)({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/admin/itineraries/update/$updateItineraryId"!</div>
}
