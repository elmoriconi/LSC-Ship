import { createFileRoute } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import ReservationSummary from './-components/reservationSummary'
import { CardUserCount } from './-components/UserSummaryCount'
import { CruiseList } from './-components/CruiseSummary'
import { ChartReservations } from './-components/chartReservation'
import { columnsSummaryReservations } from './-components/columnsSummaryIndex'
import {chartReservationsQueryOptions,cruiseSummaryQueryOptions,reservationSummaryQueryOptions,userSummaryQueryOptions} from '@/service/index-admin'

export const Route = createFileRoute('/admin/')({
  loader: () => reservationSummaryQueryOptions(),
  component: RouteComponent,
  pendingComponent: () => <div>Loading...</div>,
  staticData: {
    bread: {
      title: "Admin Dashboard",
    }
  }
})

function RouteComponent() {
  const {data: chartData,isLoading: chartLoading,error: chartError,} = useQuery(chartReservationsQueryOptions())
  const {data: userSummaryData,isLoading: userSummaryLoading,error: userSummaryError,} = useQuery(userSummaryQueryOptions())
  const {data: cruiseSummaryData,isLoading: cruiseSummaryLoading,error: cruiseSummaryError,} = useQuery(cruiseSummaryQueryOptions())

  return (
    <div className="p-4 space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-[0.4fr_1fr] gap-4">
        <div className="bg-white w-[700px]  p-4 shadow rounded-lg">
          <ReservationSummary columns={columnsSummaryReservations}/>
        </div>

        <div className="bg-white w-full  p-4 shadow rounded-lg">
          <ChartReservations data={chartData} isLoading={chartLoading}error={chartError}/>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white p-4 shadow rounded-lg">
          <CardUserCount data={userSummaryData} isLoading={userSummaryLoading} error={userSummaryError}/>
        </div>
        <div className="bg-white p-4 shadow rounded-lg">
          <CruiseList data={cruiseSummaryData} isLoading={cruiseSummaryLoading} error={cruiseSummaryError}/>
        </div>
      </div>
    </div>
  )
}