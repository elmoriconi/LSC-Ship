import { Card,  CardHeader,  CardTitle,  CardContent } from '@/components/ui/card'
import { queryClient } from '@/integrations/tanstack-query/root-provider'
import { itineraryDetailsQuery } from '@/service/itinerary-service'
import { useQuery } from '@tanstack/react-query'
import { createFileRoute, Link } from '@tanstack/react-router'
import { DestinationsCollapsiblePLaces } from './-component/destinationPlaces'

export const Route = createFileRoute('/customers/itineraries/$itineraryId')({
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
  }[],
  destinations: {
    id: string,
    name_destination: string,
    continent: string,
    is_enabled : boolean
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
    <Card className="max-w-4xl mx-auto bg-gradient-to-br from-white via-slate-100 to-white p-6 rounded-2xl shadow-md hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 border border-gray-200 dark:border-gray-700">
      <CardHeader>
        <CardTitle className="font-extrabold text-[#1b2a41] text-2xl mb-2">
          {data.name_itinerary}
        </CardTitle>
        <p className="text-sm text-gray-500">
          Stato: {data.is_enabled ? "Attivo" : "Inattivo"}
        </p>
      </CardHeader>

      <CardContent className="space-y-4 text-[#344767] font-semibold">
        <div>
          <strong className="text-lg">Crociere associate:</strong>
          <ul className="list-disc list-inside mt-2 space-y-2">
            {data?.cruises?.length ? (
              data.cruises.map((cruise: any) => (
                <li key={cruise.id} className="hover:bg-gray-200 dark:hover:bg-gray-800 rounded-md px-3 py-2 transition-colors flex justify-between items-center" >
                  <div>
                    <Link
                      to={"/cruises/$cruiseId" as any} // as any perché fuori namespace customer
                      //@ts-ignore
                      params={{ cruiseId: cruise.id }}
                      className="text-blue-600 dark:text-blue-400 hover:underline font-medium">
                      {cruise.name_cruise}
                    </Link>
                    <span className="italic text-sm opacity-80 ml-2">
                      ({cruise.type_cruise})
                    </span>
                  </div>
                  <span className="text-sm">
                    {new Date(cruise.date_start).toLocaleDateString()} →{" "}
                    {new Date(cruise.date_end).toLocaleDateString()}
                  </span>
                </li>
              ))
            ) : (
              <li className="text-gray-500 italic">Nessuna crociera associata</li>
            )}
          </ul>
        </div>

      <div>
        <strong className="text-lg mb-2 block">Destinazioni:</strong>
        <ul className="mt-2 space-y-4">
          {data?.destinations?.length ? (
            data.destinations.map((dest: any) => (
              <li
                key={dest.id}
                className=" rounded-md px-3 py-3 transition-colors">
                <DestinationsCollapsiblePLaces
                  id={dest.id}
                  name={dest.name_destination}
                  type={dest.type_destination}
                  continent={dest.continent}
                />
              </li>
            ))
          ) : (
            <li className="text-gray-500 italic">Nessuna destinazione disponibile</li>
          )}
        </ul>
      </div>

      </CardContent>
    </Card>
  );
}


