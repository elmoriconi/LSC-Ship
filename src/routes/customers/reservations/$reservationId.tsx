import { queryClient } from '@/integrations/tanstack-query/root-provider'
import { reservationDetailsQuery } from '@/service/reservation-service'
import { useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { ReservationDetailsCard } from './-components/reservation-details-card'

export const Route = createFileRoute('/customers/reservations/$reservationId')({
  loader: ({params}) => queryClient.ensureQueryData(reservationDetailsQuery(params.reservationId)),
  component: RouteComponent,
})

function RouteComponent() {
  const { reservationId } = Route.useParams()
  const {data: reservation} = useSuspenseQuery(reservationDetailsQuery(reservationId))
  
  return (
    <>
    <div className='container-fluid py-4 w-full'>
      <div className='flex flex-wrap -mt-0'>
        <div className='flex-none w-full place-content-center p-6 flex-1'>
          <ReservationDetailsCard reservation={reservation}/>
        </div>
      </div>
    </div>
    </>
  )
}
