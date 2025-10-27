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
  <div className="p-6 flex flex-col h-full w-full dark:bg-gradient-to-br dark:from-gray-900 dark:to-gray-800 space-y-6">
    <Card className="max-w-6xl mx-auto shadow-xl border border-gray-200 dark:border-gray-700 rounded-2xl overflow-hidden transition-transform hover:scale-[1.01] hover:shadow-2xl">

      {/* HEADER */}
      <CardHeader className="bg-gradient-to-r from-blue-100 to-indigo-400 text-white p-8">
        <CardTitle className="text-center text-3xl font-extrabold tracking-wide drop-shadow-lg">
          {data.name_itinerary}
        </CardTitle>
        <CardDescription className="text-center text-lg opacity-90 mt-2">
          Stato:{" "}
          <span
            className={`px-3 py-1 rounded-full text-sm font-semibold ${
              data.is_enabled
                ? "bg-green-100 text-green-800"
                : "bg-red-100 text-red-800"
            }`}
          >
            {data.is_enabled ? "Attivo" : "Inattivo"}
          </span>
        </CardDescription>
      </CardHeader>

      {/* CONTENUTO */}
      <CardContent className="p-8 text-gray-700 dark:text-gray-200 space-y-10">
        
        {/* CROCIERE ASSOCIATE */}
        <section>
          <h2 className="text-xl font-bold text-blue-600 dark:text-blue-400 border-b border-gray-300 dark:border-gray-700 pb-2 mb-4">
            Crociere associate
          </h2>
          {data.cruises.length > 0 ? (
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {data.cruises.map((cruise: any) => (
                <li
                  key={cruise.id}
                  className="p-4 border border-gray-200 dark:border-gray-700 rounded-xl shadow-sm hover:bg-gray-50 dark:hover:bg-gray-800 transition-all"
                >
                  <Link to={`/admin/cruises/$cruiseId`} params={{ cruiseId: cruise.id }}
                    className="text-blue-600 dark:text-blue-400 hover:underline font-semibold text-lg"
                  >
                    {cruise.name_cruise}
                  </Link>
                  <p className="text-sm italic opacity-80 mt-1">
                    Tipo: {cruise.type_cruise}
                  </p>
                  <p className="text-sm mt-1">
                    <strong>Periodo:</strong>{" "}
                    {new Date(cruise.date_start).toLocaleDateString()} →{" "}
                    {new Date(cruise.date_end).toLocaleDateString()}
                  </p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-500 dark:text-gray-400 italic">
              Nessuna crociera associata
            </p>
          )}
        </section>

        {/* DESTINAZIONI */}
        <section>
          <h2 className="text-xl font-bold text-blue-600 dark:text-blue-400 border-b border-gray-300 dark:border-gray-700 pb-2 mb-4">
            Destinazioni
          </h2>
          {data.destinations.length > 0 ? (
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {data.destinations.map((dest: any) => (
                <li
                  key={dest.id}
                  className="p-4 border border-gray-200 dark:border-gray-700 rounded-xl shadow-sm hover:bg-gray-50 dark:hover:bg-gray-800 transition-all"
                >
                  <Link to={`/admin/destinations/$destinationId`} params={{ destinationId: dest.id }}
                    className="text-blue-600 dark:text-blue-400 hover:underline font-semibold text-lg"
                  >
                    {dest.name_destination}
                  </Link>
                  <p className="text-sm italic opacity-80 mt-1">
                    ({dest.continent})
                  </p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-500 dark:text-gray-400 italic">
              Nessuna destinazione associata
            </p>
          )}
        </section>
      </CardContent>

      {/* FOOTER */}
      <CardFooter className="bg-gray-50 dark:bg-gray-900 text-center p-4">
        <p className="w-full text-sm text-gray-500 dark:text-gray-400">
          ID Itinerario: {data.id}
        </p>
      </CardFooter>
    </Card>
  </div>
);

}
