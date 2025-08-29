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
})

function RouteComponent() {
  const { destinationId } = Route.useLoaderData()
  const { data, isLoading, error } = useQuery(destinationDetailQuery(destinationId))

  console.log(data)

  if (isLoading) return <div>Caricamento...</div>
  if (error) return <div>Errore nel caricamento: {(error as Error).message}</div>

  return (
    <div className="p-6 flex flex-col h-full w-full dark:bg-gray-900">
      <Card className="max-w-3xl mx-auto">
        <CardHeader>
          <CardTitle className="text-center text-2xl font-bold text-blue-600">
            {data.name_destination}
          </CardTitle>
          <CardDescription className="text-center">
            {data.type_destination}
          </CardDescription>
        </CardHeader>

        <CardContent className="flex flex-col gap-3">
          <p><strong>Continente:</strong> {data.continent}</p>

          <div>
            <strong>Luoghi della destinazione:</strong>
            <ul className="list-disc list-inside">
              {data.places.map((place: any, index: number) => (
                <li key={index}>{place.name_place}</li>
              ))}
            </ul>
          </div>
        </CardContent>

        <CardFooter>
          <p className="text-center w-full text-sm text-gray-500">
            ID Destinazione: {data.id}
          </p>
        </CardFooter>
      </Card>
    </div>
  )
}
