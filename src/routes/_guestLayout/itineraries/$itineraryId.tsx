import { queryClient } from '@/integrations/tanstack-query/root-provider'
import { itineraryDetailsQuery } from '@/service/itinerary-service'
import { useQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { ItineraryDetailsCard } from './-component/itinerary-details-card'

export const Route = createFileRoute('/_guestLayout/itineraries/$itineraryId')({
  loader: ({params}) => queryClient.ensureQueryData(itineraryDetailsQuery(params.itineraryId)),
  component: RouteComponent,
  staticData: {
    bread: {
      title: "Itinerary details"
    }
  }
})

export type DetailItinerary = { 
  id: string
  name_itinerary: string
  is_enabled: boolean
  cruises: {
    id: string,
    name_cruise: string,
    type_cruise: string,
    date_start: string,
    date_end: string,
    img_url: string
  }[],
  destinations: {
    id: string,
    name_destination: string,
    continent: string,
    img_url: string,
    type_destination: "Divertente" | "Romantica"
  }[]
}

function RouteComponent() {
  const { itineraryId } = Route.useParams();
  const { data, isLoading, error } = useQuery(itineraryDetailsQuery(itineraryId));

  if (isLoading)
    return <div className="text-center py-10 text-lg animate-pulse">Caricamento...</div>;
  if (error)
    return (
      <div className="text-center py-10 text-red-500 font-semibold">
        Errore nel caricamento: {(error as Error).message}
      </div>
    );
  return (
    <div className="flex flex-col w-full min-h-screen dark:bg-slate-950">

      <div className='container-fluid py-4 w-full'>
        <div className='flex flex-wrap'>
          <div className='flex-none w-full items-center px-30 flex-1'>
            <ItineraryDetailsCard itinerary={data} />
          </div>
        </div>
      </div>
    </div>
  );
}


