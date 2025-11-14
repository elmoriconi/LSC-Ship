import { createFileRoute, Link } from '@tanstack/react-router'
import { itineraryDetailQuery } from '@/service/itinerary-admin'
import { useQuery } from '@tanstack/react-query'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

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
        title: "Itinerary Details"
      } 
    }
})

function RouteComponent() {
  const { itineraryId } = Route.useLoaderData()
  const { data, isLoading, error } = useQuery(itineraryDetailQuery(itineraryId))

  if (isLoading) return <div className="text-center py-10 text-lg animate-pulse">Loading...</div>
  if (error) return <div className="text-center py-10 text-red-500 font-semibold">Error loading data: {(error as Error).message}</div>

  return (
    <div className="p-8 flex flex-col h-full w-full dark:bg-gradient-to-br dark:from-gray-900 dark:to-gray-800">
      <Card className="max-w-5xl mx-auto shadow-2xl border border-gray-200 dark:border-gray-700 rounded-2xl overflow-hidden transition-transform hover:scale-[1.01] hover:shadow-2xl">
        <CardHeader className="bg-gradient-to-r from-blue-300 via-indigo-400 to-blue-600 text-white p-8">
          <CardTitle className="text-center text-5xl font-extrabold tracking-wide drop-shadow-lg">
            {data.name_itinerary}
          </CardTitle>
          <CardDescription className="text-center text-lg mt-2 text-white font-bold">
            Status:{/*
            */}<span
              className={`px-3 py-1 rounded-full ml-3 text-sm font-semibold ${
                data.is_enabled
                  ? "bg-green-300 text-green-800"
                  : "bg-red-300 text-red-800"
              }`}
            >
              {data.is_enabled ? "Active" : "Inactive"}
            </span>
          </CardDescription>
        </CardHeader>

        {/* CONTENUTO */}
        <CardContent className="p-8 text-gray-700 dark:text-gray-200 space-y-10">
          
          {/* CROCIERE ASSOCIATE */}
          <section>
            <h2 className="text-xl font-bold text-blue-600 dark:text-blue-400 border-b border-gray-300 dark:border-gray-700 pb-2 mb-4">
              Associated Cruises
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
                      Type: {cruise.type_cruise}
                    </p>
                    <p className="text-sm mt-1">
                      <strong>Dates:</strong>{" "}
                      {new Date(cruise.date_start).toLocaleDateString()} →{" "}
                      {new Date(cruise.date_end).toLocaleDateString()}
                    </p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-500 dark:text-gray-400 italic">
                No cruises follow this itinerary
              </p>
            )}
          </section>

          {/* DESTINAZIONI */}
          <section>
            <h2 className="text-xl font-bold text-blue-600 dark:text-blue-400 border-b border-gray-300 dark:border-gray-700 pb-2 mb-4">
              Destinations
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
                No destinations yet in this itinerary
              </p>
            )}
          </section>
        </CardContent>

        {/* FOOTER */}
        <CardFooter className="bg-gray-100 dark:bg-gray-900 text-center p-6">
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            ID: <span className="font-semibold">{data.id}</span>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}