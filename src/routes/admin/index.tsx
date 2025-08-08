
import { createFileRoute } from '@tanstack/react-router'

import ReservationSummary from './-components/reservationSummary'
import {CardUserCount } from './-components/UserSummaryCount'
import { CruiseList } from './-components/CruiseSummary'
import { ChartReservations } from './-components/chartReservation'

export const Route = createFileRoute('/admin/')({
  component: RouteComponent,
})

function RouteComponent() {
    return (   
    <div className="p-4 space-y-6">
       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white p-4 shadow rounded-lg">  
              <ReservationSummary />
            </div>
            <div className="bg-white p-4 shadow rounded-lg">
              <ChartReservations />
            </div>
        </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="bg-white p-4 shadow rounded-lg">
        <CardUserCount />
      </div>
      <div className="bg-white p-4 shadow rounded-lg">
        <CruiseList />
      </div>
      </div>
    </div>
    
    )
}