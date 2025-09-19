import { createFileRoute, Link, useNavigate } from '@tanstack/react-router'
import { queryClient } from '@/integrations/tanstack-query/root-provider'
import {
  itineraryDetailQuery,
  updateItineraryMutationOptions,
} from '@/service/itinerary-admin'
import { useMutation, useSuspenseQuery } from '@tanstack/react-query'
import { useAppForm } from "@/hooks/form"
import { z } from "zod"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { toast } from "sonner"

export const Route = createFileRoute('/admin/itineraries/update/$updateItineraryId')({
  loader: async ({ params, context }) => {
    const { updateItineraryId } = params
    await context.queryClient.ensureQueryData(itineraryDetailQuery(updateItineraryId))
    return { updateItineraryId }
  },
  component: RouteComponent,
      staticData: {
    bread: {
      title: "Itinerary update"
    } }
})

export function RouteComponent() {
  const navigate = useNavigate()
  const { updateItineraryId } = Route.useLoaderData()
  const { data: itinerary } = useSuspenseQuery(itineraryDetailQuery(updateItineraryId))
  const mutation = useMutation(updateItineraryMutationOptions())

  const schema = z.object({
    name_itinerary: z.string().min(1, "Nome obbligatorio"),
  })

  const form = useAppForm({
    defaultValues: {
      name_itinerary: itinerary.name_itinerary ?? "",
    },
    validators: { onChange: schema },
    onSubmit: async ({ value }) => {
      mutation.mutate(
        { itinerary_id: updateItineraryId, data: value },
        {
          onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['itineraries', updateItineraryId] })
            toast.success("Itinerario aggiornato con successo!")
            setTimeout(() => navigate({ to: "/admin/itineraries" }), 2000)
          },
          onError: (err: any) => {
            toast.error(err?.message ?? "Errore durante aggiornamento")
          }
        }
      )
    },
  })

  return (
    <form
      className="p-6 flex flex-col h-full w-full dark:bg-gray-900"
      onSubmit={(e) => {
        e.preventDefault()
        e.stopPropagation()
        form.handleSubmit()
      }}
    >
      <Card className="p-6 flex flex-col h-full w-full bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 transition-all hover:scale-[1.01] hover:shadow-2xl">
        
        <CardHeader className="border-b border-gray-200 dark:border-gray-700 pb-4">
          <CardTitle className="text-center text-3xl font-extrabold text-blue-600 dark:text-blue-400">
            Aggiorna Itinerario
          </CardTitle>
          <CardDescription className="text-center text-gray-600 dark:text-gray-300 mt-1">
            Modifica i campi dell'itinerario
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6 mt-4">
          <form.AppField name="name_itinerary">
            {(field) => (
              <div className="flex flex-col">
                <field.TextField placeholder="Nome itinerario" label="Nome Itinerario" />
              </div>
            )}
          </form.AppField>

          <div>
            <h3 className="font-semibold mb-2">Crociera</h3>
            {itinerary.cruises && itinerary.cruises.length > 0 && (
              <ul className="space-y-2 mb-2">
                {itinerary.cruises.map((c: any) => (
                  <li key={c.id} className="flex justify-between items-center hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md px-3 py-2 transition-colors">
                    <span>{c.name_cruise}</span>
                    <Link
                      to={`/admin/cruises/update/$updateCruiseId`}
                      params={{ updateCruiseId: c.id }}
                      className="text-white bg-blue-600 px-3 py-1 rounded hover:bg-blue-700 transition"
                    >
                      Aggiorna
                    </Link>
                  </li>
                ))}
              </ul>
            )}
            <Link
              to="/admin/cruises/create"
              className="text-white bg-blue-600 px-3 py-1 rounded hover:bg-blue-700 transition"
            >
              Aggiungi Crociera
            </Link>
          </div>

          <div>
            <h3 className="font-semibold mb-2">Destinazioni</h3>
            {itinerary.destinations && itinerary.destinations.length > 0 && (
              <ul className="space-y-2 mb-2">
                {itinerary.destinations.map((d: any) => (
                  <li key={d.id} className="flex justify-between items-center hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md px-3 py-2 transition-colors">
                    <span>{d.name_destination}</span>
                    <Link
                      to={`/admin/destinations/update/$updateDestinationId`}
                      params={{ updateDestinationId: d.id }}
                      className="text-white bg-blue-600 px-3 py-1 rounded hover:bg-blue-700 transition"
                    >
                      Aggiorna
                    </Link>
                  </li>
                ))}
              </ul>
            )}
            <Link
              to="/admin/destinations/create"
              className="text-white bg-blue-600 px-3 py-1 rounded hover:bg-blue-700 transition"
            >
              Aggiungi Destinazione
            </Link>
          </div>
        </CardContent>

        <CardFooter className="flex flex-col gap-3 mt-4">
          <form.AppForm>
            <form.SubscribeButton
              label="Aggiorna Itinerario"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg shadow hover:bg-blue-700 transition disabled:opacity-50"
            />
          </form.AppForm>
        </CardFooter>

      </Card>
    </form>
  )
}
