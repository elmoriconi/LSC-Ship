import { queryClient } from '@/integrations/tanstack-query/root-provider'
import { availableCabinsQuery, cruiseDetailsQuery } from '@/service/cruise-service'
import { useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { CruiseDetailsCard } from './-components/cruise-details-card'

export const Route = createFileRoute('/_guestLayout/cruises/$cruiseId')({
  loader: async ({params}) => {
    await Promise.all([
      queryClient.ensureQueryData(cruiseDetailsQuery(params.cruiseId)),
      queryClient.ensureQueryData(availableCabinsQuery(params.cruiseId))
    ])
  },
  component: RouteComponent,
  staticData: {
    bread: {
      title: "Cruise details"
    }
  }
})

function RouteComponent() {
  const { cruiseId } = Route.useParams()
  const { data: cruise } = useSuspenseQuery(cruiseDetailsQuery(cruiseId))
  return( 
    <>
      <div className="flex flex-col w-full min-h-screen dark:bg-slate-950">
        <div className="container mx-auto p-20 w-full">
          <div className="flex flex-wrap -mt-2">
            <div className="flex-1 w-full p-6">
              <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300">
                <CruiseDetailsCard cruise={cruise} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}