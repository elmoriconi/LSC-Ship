import { queryClient } from '@/integrations/tanstack-query/root-provider'
import { reservationDetailsQuery } from '@/service/reservation-service'
import { useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { ReservationDetailsCard } from './-components/reservation-details-card'

export const Route = createFileRoute('/customers/reservations/$reservationId')({
  // beforeLoad: ({ search, context }) => {
  //   if ((search as any).from === 'new_reservation') {
  //     context.cart.removeItemFromCart((search as any).cruiseId)
  //   }
  //   return null
  // },
  loader: ({params}) => queryClient.ensureQueryData(reservationDetailsQuery(params.reservationId)),
  component: RouteComponent,
  staticData: {
    bread: {
      title: "Reservation Details"
    } 
  }
})

function RouteComponent() {
  const { reservationId } = Route.useParams()
  const { data: reservation } = useSuspenseQuery(reservationDetailsQuery(reservationId))
  return (
    <div className="flex flex-col w-full min-h-screen bg-slate-50 dark:bg-slate-950">
      {/* Main content */}
      <main className="container mx-auto px-4 py-6">
        <div className="flex flex-wrap -mx-4">
          <div className="w-full px-4">
            <ReservationDetailsCard reservation={reservation} />
          </div>
        </div>
      </main>
    </div>
  )
}