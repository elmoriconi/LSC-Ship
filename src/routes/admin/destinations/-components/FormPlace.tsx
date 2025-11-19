import { useMutation, useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { toast } from 'sonner'
import { queryClient } from '@/integrations/tanstack-query/root-provider'
import {createPlaceMutationOptions, updatePlaceMutationOptions, deletePlaceMutationOptions, uploadPlaceMutationOptions} from '@/service/place-admin'
import { destinationsListPlaces } from '@/service/destination-admin'
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog'

type NewPlace = {
  name_place: string
  destination_id: string
}

export function FormPlace({ destinationId }: { destinationId: string }) {
  const [formData, setFormData] = useState<NewPlace>({
    name_place: '',
    destination_id: destinationId,
  })
  const { data: arrayPlaces, isLoading, error } = useQuery(destinationsListPlaces(destinationId))
  const createMutation = useMutation(createPlaceMutationOptions())
  const deleteMutation = useMutation(deletePlaceMutationOptions())
  const updateMutation = useMutation(updatePlaceMutationOptions())
  const [newName, setNewName] = useState("")
  const [open, setOpen] = useState(false)
  const [placeId, setPlaceId] = useState("")
  const [deleteAlert, setDeleteAlert] = useState<boolean>(false);
  if (isLoading) return <div className="text-center mt-6 text-gray-500">Loading...</div>
  if (error) return <div className="text-center mt-6 text-red-500">Error loading: {(error as Error).message}</div>
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }
  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name_place.trim()) return
    createMutation.mutate(
      { data: { name_place: formData.name_place, destination_id: destinationId } },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: ['destination-list-place', destinationId] })
          toast.success("Place added successfully!")
          setFormData({ name_place: '', destination_id: destinationId })
        },
        onError: (err: any) => {
          toast.error(err?.message ?? "Error adding place")
        }
      }
    )
  }
  const handleUpdate = async (place_id: string, newName: string) => {
    if (newName?.trim()) {
      updateMutation.mutate(
        { place_id, data: { name_place: newName } },
        {
          onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['destination-list-place', destinationId] })
            toast.success("Place updated successfully!")
          },
          onError: (err: any) => {
            toast.error(err?.message ?? "Error updating")
          }
        }
      )
    }
  }
  const handleDelete = async (place_id: string) => {
    deleteMutation.mutate(
      { place_id },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: ['destination-list-place', destinationId] })
          toast.success("Place successfully deleted!")
        },
        onError: (err: any) => {
          toast.error(err?.message ?? "Error deleting")
        }
      }
    )
  }
  return (
    <Card className="mt-6 border-0 shadow-none p-6 ">
      {/* HEADER PLACES */}
      <CardHeader className="border-none p-0 text-center">
        <CardTitle className="text-5xl font-bold text-blue-600 dark:text-blue-400">
          Places
        </CardTitle>
        <CardDescription className="text-gray-600 dark:text-gray-300 mt-1">
          Add, update or delete destination's places
        </CardDescription>
      </CardHeader>
      {/* CONTENT PLACES */}
      <CardContent className="space-y-6 mt-4 border-none p-0">
        {/* Form nuovo place */}
        <div className="flex items-center gap-2 border-b pb-6 border-gray-200">
          <Label htmlFor="name_place" className="sr-only">Name</Label>
          <Input
            id="name_place"
            type="text"
            name="name_place"
            value={formData.name_place}
            onChange={handleChange}
            placeholder="Add new place"
            className="w-2/3 text-sm rounded-lg border border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
          />
          <Button
            type="button"
            className="bg-blue-600 text-white cursor-pointer rounded-lg hover:bg-blue-700 transition text-3xl pt-5 pb-6 inline-flex items-center justify-center"
            onClick={handleCreate}
          >
            +
          </Button>
        </div>
        {/* Lista places 2 colonne */}
        {arrayPlaces && arrayPlaces.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-7 mt-4 ">
            {arrayPlaces.map((place: any) => (
              <div
                key={place.place_id}
                className="flex flex-col  dark:bg-gray-700 p-2 border border-gray-200 lg:shadow hover:shadow-lg hover:scale-105 rounded-lg  dark:hover:bg-gray-600 transition"
              >
                <div className="flex justify-between items-center">
                  <span className="flex-1">
                    {place.name_place}
                  <span
                    className={`ml-2 text-sm font-semibold ${
                      place.is_enabled ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400" }`}>
                    ({place.is_enabled ? "Active" : "Inactive"})
                  </span>

                  </span>
                  <div className="flex gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => {setPlaceId(place.id); setOpen(true)}}
                      className="text-sm px-2 py-1 cursor-pointer"
                    >
                      Update
                    </Button>
                    <Button
                      type="button"
                      variant="destructive"
                      onClick={() => {setPlaceId(place.id); setDeleteAlert(true)}}
                      className="text-sm px-2 py-1 cursor-pointer"
                    >
                      Delete
                    </Button>
                  </div>
                </div>
                {/* Upload immagine place */}
                <div className="mt-2">
                  <UploadPlace placeId={place.id} />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 dark:text-gray-400 mt-4">No places associated with this destination.</p>
        )}
      </CardContent>
      <AlertDialog open={open} onOpenChange={setOpen}>
        <AlertDialogContent>
            <AlertDialogHeader>
                <AlertDialogTitle>Update Place Name?</AlertDialogTitle>
                <AlertDialogDescription className="font-bold text-[#1b2a41]">
                    <Input id="name_place_dialog"
                      type="text"
                      name="name_place"
                      onChange={(e) => setNewName(e.target.value)}
                      placeholder="Update place name"
                      className="w-2/3 text-sm rounded-lg border border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
                    />
                </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
                <AlertDialogCancel onClick={() => setOpen(false)}>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={() => {handleUpdate(placeId, newName)}}>Confirm</AlertDialogAction>
            </AlertDialogFooter>
        </AlertDialogContent>
    </AlertDialog>
    <AlertDialog open={deleteAlert} onOpenChange={setDeleteAlert}>
        <AlertDialogContent>
          <AlertDialogDescription className="font-bold text-red-500">
            <p className="text-gray-800 text-lg font-medium break-words whitespace-normal">
              Are you sure you want to delete this place?
            </p>
          </AlertDialogDescription>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setOpen(false)}>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={() => {handleDelete(placeId)}} className='bg-red-600 font-bold'>Confirm</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Card>
  );
}

function UploadPlace({ placeId }: { placeId: string }) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const mutation = useMutation(uploadPlaceMutationOptions())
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
      { file: selectedFile, place_id: placeId },
      {
        onError: (err: any) => {
          toast.error(err?.message ?? "Error uploading")
        }
      }
    )
  }
  return (
    <div className="flex flex-col gap-3">
      <Label className="block text-gray-700 dark:text-gray-300 font-semibold">
        Upload Image
      </Label>
      <Input
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="border-gray-300 dark:border-gray-600 cursor-pointer"
      />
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

              {/* Upload completato */}
              {mutation.isSuccess && mutation.data?.url && (
                <div className="flex flex-col items-center gap-1">
                  <p className="text-green-600 font-medium">
                    Uploaded Successfully!
                  </p>
                  {/* <img
                    src={mutation.data.url}
                    alt="Uploaded Place"
                    className="max-w-xs max-h-64 object-contain border rounded-lg shadow-sm"
                  /> */}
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
          {mutation.error instanceof Error
            ? mutation.error.message
            : 'Error uploading'}
        </p>
      )}
    </div>
  )
}