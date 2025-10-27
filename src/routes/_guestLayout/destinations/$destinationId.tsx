import { createFileRoute} from "@tanstack/react-router"
import { queryClient } from '@/integrations/tanstack-query/root-provider'
import { destinationDetailsQuery } from "@/service/destination-service"
import { useSuspenseQuery } from "@tanstack/react-query"
import { DestinationDetailsCard } from "./-components/destination-details-card"


export const Route = createFileRoute('/_guestLayout/destinations/$destinationId')({
  loader: ({params}) => { queryClient.ensureQueryData(destinationDetailsQuery(params.destinationId)) },
  component: RouteComponent,
  staticData: {
    bread: {
      title: "Destination details"
    }
  }
})

function RouteComponent() {
  const { destinationId } = Route.useParams()
  const { data: destination } = useSuspenseQuery(destinationDetailsQuery(destinationId))

  return( 
    <>
      <div className="flex flex-col w-full min-h-screen dark:bg-slate-950">
        <div className="container mx-auto py-6 w-full">
          <div className="flex flex-wrap -mt-2">
            <div className="flex-1 w-full p-6">
              <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300">
                <DestinationDetailsCard destination={destination} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}