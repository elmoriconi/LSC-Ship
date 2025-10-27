import { destinationDetailQuery } from '@/service/destination-admin'
import { useQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'

import {
  Card,
  CardContent,
  
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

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
      title: "Destination details"
    } }
})

function RouteComponent() {
  const { destinationId } = Route.useLoaderData()
  const { data, isLoading, error } = useQuery(destinationDetailQuery(destinationId))

  if (isLoading) return <div className="text-center mt-20 text-gray-500 text-xl">Caricamento...</div>
  if (error) return <div className="text-center mt-20 text-red-500 text-xl">Errore nel caricamento: {(error as Error).message}</div>

  return (
    <div className="p-6 flex flex-col h-full dark:bg-gray-900">
      <Card className="max-w-5xl mx-auto w-[75%] bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 transition-all hover:scale-[1.01] hover:shadow-2xl">
        
        {/* Titolo */}
        <CardHeader className="dark:border-gray-700 pb-6">
          <CardTitle className="text-center text-4xl font-extrabold text-blue-600 dark:text-blue-400">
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
                src={data.img_url ?? '/cruise_background.png'}
                onError={(e) => {
                  e.currentTarget.src = '/placeholder.png'
                  e.currentTarget.onerror = null
                }}
              />
            </div>

            {/* Descrizione a destra */}
            <div className="w-1/2 flex flex-col justify-between gap-6">
              <p className="text-xl leading-relaxed">
                <strong className="text-gray-800 dark:text-gray-100 text-2xl">Descrizione:</strong>{' '}
                {data.description}
              </p>
              <p className="text-xl">
                <strong className="text-gray-800 dark:text-gray-100 text-2xl">Tipo:</strong>{' '}
                {data.type_destination}
              </p>
              <p className="text-xl">
                <strong className="text-gray-800 dark:text-gray-100 text-2xl">Continente:</strong>{' '}
                {data.continent}
              </p>
              <p className="text-xl">
                <strong className="text-gray-800 dark:text-gray-100 text-2xl">ID:</strong>{' '}
                {data.id}
              </p>
            </div>
          </div>

          {/* Luoghi della destinazione */}
          <div className="mt-12 px-8">
            <strong className="text-gray-800 dark:text-gray-100 text-2xl">
              Luoghi della destinazione:
            </strong>

            <div className="mt-6 overflow-x-auto">
              <ul className="flex flex-row gap-8 pb-6 text-gray-700 dark:text-gray-300">
                {data.places.map((place: any, index: number) => (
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
                      src={place.img_url ?? '/cruise_background.png'}
                      onError={(e) => {
                        console.log(place.img_url)
                        e.currentTarget.src = '/placeholder.png'
                        e.currentTarget.onerror = null
                      }}
                    />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

