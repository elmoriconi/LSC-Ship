import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/admin/users/itineraries/$itineraryName')({
  component: RouteComponent,
})

function RouteComponent() {
const { itineraryName } = Route.useParams()
  return <div>Hello "/itineraries/${itineraryName}"!</div>
}
