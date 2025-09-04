import { useAppForm } from "@/hooks/form"
import { queryClient } from "@/integrations/tanstack-query/root-provider"
import { shipDetailQuery, updateShipMutationOptions } from "@/service/ship-admin"

import { useSuspenseQuery, useMutation } from "@tanstack/react-query"
import { createFileRoute, useNavigate } from "@tanstack/react-router"
import { toast } from "sonner"
import z from "zod"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { FormCabin } from "./-components/FormCabin"

export const Route = createFileRoute('/admin/ships/update/$updateShipId')({
  loader: async ({ params, context }) => {
    const { updateShipId } = params
    await context.queryClient.ensureQueryData(shipDetailQuery(updateShipId))
    return { updateShipId }
  },
  component: RouteComponent,
})

export function RouteComponent() {
  const navigate = useNavigate()
  const { updateShipId } = Route.useLoaderData()
  const { data: ship } = useSuspenseQuery(shipDetailQuery(updateShipId))
  const mutation = useMutation(updateShipMutationOptions())

  const schema = z.object({
    name_ship: z.string().min(1, "Nome obbligatorio"),
    gradoconf: z.enum(["1", "2", "3", "4", "5"]),
  })

  const form = useAppForm({
    defaultValues: {
      name_ship: ship.name_ship ?? "",
      gradoconf: ship.gradoconf?.toString() ?? "1", 
    },
    validators: { onChange: schema },
    onSubmit: async ({ value }) => {
       const dataToSubmit = { ...value}

      mutation.mutate(
        { ship_id: updateShipId, data: dataToSubmit },
        {
          onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["ships", updateShipId] })
            toast.success("Nave aggiornata con successo!")
            setTimeout(() => {
              navigate({ to: "/admin/ships" })
            }, 2000)
          },
          onError: (err: any) => {
            toast.error(err?.message ?? "Errore durante aggiornamento")
          },
        }
      )
    },
  })

  return (
    <div className="p-6 flex flex-col h-full w-full dark:bg-gray-900">
      <Card className="p-6 flex flex-col h-full w-full dark:bg-gray-900">
        <CardHeader>
          <CardTitle className="text-center text-2xl font-bold text-blue-600">
            Aggiorna Nave
          </CardTitle>
          <CardDescription className="text-center">
            Modifica i campi della nave
          </CardDescription>
        </CardHeader>

        <form
          onSubmit={(e) => {
            e.preventDefault()
            e.stopPropagation()
            form.handleSubmit()
          }}
          className="space-y-6">
          <CardContent className="space-y-2">
            <form.AppField name="name_ship">
              {(field) => <field.TextField label="Nome nave" />}
            </form.AppField>
          </CardContent>

          <CardContent className="space-y-2">
            <form.AppField name="gradoconf">
              {(field) => (
              <field.Select label='confort' values={[
                {label: "1", value: "1"},
                {label: "2", value: "2"},
                {label: "3", value: "3"},
                {label: "4", value: "4"},
                {label: "5", value: "5"}
              ]}/>
                 
              )}
            </form.AppField>
          </CardContent>

          <CardFooter className="flex flex-col gap-4 mt-4">
            <form.AppForm>
              <form.SubscribeButton className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50" label="Aggiorna"/>
            </form.AppForm>
          </CardFooter>
        </form>

        <div className="mt-6">
          <FormCabin updateShipId={updateShipId} />
        </div>
      </Card>
    </div>
  )
}
