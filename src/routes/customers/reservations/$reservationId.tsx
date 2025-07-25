import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/customers/reservations/$reservationId')({
  component: RouteComponent,
})

function RouteComponent() {
  const { reservationId } = Route.useParams()
  return <div>Hello "/reservations/${reservationId}"!</div>
}
