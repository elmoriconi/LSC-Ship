import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/customers/reservations/')({
  component: RouteComponent,
          staticData: {
    bread: {
      title: "Reservations dashboard"
    } }
})

function RouteComponent() {
  return <div>List of reservations</div>
}
