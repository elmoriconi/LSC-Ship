import { cruiseDetailQuery } from '@/service/cruise-admin-service';
import { useQuery } from '@tanstack/react-query';
import { createFileRoute, Link } from '@tanstack/react-router'

export type DetailCruise = { 
  id: string
  name_cruise: string
  type_cruise: string
  date_start: string 
  date_end: string
  created_at: string
  updated_at: string
  ship : {
    id: string
    name_ship: string
    gradoconf: number
  }
  itinerary_id : string
  itinerary_name: string
  destination_associations: {
    id: string
    departure: string
    arrive: string
    destination: {
      id: string
      name_destination: string
      continent: string
    }
  }[]
  is_enabled: boolean
}

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export const Route = createFileRoute('/admin/cruises/$cruiseId')({
  loader: async ({ params, context }) => {
    const { cruiseId } = params
    const query = cruiseDetailQuery(cruiseId)
    await context.queryClient.ensureQueryData(query)

    return { cruiseId }
  },

  component: RouteComponent,
    staticData: {
    bread: {
      title: "Cruise details"
    } }
})

function RouteComponent() {
  const { cruiseId } = Route.useLoaderData()
  const { data, isLoading, error } = useQuery(cruiseDetailQuery(cruiseId));

  if (isLoading) return <div className="text-center py-10 text-lg animate-pulse">Caricamento...</div>;
  if (error) return <div className="text-center py-10 text-red-500 font-semibold">Errore nel caricamento: {(error as Error).message}</div>;

  return (
    <div className="p-6 flex flex-col h-full w-full dark:bg-gradient-to-br dark:from-gray-900 dark:to-gray-800">
      <Card className="max-w-4xl mx-auto shadow-xl border border-gray-200 dark:border-gray-700 rounded-2xl overflow-hidden transition-transform hover:scale-[1.01] hover:shadow-2xl">
        
        <CardHeader className="bg-gradient-to-r from-blue-100 to-indigo-400 text-white p-6">
          <CardTitle className="text-center text-3xl font-extrabold tracking-wide drop-shadow-lg">
            {data.name_cruise}
          </CardTitle>
          <CardDescription className="text-center text-lg opacity-90">
            {data.type_cruise}
          </CardDescription>
        </CardHeader>

        <CardContent className="flex flex-col gap-4 p-6 text-gray-700 dark:text-gray-200">
          <p className="text-lg">
            <strong>Durata:</strong> {new Date(data.date_start).toLocaleDateString()} – {new Date(data.date_end).toLocaleDateString()}
          </p>

          <p className="text-lg">
            <strong>Nave:</strong>{" "}
            <Link 
              to={`/admin/ships/$shipId`} 
              params={{ shipId: data.ship.id }}
              className="text-blue-600 dark:text-blue-400 hover:underline hover:font-semibold transition-colors"
            >
              {data.ship.name_ship} ({data.ship.gradoconf}⭐)
            </Link>
          </p>

          <p className="text-lg">
            <strong>Itinerario:</strong>{" "}
            <Link 
              to={`/admin/itineraries/$itineraryId`} 
              params={{ itineraryId: data.itinerary_id }} 
              className="text-blue-600 dark:text-blue-400 hover:underline hover:font-semibold transition-colors"
            >
              {data.itinerary_name}
            </Link>
          </p>

          <div>
            <strong className="text-lg">Destinazioni:</strong>
            <ul className="list-disc list-inside mt-2 space-y-2">
              {data.destination_associations.map((dest: any) => (
                <li 
                  key={dest.id} 
                  className="hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md px-3 py-2 transition-colors"
                >
                  <Link
                    to={`/admin/destinations/$destinationId`}
                    params={{ destinationId: dest.destination.id }}
                    className="text-blue-600 dark:text-blue-400 hover:underline font-medium"
                  >
                    {dest.destination.name_destination}
                  </Link>{" "}
                  <span className="italic text-sm opacity-80">
                    ({dest.destination.continent})
                  </span>{" "}
                  – <span className="text-sm">{new Date(dest.departure).toLocaleString()} → {new Date(dest.arrive).toLocaleString()}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-3 mt-4">
            <p><strong>Creato il:</strong> {new Date(data.created_at).toLocaleDateString()}</p>
            <p><strong>Aggiornato il:</strong> {new Date(data.updated_at).toLocaleDateString()}</p>
            <p className="col-span-2">
              <strong>Stato:</strong>{" "}
              <span className={data.is_enabled ? "text-green-600 font-semibold" : "text-red-600 font-semibold"}>
                {data.is_enabled ? "Attiva" : "Disattivata"}
              </span>
            </p>
          </div>
        </CardContent>

        <CardFooter className="bg-gray-50 dark:bg-gray-900 text-center p-4">
          <p className="w-full text-sm text-gray-500 dark:text-gray-400">ID Crociera: {data.id}</p>
        </CardFooter>
      </Card>
    </div>
  )
}

