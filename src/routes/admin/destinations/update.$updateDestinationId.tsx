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
      staticData: {
    bread: {
      title: "Destination update"
    } }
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
            Aggiorna Destinazione
          </CardTitle>
          <CardDescription className="text-center text-gray-600 dark:text-gray-300 mt-1">
            Modifica i campi della destinazione
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-8 mt-4">
          <form.AppField name="name_destination">
            {(field) => (
              <div className="flex flex-col">
                <field.TextField label="Nome destinazione" />
              </div>
            )}
          </form.AppField>

          <form.AppField name="continent">
            {(field) => (
              <div className="flex flex-col">
                <field.TextField label="Continente" />
              </div>
            )}
          </form.AppField>

          <form.AppField name="type_destination">
            {(field) => (
              <div className="flex flex-col">
                <field.Select
                  label="Tipo destinazione"
                  values={[
                    { label: "Divertente", value: "Divertente" },
                    { label: "Romantica", value: "Romantica" },
                  ]}
                />
              </div>
            )}
          </form.AppField>
          <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
            <FormPlace destinationId={updateDestinationId} />
          </div>
        </CardContent>

        <CardFooter className="flex flex-col gap-3 mt-4">
          <form.AppForm>
            <form.SubscribeButton
              label="Aggiorna"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg shadow hover:bg-blue-700 transition disabled:opacity-50"
            />
          </form.AppForm>
        </CardFooter>
      </Card>
    </form>
  )
}
