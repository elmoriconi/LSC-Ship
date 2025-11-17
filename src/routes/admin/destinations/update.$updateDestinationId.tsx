import { useAppForm } from '@/hooks/form'
import { queryClient } from '@/integrations/tanstack-query/root-provider'
import { destinationDetailQuery, updateDestinationMutationOptions, uploadDestinationMutationOptions } from '@/service/destination-admin'
import { zodResolver } from "@hookform/resolvers/zod"
import { useSuspenseQuery, useMutation } from '@tanstack/react-query'
import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { toast } from 'sonner'
import z from 'zod'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { FormPlace } from './-components/FormPlace'
import { Input } from '@/components/ui/input'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'

export const Route = createFileRoute('/admin/destinations/update/$updateDestinationId')({
  loader: async ({ params, context }) => {
    const { updateDestinationId } = params
    await context.queryClient.ensureQueryData(destinationDetailQuery(updateDestinationId))
    return { updateDestinationId }
  },
  component: RouteComponent,
  staticData: {
    bread: {
      title: "Destination update",
    },
  },
})

export function RouteComponent() {
  const navigate = useNavigate()
  const { updateDestinationId } = Route.useLoaderData()
  const { data: destination } = useSuspenseQuery(destinationDetailQuery(updateDestinationId))
  const mutation = useMutation(updateDestinationMutationOptions())

  const schema = z.object({
    name_destination: z.string().min(1, "Field Required"),
    continent: z.string().min(1, "Field Required"),
    type_destination: z.enum(["Divertente", "Romantica"]),
    img_url: z.string().nullable().optional(), 
  })

  const form = useAppForm({
    defaultValues: {
      name_destination: destination.name_destination,
      continent: destination.continent,
      type_destination: destination.type_destination,
      img_url: destination.img_url || null,
      resolver: zodResolver(schema)
    },
    validators: {  onChange: schema, },
    onSubmit: async ({ value }) => {
      mutation.mutate(
        { destination_id: updateDestinationId, data: value },
        {
          onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['destination', updateDestinationId] })
            toast.success("Destination updated successfully!")
          },
          onError: (err: any) => {
            toast.error(err?.message ?? "Error updating")
          },
        }
      )
    },
  })
  return (
    <form
      className="p-6 flex flex-col h-full w-10/12 mx-auto dark:bg-gray-900"
      onSubmit={(e) => {
        e.preventDefault();
        e.stopPropagation();
        form.handleSubmit();
      }}
    >
      <Card className="p-6 flex flex-col h-full w-full bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 transition-all hover:scale-[1.01] hover:shadow-2xl">
        {/* HEADER */}
        <CardHeader className="border-b border-gray-200 dark:border-gray-700 pb-4">
          <CardTitle className="text-center text-4xl font-extrabold text-blue-600 dark:text-blue-400">
            Update Destination
          </CardTitle>
          <CardDescription className="text-center text-gray-600 dark:text-gray-300 mt-1">
            Update fields and add image
          </CardDescription>
        </CardHeader>
        <CardContent className="mt-6 flex flex-col gap-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <form.AppField name="name_destination">
              {(field) => <field.TextField label="Name" />}
            </form.AppField>
            <form.AppField name="continent">
              {(field) => <field.TextField label="Continent" />}
            </form.AppField>
            <CardDescription className="space-y-4">
              <Label className="mb-2 text-xl font-bold text-[#1b2a41]">Image</Label>
              <form.AppField name="img_url">
                {(field) => (
                  <UploadDestination
                  destinationId={updateDestinationId}
                  onImageUploaded={(url) => {
                    field.setValue(url);
                    toast.success("Image updated successfully!");
                  }}
                  />
                )}
              </form.AppField>
            </CardDescription>
            <CardDescription className="space-y-4">
              <Label className="mb-2 text-xl font-bold text-[#1b2a41]">Type</Label>
              <form.AppField name="type_destination">
                {(field) => (
                  <field.Select
                  label='Type'
                  values={[
                    { label: "Divertente", value: "Divertente" },
                    { label: "Romantica", value: "Romantica" },
                  ]}
                  />
                )}
              </form.AppField>
            </CardDescription>
          </div>
          <div className="mt-4 w-full flex justify-start">
            <form.AppForm>
              <form.SubscribeButton
                label="Update"
                className="bg-blue-600 text-white cursor-pointer px-6 py-3 rounded-lg shadow hover:bg-blue-700 transition disabled:opacity-50"
              />
            </form.AppForm>
          </div>
          <div className="border-t border-gray-200 dark:border-gray-700 my-6">
            {/* FORM POSTI */}
            <FormPlace destinationId={updateDestinationId} />
          </div>
        </CardContent>
        <Button
          type="button"
          onClick={() => {toast.success("Returning to dashboard"); setTimeout(() => navigate({ to: "/admin/destinations" }), 1000)}}  
          className="bg-blue-600 cursor-pointer text-white px-6 py-3 rounded-lg shadow hover:bg-blue-700 transition disabled:opacity-50"
        > 
          Destinations Dashboard
        </Button>
      </Card>
    </form>
  );
}


function UploadDestination({
  destinationId,
  onImageUploaded,
}: {
  destinationId: string
  onImageUploaded?: (url: string) => void
}) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)

  const mutation = useMutation(uploadDestinationMutationOptions())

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
      { file: selectedFile, destination_id: destinationId },
      {onSuccess: (data) => {
          // Aggiorna campo img_url del form di destination
          if (data?.url && onImageUploaded) {
            onImageUploaded(data.url)
          }
          toast.success("Image uploaded successfully!")
          
        },
        onError: (err: any) => {
          toast.error(err?.message ?? "Error uploading")
        },
      }
    )
  }

  return (
    <div className="flex flex-col gap-3 ">
      <Input type="file" accept="image/*" onChange={handleFileChange} className="border-gray-300 dark:border-gray-600 cursor-pointer"/>
      {previewUrl && (
        <div className="flex flex-col gap-2 mt-2">
          <div className="flex gap-4 items-start">
            {/* Anteprima */}
            <div className="flex flex-col gap-1">
              <p className="text-sm text-gray-700">Image Preview:</p>
              <img
                src={previewUrl}
                alt="Preview"
                className="max-w-xs max-h-64 object-contain border rounded-lg shadow-sm"
              />
              {/* Upload completato*/}
              {mutation.isSuccess && mutation.data?.url && (
                <div className="flex flex-col items-center gap-1">
                  <p className="text-green-600 font-medium">Uploaded Successfully!</p>
                </div>
              )}
            </div>
          </div>

          <Button
            type="button"
            onClick={handleUpload}
            className="w-fit mt-2 px-4 py-2 bg-blue-600 text-white rounded-lg cursor-pointer hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
            disabled={mutation.isPending}
          >
            Confirm
          </Button>
        </div>
      )}
      {mutation.isError && (
        <p className="text-red-500 text-sm mt-1">
          {mutation.error instanceof Error ? mutation.error.message : "Error uploading"}
        </p>
      )}
    </div>
  )
}