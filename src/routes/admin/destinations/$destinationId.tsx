import { destinationDetailQuery } from '@/service/destination-admin'
import { useQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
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

  if (isLoading) return <div className="text-center mt-20 text-gray-500">Caricamento...</div>
  if (error) return <div className="text-center mt-20 text-red-500">Errore nel caricamento: {(error as Error).message}</div>

  return (
    <div className="p-6 flex flex-col h-full w-full dark:bg-gray-900">
      <Card className="max-w-3xl mx-auto bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 transition-all hover:scale-[1.01] hover:shadow-2xl">
        
        <CardHeader className="border-b border-gray-200 dark:border-gray-700 pb-4">
          <CardTitle className="text-center text-3xl font-extrabold text-blue-600 dark:text-blue-400">
            {data.name_destination}
          </CardTitle>
          <CardDescription className="text-center text-gray-600 dark:text-gray-300 mt-1">
            {data.type_destination}
          </CardDescription>
        </CardHeader>

        <CardContent className="flex flex-col gap-4 mt-4 text-gray-700 dark:text-gray-200">
          <p className="text-lg">
            <strong className="text-gray-800 dark:text-gray-100">Continente:</strong> {data.continent}
          </p>

          <div>
            <strong className="text-gray-800 dark:text-gray-100 text-lg">Luoghi della destinazione:</strong>
            <ul className="list-disc list-inside mt-2 space-y-1 text-gray-600 dark:text-gray-300">
              {data.places.map((place: any, index: number) => (
                <li key={index} className="pl-2">{place.name_place}</li>
              ))}
            </ul>
          </div>
        </CardContent>

        <CardFooter className="border-t border-gray-200 dark:border-gray-700 pt-4">
          <p className="text-center w-full text-sm text-gray-500 dark:text-gray-400">
            ID Destinazione: {data.id}
          </p>
        </CardFooter>
      </Card>
    </div>
  )
}
