import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_guestLayout/itineraries/$ItineraryId')({
  component: RouteComponent,
    staticData: {
    bread: {
      title: "Itinerary details"
    }
  }
})

function RouteComponent() {
  return <div>Hello "/_guestLayout/itineraries/$Id"!</div>
}
