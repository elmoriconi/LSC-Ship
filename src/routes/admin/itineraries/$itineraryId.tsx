import { createFileRoute, Link } from '@tanstack/react-router'
import { itineraryDetailQuery } from '@/service/itinerary-admin'
import { useQuery } from '@tanstack/react-query'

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
  }[]
}

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export const Route = createFileRoute('/admin/itineraries/$itineraryId')({
  loader: async ({ params, context }) => {
    const { itineraryId } = params
    const query = itineraryDetailQuery(itineraryId)
    await context.queryClient.ensureQueryData(query)

    return { itineraryId }
  },

  component: RouteComponent,
})

function RouteComponent() {
  const { itineraryId } = Route.useLoaderData()
  const { data, isLoading, error } = useQuery(itineraryDetailQuery(itineraryId))

  if (isLoading) return <div>Caricamento...</div>
  if (error) return <div>Errore nel caricamento: {(error as Error).message}</div>

  return (
    <div className="p-6 flex flex-col h-full w-full dark:bg-gray-900">
      <Card className="max-w-4xl mx-auto">
        <CardHeader>
          <CardTitle className="text-center text-2xl font-bold text-blue-600">
            {data.name_itinerary}
          </CardTitle>
        <CardDescription className="p-3 text-center">
          stato: {data.is_enabled ? "attivo" : "inattivo"}
        </CardDescription>

        </CardHeader>

        <CardContent className="flex flex-col gap-4">
          <div>
            <strong>Crociere associate:</strong>
            <ul className="list-disc list-inside">
              {data.cruises.map((cruise: any) => (
                <li key={cruise.id}>
                  <Link to={`/admin/cruises/$cruiseId`} params={{ cruiseId: cruise.id }} className="text-blue-600 hover:underline">
                    {cruise.name_cruise}
                  </Link>{" "}
                  ({cruise.type_cruise}) –{" "}
                  {new Date(cruise.date_start).toLocaleDateString()} →{" "}
                  {new Date(cruise.date_end).toLocaleDateString()}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <strong>Destinazioni:</strong>
            <ul className="list-disc list-inside">
              {data.destinations.map((dest: any) => (
                <li key={dest.id}>
                  <Link to={`/admin/destinations/$destinationId`} params={{ destinationId: dest.id }} className="text-blue-600 hover:underline">
                    {dest.name_destination}
                  </Link>{" "}
                  ({dest.continent})
                </li>
              ))}
            </ul>
          </div>
        </CardContent>

        <CardFooter>
          <p className="text-center w-full text-sm text-gray-500">
            ID Itinerario: {data.id}
          </p>
        </CardFooter>
      </Card>
    </div>
  )
}
