import { queryClient } from '@/integrations/tanstack-query/root-provider'
import { cruiseDetailQuery, updateCruiseMutationOptions } from '@/service/cruise-admin-service'
import { useMutation, useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { z } from "zod"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { useAppForm } from "@/hooks/form"
import { toast } from "sonner"
import { shipsQueryOptions } from '@/service/ship-admin'
import { itinerariesQueryOptions } from '@/service/itinerary-admin'

export const Route = createFileRoute('/admin/cruises/update/$updateCruiseId')({
  loader: async ({ params, context }) => {
    const { updateCruiseId } = params
    await context.queryClient.ensureQueryData(cruiseDetailQuery(updateCruiseId))
    return { updateCruiseId }
  },
  component: RouteComponent,
      staticData: {
    bread: {
      title: "Cruise update"
    } },
})

export function RouteComponent() {
  const navigate = useNavigate()
  const { updateCruiseId } = Route.useLoaderData()
  const { data: cruise } = useSuspenseQuery(cruiseDetailQuery(updateCruiseId))
  const mutation = useMutation(updateCruiseMutationOptions())
  const { data: ships } = useSuspenseQuery(shipsQueryOptions())
  const { data: iti } = useSuspenseQuery(itinerariesQueryOptions())

  const arrayShips = ships?.map((ship: any) => ({
    label: ship.name_ship,
    value: ship.id
  })) ?? []

  const arrayIti = iti?.map((itinerary: any) => ({
    label: itinerary.name_itinerary,
    value: itinerary.id
  })) ?? []

  const schema = z.object({
    name_cruise: z.string().min(1, "Nome obbligatorio"),
    date_start: z.string().min(1, "Data inizio obbligatoria"),
    date_end: z.string().min(1, "Data fine obbligatoria"),
    type_cruise: z.enum([
      "Per famiglia e bambini",
      "Luna di miele tradizionale",
      "Per famiglia",
      "Luna di miele alternativa"
    ]),
    ship_id: z.string().min(1, "ID nave obbligatorio"),
    itinerary_id: z.string().min(1, "ID itinerario obbligatorio")
  })

  const form = useAppForm({
    defaultValues: {
      name_cruise: cruise.name_cruise,
      date_start: cruise.date_start,
      date_end: cruise.date_end,
      type_cruise: cruise.type_cruise,
      ship_id: cruise.ship?.id ?? "",
      itinerary_id: cruise.itinerary_id ?? ""
    },
    validators: { onChange: schema },
    onSubmit: async ({ value }) => {
      mutation.mutate(
        { cruise_id: updateCruiseId, data: value },
        {
          onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['cruise', updateCruiseId] })
            toast.success("Crociera aggiornata con successo!")
            setTimeout(() => { navigate({ to: "/admin/cruises" }) }, 2000)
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
      className="p-6 flex flex-col h-full w-full"
      onSubmit={(e) => {
        e.preventDefault()
        e.stopPropagation()
        form.handleSubmit()
      }}
    >
      <Card className="p-6 max-w-3xl mx-auto w-full shadow-xl border border-gray-200 rounded-2xl bg-white transition">

      <CardHeader className="p-6 w-full rounded-t-2xl border-b border-gray-200 dark:border-gray-700">
        <CardTitle className="text-center text-3xl font-extrabold text-blue-600 dark:text-blue-400 tracking-wide">
          Aggiorna Crociera
        </CardTitle>
        <CardDescription className="text-center text-gray-600 dark:text-gray-300 mt-1 opacity-90">
          Modifica i campi della crociera
        </CardDescription>
      </CardHeader>

        <CardContent className="space-y-6">

          <form.AppField name="name_cruise">
            {(field) => (
              <div className="rounded-lg">
                <field.TextField placeholder="Nome crociera" />
              </div>
            )}
          </form.AppField>

          <div className="grid grid-cols-2 gap-4">
            <form.AppField name="date_start">
              {(field) => (
                <div className="rounded-lg">
                  <field.TextField label="Data Inizio" type="date" />
                </div>
              )}
            </form.AppField>

            <form.AppField name="date_end">
              {(field) => (
                <div className="rounded-lg">
                  <field.TextField label="Data Fine" type="date" />
                </div>
              )}
            </form.AppField>
          </div>

          <form.AppField name="type_cruise">
            {(field) => (
              <div className="rounded-lg">
                <field.Select
                  label="Tipo crociera"
                  values={[
                    { label: "Per famiglia e bambini", value: "Per famiglia e bambini" },
                    { label: "Luna di miele tradizionale", value: "Luna di miele tradizionale" },
                    { label: "Per famiglia", value: "Per famiglia" },
                    { label: "Luna di miele alternativa", value: "Luna di miele alternativa" }
                  ]}
                />
              </div>
            )}
          </form.AppField>

          <form.AppField name="ship_id">
            {(field) => (
              <div className="rounded-lg">
                <field.Select label="Nave" values={arrayShips} />
              </div>
            )}
          </form.AppField>

          <form.AppField name="itinerary_id">
            {(field) => (
              <div className="rounded-lg">
                <field.Select label="Itinerario" values={arrayIti} />
              </div>
            )}
          </form.AppField>

        </CardContent>

        <CardFooter className="flex justify-center pt-6">
          <form.AppForm>
            <form.SubscribeButton
              className="bg-blue-600 text-white px-6 py-3 rounded-lg shadow-md hover:bg-blue-700 hover:shadow-lg transition-all disabled:opacity-50 font-semibold"
              label="Aggiorna"
            />
          </form.AppForm>
        </CardFooter>

      </Card>
    </form>
  )
}
