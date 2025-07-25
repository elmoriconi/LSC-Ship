import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/itineraries/$itineraryName')({
  component: RouteComponent,
})

function RouteComponent() {
const { itineraryName } = Route.useParams()
  return <div>Hello "/itineraries/${itineraryName}"!</div>
}
