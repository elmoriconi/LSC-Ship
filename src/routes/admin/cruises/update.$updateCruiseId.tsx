
import { queryClient } from '@/integrations/tanstack-query/root-provider'
import { cruiseDetailQuery, updateCruiseMutationOptions } from '@/service/cruise-admin-service'
import { useMutation, useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { z } from "zod"
import { useNavigate } from '@tanstack/react-router'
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
})

export function RouteComponent() {
  const navigate = useNavigate();
  const { updateCruiseId } = Route.useLoaderData()
  const { data: cruise } = useSuspenseQuery(cruiseDetailQuery(updateCruiseId))
  const mutation = useMutation(updateCruiseMutationOptions())
  const {data: ships} = useSuspenseQuery(shipsQueryOptions())
  const {data: iti} = useSuspenseQuery(itinerariesQueryOptions())

const arrayShips = ships?.map((ship: any) => ({
  label: ship.name_ship,   
  value: ship.id     
})) ?? []

const arrayIti = iti?.map((itinerary: any) => ({
  label: itinerary.name_itinerary,   
  value: itinerary.id     
})) ?? []

const schema = z.object({ //per validazione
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




const form = useAppForm({ //dati del form 
    defaultValues: {
      name_cruise: cruise.name_cruise,
      date_start: cruise.date_start,
      date_end: cruise.date_end,
      type_cruise: cruise.type_cruise,
      ship_id: cruise.ship?.id ?? "",
      itinerary_id: cruise.itinerary?.id ?? ""
    },
    validators: { onChange: schema },
    onSubmit: async ({ value }) => {
      mutation.mutate(
        { cruise_id: updateCruiseId, data: value },
        {
          onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['cruise', updateCruiseId] })
            toast.success("Crociera aggiornata con successo!")
             setTimeout(() => { navigate({ to: "/admin/cruises" })}, 2000)
           
          },
          onError: (err: any) => {
            toast.error(err?.message ?? "Errore durante aggiornamento")
          }
        }
      )
    },
  })



return (
  <form className="p-6 flex flex-col h-full w-full dark:bg-gray-900"
  onSubmit={(e) => {
          e.preventDefault()
          e.stopPropagation()
          form.handleSubmit()
        }}>
    <Card className="p-6 flex flex-col h-full w-full dark:bg-gray-900">
      <CardHeader>
        <CardTitle className="text-center text-2xl font-bold text-blue-600">
          Aggiorna Crociera
        </CardTitle>
        <CardDescription className="text-center">
          Modifica i campi della crociera
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-7">
        <div>              
          <form.AppField name="name_cruise">
                {(field) => <field.TextField placeholder="Nome crociera" />}
              </form.AppField>
        </div>
        <div>
          <form.AppField name="date_start">
            {(field) => <field.TextField label="Data Inizio" type="date" />}
          </form.AppField>
        </div>

        <div>
         <form.AppField name="date_end">
            {(field) => <field.TextField label="Data Fine" type="date" />}
          </form.AppField>
        </div>
        <div>
          <form.AppField name="type_cruise" >
            {(field) => (
              <field.Select label='type cruise' values={[
                {label: "Per famiglia e bambini", value: "Per famiglia e bambini"},
                {label: "Luna di miele tradizionale", value: "Luna di miele tradizionale"},
                {label: "Per famiglia", value: "Per famiglia"},
                {label: "Luna di miele alternativa", value: "Luna di miele alternativa"}
              ]}/>
            )}
          </form.AppField>
        </div>
        <div>
        <form.AppField name="ship_id">
          {(field) => (
            <field.Select label='list ships' values={arrayShips}/>
          )}
        </form.AppField>
          </div>
          <div>
        <form.AppField name="itinerary_id">
          {(field) => (
            <field.Select label='list itinerary' values={arrayIti}/>
          )}
        </form.AppField>
        </div>
        </CardContent>
        
      <CardFooter className="flex-col gap-2">
          <form.AppForm>
            <form.SubscribeButton
              disabled={mutation.isPending}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"label="aggiorna"  /> 
          </form.AppForm>
        </CardFooter>
        </Card>
      </form>
    
  )
}