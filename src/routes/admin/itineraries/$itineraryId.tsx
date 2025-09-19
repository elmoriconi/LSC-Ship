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
      staticData: {
    bread: {
      title: "Itinerary details"
    } }
})

function RouteComponent() {
  const { itineraryId } = Route.useLoaderData()
  const { data, isLoading, error } = useQuery(itineraryDetailQuery(itineraryId))

  if (isLoading) return <div className="text-center py-10 text-lg animate-pulse">Caricamento...</div>
  if (error) return <div className="text-center py-10 text-red-500 font-semibold">Errore nel caricamento: {(error as Error).message}</div>

  return (
    <div className="p-6 flex flex-col h-full w-full dark:bg-gradient-to-br dark:from-gray-900 dark:to-gray-800">
      <Card className="max-w-4xl mx-auto shadow-xl border border-gray-200 dark:border-gray-700 rounded-2xl overflow-hidden transition-transform hover:scale-[1.01] hover:shadow-2xl">

        <CardHeader className="bg-gradient-to-r from-blue-100 to-indigo-400 text-white p-6">
          <CardTitle className="text-center text-3xl font-extrabold tracking-wide drop-shadow-lg">
            {data.name_itinerary}
          </CardTitle>
          <CardDescription className="text-center text-lg opacity-90">
            Stato: {data.is_enabled ? "Attivo" : "Inattivo"}
          </CardDescription>
        </CardHeader>

        <CardContent className="flex flex-col gap-4 p-6 text-gray-700 dark:text-gray-200">
          <div>
            <strong className="text-lg">Crociere associate:</strong>
            <ul className="list-disc list-inside mt-2 space-y-2">
              {data.cruises.map((cruise: any) => (
                <li key={cruise.id} className="hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md px-3 py-2 transition-colors">
                  <Link 
                    to={`/admin/cruises/$cruiseId`} 
                    params={{ cruiseId: cruise.id }} 
                    className="text-blue-600 dark:text-blue-400 hover:underline font-medium"
                  >
                    {cruise.name_cruise}
                  </Link>{" "}
                  <span className="italic text-sm opacity-80">
                    ({cruise.type_cruise})
                  </span>{" "}
                  – <span className="text-sm">{new Date(cruise.date_start).toLocaleDateString()} → {new Date(cruise.date_end).toLocaleDateString()}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <strong className="text-lg">Destinazioni:</strong>
            <ul className="list-disc list-inside mt-2 space-y-2">
              {data.destinations.map((dest: any) => (
                <li key={dest.id} className="hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md px-3 py-2 transition-colors">
                  <Link
                    to={`/admin/destinations/$destinationId`}
                    params={{ destinationId: dest.id }}
                    className="text-blue-600 dark:text-blue-400 hover:underline font-medium"
                  >
                    {dest.name_destination}
                  </Link>{" "}
                  <span className="italic text-sm opacity-80">
                    ({dest.continent})
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </CardContent>

        <CardFooter className="bg-gray-50 dark:bg-gray-900 text-center p-4">
          <p className="w-full text-sm text-gray-500 dark:text-gray-400">ID Itinerario: {data.id}</p>
        </CardFooter>
      </Card>
    </div>
  )
}
