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
    validators: {onChange: schema},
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
      <Card className="p-6 flex flex-col h-full w-full dark:bg-gray-900">
        <CardHeader>
          <CardTitle className="text-center text-2xl font-bold text-blue-600">
            Aggiorna Itinerario
          </CardTitle>
          <CardDescription className="text-center">
            Modifica i campi dell'itinerario
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-7">

          <div>
            <form.AppField name="name_itinerary">
              {(field) => <field.TextField placeholder="Nome itinerario" />}
            </form.AppField>
          </div>
<div>
  <h3 className="font-semibold mb-2">Crociera</h3>

  {/* Lista crociere */}
  {itinerary.cruises && itinerary.cruises.length > 0 && (
    <ul className="space-y-1 mb-2">
      {itinerary.cruises.map((c: any) => (
        <li key={c.id} className="flex justify-between items-center">
          <span>{c.name_cruise}</span>
          <Link
            to={`/admin/cruises/update/$updateCruiseId`}
            params={{ updateCruiseId: c.id }}
            className="text-white bg-blue-600 px-3 py-1 rounded hover:bg-blue-700"
          >
            Aggiorna
          </Link>
        </li>
      ))}
    </ul>
  )}

  <Link
    to="/admin/cruises/create"
    className="text-white bg-blue-600 px-3 py-1 rounded hover:bg-blue-700"
  >
    Aggiungi Crociera
  </Link>
</div>

        <div className="mt-4">
          <h3 className="font-semibold mb-2">Destinazioni</h3>

          {/* Lista destinazioni */}
          {itinerary.destinations && itinerary.destinations.length > 0 && (
            <ul className="space-y-1 mb-2">
              {itinerary.destinations.map((d: any) => (
                <li key={d.id} className="flex justify-between items-center">
                  <span>{d.name_destination}</span>
                  <Link
                    to={`/admin/destinations/update/$updateDestinationId`}
                    params={{ updateDestinationId: d.id }}
                    className="text-white bg-blue-600 px-3 py-1 rounded hover:bg-blue-700"
                  >
                    Aggiorna
                  </Link>
                </li>
              ))}
            </ul>
          )}
          <Link
            to="/admin/destinations/create"
            className="text-white bg-blue-600 px-3 py-1 rounded hover:bg-blue-700"
          >
            Aggiungi Destinazione
          </Link>
        </div>
        </CardContent>
        <CardFooter className="flex-col gap-2">
          <form.AppForm>
            <form.SubscribeButton
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
              label="Aggiorna Itinerario"
            />
          </form.AppForm>
        </CardFooter>
      </Card>
    </form>
  )
}
