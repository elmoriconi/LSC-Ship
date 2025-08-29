import { useAppForm } from '@/hooks/form'
import { queryClient } from '@/integrations/tanstack-query/root-provider'
import { destinationDetailQuery, updateDestinationMutationOptions } from '@/service/destination-admin'

import { useSuspenseQuery, useMutation } from '@tanstack/react-query'
import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { toast } from 'sonner'
import z from 'zod'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { FormPlace } from './-components/FormPlace'

export const Route = createFileRoute('/admin/destinations/update/$updateDestinationId')({
  loader: async ({ params, context }) => {
    const { updateDestinationId } = params
    await context.queryClient.ensureQueryData(destinationDetailQuery(updateDestinationId))
    return { updateDestinationId }
  },
  component: RouteComponent,
})

export function RouteComponent() {
  const navigate = useNavigate()
  const { updateDestinationId } = Route.useLoaderData()
  const { data: destination } = useSuspenseQuery(destinationDetailQuery(updateDestinationId))
  const mutation = useMutation(updateDestinationMutationOptions())

  const schema = z.object({
    name_destination: z.string().min(1, "Nome obbligatorio"),
    continent: z.string().min(1, "Continente obbligatorio"),
    type_destination: z.enum(["Divertente", "Romantica"])

  })
    // const {data: ships} = useSuspenseQuery(shipsQueryOptions()) qua ci va collegamento a  place



// const arrayPlaces = destination?.places
//   ? destination.places.map((place: any) => ({
//       label: place.name_place,
//       value: place.id
//     }))
//   : []




  const form = useAppForm({
    defaultValues: {
      name_destination: destination.name_destination,
      continent: destination.continent,
      type_destination: destination.type_destination,
      
    },
    validators: { onChange: schema },
    onSubmit: async ({ value }) => {
      mutation.mutate(
        { destination_id: updateDestinationId, data: value },
        {
          onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['destination', updateDestinationId] })
            toast.success("Destinazione aggiornata con successo!")
            setTimeout(() => { navigate({ to: "/admin/destinations" })}, 2000)
           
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
            Aggiorna Destinazione
          </CardTitle>
          <CardDescription className="text-center">
            Modifica i campi della destinazione
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-7">
          <form.AppField name="name_destination">
            {(field) => <field.TextField label="Nome destinazione" />}
          </form.AppField>

          <form.AppField name="continent">
            {(field) => <field.TextField label="Continente" />}
          </form.AppField>

          <form.AppField name="type_destination">
            {(field) => (
              <field.Select
                label="Tipo destinazione"
                values={[
                  { label: "Divertente", value: "Divertente" },
                  { label: "Romantica", value: "Romantica" }
                ]}
              />
            )}
          </form.AppField>
          <FormPlace destinationId= {updateDestinationId} ></FormPlace>


</CardContent>
 


        <CardFooter className="flex-col gap-2">
          <form.AppForm>
            <form.SubscribeButton
              disabled={mutation.isPending}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
              label="Aggiorna"
            />
          </form.AppForm>
        </CardFooter>
      </Card>
    </form>
  )
}



