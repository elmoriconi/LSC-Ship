import { queryClient } from '@/integrations/tanstack-query/root-provider'
import { cruiseDetailQuery, updateCruiseMutationOptions } from '@/service/cruise-admin-service'
import { useMutation,  useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { z } from "zod"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { useAppForm } from "@/hooks/form"
import { toast } from "sonner"
import { shipsQueryOptions } from '@/service/ship-admin'
import { itinerariesQueryOptions } from '@/service/itinerary-admin'
import { useEffect, useState } from 'react'
import { uploadCruiseMutationOptions } from '@/service/cruise-service'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { UpdateDesArr } from './-component/UpdateDepArr'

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
  const {data : cruise} = useSuspenseQuery(cruiseDetailQuery(updateCruiseId))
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
          onSuccess :  ()  => {
            queryClient.invalidateQueries({ queryKey: ['cruise', updateCruiseId] })
            toast.success("Crociera aggiornata con successo!")
            // setTimeout(() => { navigate({ to: "/admin/cruises" }) }, 2000)
          },
          onError: (err: any) => {
            toast.error(err?.message ?? "Errore durante aggiornamento")
          }
        }
      )
    },
  })
const [selectedItinerary, setSelectedItinerary] = useState<string>("")

useEffect(() => {
  if (cruise?.itinerary_id) {
    setSelectedItinerary(cruise.itinerary_id)
  }
}, [cruise])

  return (
    <form
      className="p-6 flex flex-col h-full w-full"
      onSubmit={(e) => {
        e.preventDefault()
        e.stopPropagation()
        form.handleSubmit()
      }}
    >
      <Card className="p-6 w-full mx-auto w-full shadow-xl border border-gray-200 rounded-2xl bg-white transition">
        <CardHeader className="p-6 w-full rounded-t-2xl border-b border-gray-200 dark:border-gray-700">
          <CardTitle className="text-center text-3xl font-extrabold text-blue-600 dark:text-blue-400 tracking-wide">
            Aggiorna Crociera
          </CardTitle>
          <CardDescription className="text-center text-gray-600 dark:text-gray-300 mt-1 opacity-90">
            Modifica i campi della crociera
          </CardDescription>
        </CardHeader>

          <CardContent className="grid grid-cols-1 md:grid-cols-[0.4fr_0.8fr] gap-8">
            {/* ------------------- COLONNA SINISTRA: FORM ------------------- */}
            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-4">
                Dettagli Crociera
              </h3>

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
                {(field: any) => (
                  <field.Select
                    label="Itinerario"
                    values={arrayIti} 
                    value={field.value}
                    onValueChange={(val: string) => {
                      setSelectedItinerary(val)
                      field.setValue(val)
                    }}
                  />
                )}
              </form.AppField>

              <UploadCruise cruiseId={updateCruiseId} />

              <CardFooter className="flex justify-center pt-6">
                <form.AppForm>
                  <form.SubscribeButton
                    className="bg-blue-600 text-white px-6 py-3 rounded-lg shadow-md hover:bg-blue-700 hover:shadow-lg transition-all disabled:opacity-50 font-semibold"
                    label="Aggiorna crociera"
                  />
                </form.AppForm>
              </CardFooter>
            </div>

            {/* ------------------- COLONNA DESTRA: DESTINAZIONI ------------------- */}
            <div className="space-y-4 p-0 border-l border-gray-200 dark:border-gray-700">
             

              <UpdateDesArr updateCruiseId={updateCruiseId} itinerary_id={selectedItinerary} itiList={iti} />
            </div>
          </CardContent>

          <div className="flex justify-center mt-8">
            <Button 
              type="button"
              className="text-center bg-blue-600 text-white px-8 py-3 rounded-lg shadow-md hover:bg-blue-700 hover:shadow-lg transition-all disabled:opacity-50 font-semibold"
              onClick={() => {
                toast.success("Ritorno alla Cruise Dashboard!")
                setTimeout(() => { navigate({ to: "/admin/cruises" }) }, 1000)
              }}
            >
              Torna alla Dashboard
            </Button>
          </div>

      </Card>
    </form>

  )
}
















function UploadCruise({
  cruiseId,
  onImageUploaded,
}: {
  cruiseId: string
  onImageUploaded?: (url: string) => void
}) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)

  const mutation = useMutation(uploadCruiseMutationOptions())

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setSelectedFile(file)
      setPreviewUrl(URL.createObjectURL(file))
    }
  }

  const handleUpload = () => {
    if (!selectedFile) return
    mutation.mutate(
      { file: selectedFile, cruise_id: cruiseId },
      {
        onSuccess: (data) => {
          // Aggiorna campo img_url del form di cruise
          if (data?.url && onImageUploaded) {
            onImageUploaded(data.url)
          }
          toast.success("Immagine caricata con successo!")
          
        },
        onError: (err: any) => {
          toast.error(err?.message ?? "Errore durante upload")
        },
      }
    )
  }

  return (
    <div className="flex flex-col gap-3 mt-4">
      <Label className="block text-gray-700 dark:text-gray-300 font-semibold mb-1">
        Carica immagine destinazione
      </Label>

      <Input type="file" accept="image/*" onChange={handleFileChange} className="border-gray-300 dark:border-gray-600"/>

    {previewUrl && (
      <div className="flex flex-col gap-2 mt-2">
        <div className="flex gap-4 items-start">
          {/* Anteprima */}
          <div className="flex flex-col gap-1">
            <p className="text-sm text-gray-500">Anteprima immagine:</p>
            <img
              src={previewUrl}
              alt="Anteprima"
              className="max-w-xs max-h-64 object-contain border rounded-lg shadow-sm"
            />
          </div>

          {/* Upload completato*/}
          {mutation.isSuccess && mutation.data?.url && (
            <div className="flex flex-col items-center gap-1">
              <p className="text-green-600 font-medium">Upload completato!</p>
              <img
                src={mutation.data.url}
                alt="Uploaded cruise"
                className="max-w-xs max-h-64 object-contain border rounded-lg shadow-sm"
              />
            </div>
          )}
        </div>

        <Button
          type="button"
          onClick={handleUpload}
          className="w-fit mt-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
          disabled={mutation.isPending}
        >
          Conferma
        </Button>
      </div>
    )}

      {mutation.isError && (
        <p className="text-red-500 text-sm mt-1">
          {mutation.error instanceof Error ? mutation.error.message : "Errore durante upload"}
        </p>
      )}
    </div>
  )
}