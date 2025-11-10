import { useAppForm } from "@/hooks/form"
import { queryClient } from "@/integrations/tanstack-query/root-provider"
import { shipDetailQuery, updateShipMutationOptions } from "@/service/ship-admin"
import { useSuspenseQuery, useMutation } from "@tanstack/react-query"
import { createFileRoute, useNavigate } from "@tanstack/react-router"
import { toast } from "sonner"
import z from "zod"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { FormCabin } from "./-components/FormCabin"
import { Label } from "@/components/ui/label"

export const Route = createFileRoute('/admin/ships/update/$updateShipId')({
  loader: async ({ params, context }) => {
    const { updateShipId } = params
    await context.queryClient.ensureQueryData(shipDetailQuery(updateShipId))
    return { updateShipId }
  },
  component: RouteComponent,
      staticData: {
    bread: {
      title: "Ship update"
    } }
})

export function RouteComponent() {
  const navigate = useNavigate()
  const { updateShipId } = Route.useLoaderData()
  const { data: ship } = useSuspenseQuery(shipDetailQuery(updateShipId))
  const mutation = useMutation(updateShipMutationOptions())

  const schema = z.object({
    name_ship: z.string().min(1, "Field Required"),
    gradoconf: z.enum(["1", "2", "3", "4", "5"]),
  })

  const form = useAppForm({
    defaultValues: {
      name_ship: ship.name_ship ?? "",
      gradoconf: ship.gradoconf?.toString() ?? "1", 
    },
    validators: { onChange: schema },
    onSubmit: async ({ value }) => {
      mutation.mutate(
        { ship_id: updateShipId, data: value },
        {
          onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["ships", updateShipId] })
            toast.success("Ship updated successfully!")
            setTimeout(() => navigate({ to: "/admin/ships" }), 2000)
          },
          onError: (err: any) => toast.error(err?.message ?? "Error updating"),
        }
      )
    },
  })

  return (
    <div className="p-6  h-full w-full dark:bg-gradient-to-br dark:from-gray-900 dark:to-gray-800 space-y-6">
      
      <Card className="max-w-4xl mx-auto bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 transition-transform hover:scale-[1.01] hover:shadow-2xl overflow-hidden">
      <CardHeader className="pb- relative">
        <CardTitle className="text-center text-3xl font-extrabold text-blue-600 dark:text-blue-400 relative inline-block after:block after:w-100 after:h-[2px] after:bg-gray-200 after:dark:bg-gray-700 after:mt-6 after:mx-auto">
          Update Ship
        </CardTitle>
        <CardDescription className="text-center text-gray-600 dark:text-gray-300 mt-6">
          Update name and comfort level, add or remove cabins
        </CardDescription>
      </CardHeader>
        <form
          onSubmit={(e) => {
            e.preventDefault()
            e.stopPropagation()
            form.handleSubmit()
          }}
          className="space-y-6 p-6"
        >
          <CardContent className="space-y-4">
            <form.AppField name="name_ship">
              {(field) => (
                <div className="flex flex-col text-[#1b2a41]">
                  <field.TextField label="Name"/>
                </div>
              )}
            </form.AppField>
          </CardContent>
          <CardContent className="space-y-4">
            <Label className="mb-2 text-xl font-bold text-[#1b2a41]">Comfort Level</Label>
            <form.AppField name="gradoconf">
              {(field) => (
                <div className="flex flex-col">
                  <field.Select 
                    label="Comfort" 
                    values={[
                      { label: "1", value: "1" },
                      { label: "2", value: "2" },
                      { label: "3", value: "3" },
                      { label: "4", value: "4" },
                      { label: "5", value: "5" }
                    ]}
                  />
                </div>
              )}
            </form.AppField>
          </CardContent>
          <CardFooter className="flex flex-col gap-4 mt-4">
            <form.AppForm>
              <form.SubscribeButton 
                label="Update" 
                className="bg-blue-600 text-white cursor-pointer px-6 py-3 rounded-xl shadow hover:bg-blue-700 transition disabled:opacity-50"
              />
            </form.AppForm>
          </CardFooter>
        </form>
        <FormCabin updateShipId={updateShipId} />
      </Card>
    </div>
  )
}
