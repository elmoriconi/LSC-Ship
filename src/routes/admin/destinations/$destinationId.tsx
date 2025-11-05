import { destinationDetailQuery } from '@/service/destination-admin'
import { useQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export const Route = createFileRoute('/admin/destinations/$destinationId')({
  loader: async ({ params, context }) => {
    const { destinationId } = params
    const query = destinationDetailQuery(destinationId)
    await context.queryClient.ensureQueryData(query)
    return { destinationId }
  },
  component: RouteComponent,
    staticData: {
      bread: {
        title: "Destination Details"
      } 
    }
})

function RouteComponent() {
  const { destinationId } = Route.useLoaderData()
  const { data, isLoading, error } = useQuery(destinationDetailQuery(destinationId))

  if (isLoading) return <div className="text-center mt-20 text-gray-500 text-xl">Loading...</div>
  if (error) return <div className="text-center mt-20 text-red-500 text-xl">Error loading data: {(error as Error).message}</div>

  return (
    <div className="p-8 flex flex-col h-full w-full dark:bg-gradient-to-br dark:from-gray-900 dark:to-[#1b2a41]">
      <Card className="max-w-5xl mx-auto shadow-2xl border border-gray-200 dark:border-gray-700 rounded-2xl overflow-hidden transition-transform hover:scale-[1.01] hover:shadow-2xl">
        <CardHeader className="bg-gradient-to-r from-blue-300 via-indigo-400 to-blue-600 text-white p-8">
          <CardTitle className="text-center text-5xl font-extrabold tracking-wide drop-shadow-lg">
            {data.name_destination}
          </CardTitle>
        </CardHeader>

        <CardContent className="flex flex-col gap-8 text-gray-700 dark:text-gray-200">
          
          {/* Sezione immagine + descrizione */}
          <div className="flex flex-row items-stretch justify-between gap-10 px-8 pb-8 border-b border-gray-200">
            
            {/* Immagine a sinistra */}
            <div className="w-1/2 flex items-center justify-center">
              <img
                loading="lazy"
                className="w-full h-full max-h-[400px] object-cover rounded-2xl object-center shadow-md"
                alt={data.name_destination}
                src={data.img_url ?? '/placeholder.png'}
                onError={(e) => {
                  e.currentTarget.src = '/placeholder.png'
                  e.currentTarget.onerror = null
                }}
              />
            </div>

            {/* Descrizione a destra */}
            <div className="w-fit flex flex-col">
              <p className="text-xl leading-relaxed">
                <strong className="text-[#1b2a41] dark:text-gray-100 text-2xl">Description:</strong>
                {data.description}
              </p>
              <CardDescription className='ml-2 space-y-15 w-full py-11'>
                <p className="text-xl">
                  Type:
                  <strong className="text-[#1b2a41] dark:text-gray-100 text-xl ml-3">{data.type_destination}</strong>
                </p>
                <p className="text-xl">
                  Continent:
                  <strong className="text-[#1b2a41] dark:text-gray-100 text-xl ml-3">{data.continent}</strong>
                </p>
                <p className="text-xl">
                  ID:
                  <strong className="text-[#1b2a41] dark:text-gray-100 text-xl ml-3">{data.id}</strong>
                </p>
              </CardDescription>
            </div>
          </div>

          {/* Luoghi della destinazione */}
          <div className="mt-12 px-8">
            <strong className="text-[#1b2a41] dark:text-gray-100 text-2xl">
              Places:
            </strong>

            <div className="mt-6 overflow-x-auto">
              <ul className="flex flex-row gap-8 pb-6 text-gray-700 dark:text-gray-300">
                
                {data.places.length > 0 ? data.places.map((place: any, index: number) => (
                  <li
                    key={index}
                    className="flex-shrink-0 w-[300px] flex flex-col gap-3 items-center"
                  >
                    <span className="font-semibold text-xl text-center">
                      {place.name_place}
                    </span>
                    <img
                      loading="lazy"
                      className="w-[300px] h-[220px] rounded-xl object-cover shadow-lg"
                      alt={place.name_place}
                      src={place.img_url ?? '/placeholder.png'}
                      onError={(e) => {
                        console.log(place.img_url)
                        e.currentTarget.src = '/placeholder.png'
                        e.currentTarget.onerror = null
                      }}
                    />
                  </li>
                ))
              : <p className='italic text-lg opacity-80'>No places yet.</p>}
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

