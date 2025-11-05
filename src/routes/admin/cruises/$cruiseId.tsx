import { cruiseDetailQuery } from '@/service/cruise-admin-service';
import { useQuery } from '@tanstack/react-query';
import { createFileRoute, Link } from '@tanstack/react-router'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { StarIcon } from 'lucide-react';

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
  const { data, isLoading, error } = useQuery(cruiseDetailQuery(cruiseId))

  if (isLoading)
    return (
      <div className="text-center py-10 text-2xl animate-pulse text-gray-500">
        Loading...
      </div>
    )
  if (error)
    return (
      <div className="text-center py-10 text-red-500 text-2xl font-semibold">
        Error loading data: {(error as Error).message}
      </div>
    )

  return (
    <div className="p-8 flex flex-col h-full w-full dark:bg-gradient-to-br dark:from-gray-900 dark:to-gray-800">
      <Card className="max-w-5xl mx-auto shadow-2xl border border-gray-200 dark:border-gray-700 rounded-2xl overflow-hidden transition-transform hover:scale-[1.01] hover:shadow-2xl">
        <CardHeader className="bg-gradient-to-r from-blue-300 via-indigo-400 to-blue-600 text-white p-8">
          <CardTitle className="text-center text-5xl font-extrabold tracking-wide drop-shadow-lg">
            {data.name_cruise}
          </CardTitle>
          <CardDescription className="text-center text-2xl text-white font-semibold mt-2">
            {data.type_cruise}
          </CardDescription>
        </CardHeader>

        <CardContent className="flex flex-col gap-8 p-8 pt-2.5 text-gray-700 dark:text-gray-200">
          
          {/* Immagine principale della crociera */}
          <div className="w-full px-0 flex justify-center border-b border-gray-200 pb-8">
            <img
              src= {data.img_url ?? "/placeholder.png" }
              alt={data.name_cruise}
              className="w-max min-w-130 max-h-80 object-cover rounded-2xl shadow-md"
              loading="lazy"
              onError={(e) => {
                e.currentTarget.src = "/placeholder.png"
                e.currentTarget.onerror = null
              }}
            />
          </div>

          {/* Dati principali */}
          <div className="grid grid-cols-2 gap-6 text-xl leading-relaxed">
            <p>
              <strong className="text-2xl text-gray-900 dark:text-gray-100">Dates:</strong>{" "}
              {new Date(data.date_start).toLocaleDateString()} –{" "}
              {new Date(data.date_end).toLocaleDateString()}
            </p>

            <p>
              <strong className="text-2xl text-gray-900 dark:text-gray-100">Ship:</strong>{" "}
              <Link
                to={`/admin/ships/$shipId`}
                params={{ shipId: data.ship.id }}
                className="text-blue-600 dark:text-blue-400 hover:underline hover:font-semibold transition-colors inline-flex items-center"
              >
                {data.ship.name_ship} ({data.ship.gradoconf}<StarIcon size={20} />)
              </Link>
            </p>

            <p className="col-span-2">
              <strong className="text-2xl text-gray-900 dark:text-gray-100">Itinerary:</strong>{" "}
              <Link
                to={`/admin/itineraries/$itineraryId`}
                params={{ itineraryId: data.itinerary_id }}
                className="text-blue-600 dark:text-blue-400 hover:underline hover:font-semibold transition-colors"
              >
                {data.itinerary_name}
              </Link>
            </p>
          </div>
          <div className="mt-5">
            <strong className="text-3xl text-gray-900 dark:text-gray-100 block mb-6">
              Destinations:
            </strong>

            <div className="overflow-x-auto pb-4 w-180">
              <ul className="flex flex-row gap-8 text-gray-700 dark:text-gray-300">
                {data.destination_associations.map((dest: any) => (
                  <li
                    key={dest.id}
                    className="flex-shrink-0 w-[300px] flex flex-col items-center gap-0 py-0 px-0  bg-gray-50 dark:bg-gray-800 rounded-2xl shadow-md p-4 hover:shadow-lg transition-all"
                  >
                    <img
                      src= {dest.destination.img_url ?? "/destination_placeholder.png" }
                      alt={dest.destination.name_destination}
                      className="w-full h-[180px] rounded-xl object-cover  shadow-sm"
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.src = "/placeholder.png"
                        e.currentTarget.onerror = null
                      }}
                    />
                    <div className="mt-4 flex flex-col gap-4 mb-7 px-1">
                    <Link
                      to={`/admin/destinations/$destinationId`}
                      params={{ destinationId: dest.destination.id }}
                      className="text-blue-600 dark:text-blue-400 text-xl font-semibold hover:underline text-center"
                    >
                      {dest.destination.name_destination}
                    </Link>
                    <p className="text-lg text-center opacity-80 italic">
                      {dest.destination.continent}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400 text-center">
                      {new Date(dest.departure).toLocaleString()} → {new Date(dest.arrive).toLocaleString()}
                    </p></div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Info aggiuntive */}
          <div className="grid grid-cols-2 gap-6 mt-8 text-xl">
            <p>
              <strong className="text-2xl">Created:</strong>{" "}
              {new Date(data.created_at).toLocaleDateString()}
            </p>
            <p>
              <strong className="text-2xl">Updated:</strong>{" "}
              {new Date(data.updated_at).toLocaleDateString()}
            </p>
            <p className="col-span-2">
              <strong className="text-2xl">Status:</strong>{" "}
              <span
                className={
                  data.is_enabled
                    ? "text-green-600 font-semibold"
                    : "text-red-600 font-semibold"
                }
              >
                {data.is_enabled ? "Active" : "Inactive"}
              </span>
            </p>
          </div>
        </CardContent>

        <CardFooter className="bg-gray-100 dark:bg-gray-900 text-center p-6">
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            ID: <span className="font-semibold">{data.id}</span>
          </p>
        </CardFooter>
      </Card>
    </div>
  )
}