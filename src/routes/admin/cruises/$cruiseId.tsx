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
  itinerary : {
    id: string
    name_itinerary: string
  }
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
})

function RouteComponent() {
  const { cruiseId } = Route.useLoaderData()
  const { data, isLoading, error } = useQuery(cruiseDetailQuery(cruiseId));

  if (isLoading) return <div>Caricamento...</div>;
  if (error) return <div>Errore nel caricamento: {(error as Error).message}</div>;

  return (
    <div className="p-6 flex flex-col h-full w-full dark:bg-gray-900">
      <Card className="max-w-4xl mx-auto">
        <CardHeader>
          <CardTitle className="text-center text-2xl font-bold text-blue-600">{data.name_cruise}</CardTitle>
          <CardDescription className='text-center'>{data.type_cruise}</CardDescription>
        </CardHeader>

        <CardContent className="flex flex-col gap-3">
          <p>
            <strong>Durata:</strong> {new Date(data.date_start).toLocaleDateString()} - {new Date(data.date_end).toLocaleDateString()}
          </p>

          <p>
            <strong>Nave:</strong>{" "}
            <Link to={`/admin/ships/$shipId`} params={{shipId : data.ship.id}}className="text-blue-600 hover:underline">
              {data.ship.name_ship} ({data.ship.gradoconf}⭐)
            </Link>
          </p>

          <p>
            <strong>Itinerario:</strong>{" "}
            <Link to={`/admin/itineraries/$itineraryId`} params= {{itineraryId : data.itinerary.id}} className="text-blue-600 hover:underline">
              {data.itinerary.name_itinerary}
            </Link>
          </p>

          <div>
            <strong>Destinazioni:</strong>
            <ul className="list-disc list-inside">
              {data.destination_associations.map((dest : any) => (
                <li key={dest.id}>
                  <Link
                    to={`/admin/destinations/$destinationId`}
                    params={{ destinationId: dest.destination.id }}
                    className="text-blue-600 hover:underline">
                    {dest.destination.name_destination}
                  </Link>{" "}
                  ({dest.destination.continent}) - {new Date(dest.departure).toLocaleString()} → {new Date(dest.arrive).toLocaleString()}
                </li>
              ))}
            </ul>
          </div>

          <p><strong>Creato il:</strong> {new Date(data.created_at).toLocaleDateString()}</p>
          <p><strong>Aggiornato il:</strong> {new Date(data.updated_at).toLocaleDateString()}</p>
          <p><strong>Stato:</strong> {data.is_enabled ? "Attiva" : "Disattivata"}</p>
        </CardContent>

        <CardFooter>
          <p className="text-center w-full text-sm text-gray-500">ID Crociera: {data.id}</p>
        </CardFooter>
      </Card>
    </div>
  )
}
