import { useMutation, useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"

import { createPlaceMutationOptions } from '@/service/place-admin'
import { updatePlaceMutationOptions } from '@/service/place-admin'
import { deletePlaceMutationOptions } from '@/service/place-admin'
import { destinationsListPlaces } from '@/service/destination-admin'
import { queryClient } from '@/integrations/tanstack-query/root-provider'
import { toast } from 'sonner'

type NewPlace = {
   place_name: string
  destination_id: string
  
}
export function FormPlace({ destinationId }: { destinationId: string }) {
  const createMutation = useMutation(createPlaceMutationOptions(destinationId))
  const updateMutation = useMutation(updatePlaceMutationOptions())
  const deleteMutation = useMutation(deletePlaceMutationOptions())
  const { data: arrayPlaces, isLoading, error } = useQuery(destinationsListPlaces(destinationId))

const [formData, setFormData] = useState<NewPlace>({
    place_name: '',
    destination_id: destinationId,
  })

  console.log("arrayPlace", arrayPlaces)
  if (isLoading) return <div>Caricamento...</div>
  if (error) return <div>Errore nel caricamento: {(error as Error).message}</div>

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  // CREATE
  async function handleCreate(e: React.FormEvent) {
    e.preventDefault()
    if (!formData.place_name.trim()) return

    try {
      await createMutation.mutateAsync({ data: { name_place: formData.place_name } })
      queryClient.invalidateQueries({ queryKey: ['destination-list-place', destinationId] })
      toast.success("Place creato con successo!")
      setFormData({ place_name: '', destination_id: destinationId })
    } catch (err: any) {
      toast.error(err?.message ?? "Errore durante la creazione")
    }
  }

  // UPDATE
  async function handleUpdate(place_id: string, oldName: string) {
    const newName = prompt("Modifica nome del place", oldName)
    if (newName && newName.trim()) {
      try {
        await updateMutation.mutateAsync({ place_id, data: {  name_place: newName } })
        queryClient.invalidateQueries({queryKey:['destination-list-place', destinationId]})
        toast.success("Place aggiornato con successo!")
      } catch (err: any) {
        toast.error(err?.message ?? "Errore durante l'aggiornamento")
      }
    }
  }

  // DELETE
  async function handleDelete(place_id: string) {
    if (confirm("Vuoi davvero eliminare questo place?")) {
      try {
        await deleteMutation.mutateAsync({ place_id })
        queryClient.invalidateQueries({queryKey:['destination-list-place', destinationId]})
        toast.success("Place eliminato con successo!")
      } catch (err: any) {
        toast.error(err?.message ?? "Errore durante l'eliminazione")
      }
    }
  }

  return (
    <div className="p-6 flex flex-col h-full w-full dark:bg-gray-900">
      <Card className="p-6 flex flex-col h-full w-full dark:bg-gray-900">
        <CardHeader>
          <CardTitle className="text-center text-2xl font-bold text-blue-600">Gestisci luoghi</CardTitle>
          <CardDescription className="text-center">
            Aggiungi, modifica o elimina i luoghi per questa destinazione
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          <div className="flex items-center gap-2">
            <Label htmlFor="place_name" className="sr-only">Nome Place</Label>
            <Input
              id ="place_name"
              type="text"
              name="place_name"
              value={formData.place_name}
              onChange={handleChange}
              placeholder="Inserisci nuovo place"
              className="w-2/3 text-sm"
              
            />
            <Button
              type="button"
              className="bg-blue-600 text-white px-3 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
              onClick={handleCreate}
            >
              ➕
            </Button>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-2">Lista dei posti </h3>
              {arrayPlaces && arrayPlaces.places && arrayPlaces.places.length > 0 ? (
              <ul className="pl-5 space-y-2">
                {arrayPlaces.places.map((place: any) => (
                  <li key={place.place_id} className="flex justify-between items-center">
                      <span className="flex-1">
                        {place.place_name}
                        <span className="ml-2 text-sm text-gray-500">
                          ({place.is_enabled ? "✅ attivo" : "❌ disattivo"})
                        </span>
                      </span>
                    <div className="flex gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => handleUpdate(place.place_id, place.place_name)}
                        className="text-sm px-2 py-1"
                      >
                        ⋯ Modifica
                      </Button>
                      <Button
                        type="button"
                        variant="destructive"
                        onClick={() => handleDelete(place.place_id)}
                        className="text-sm px-2 py-1"
                      >
                        ❌ Elimina
                      </Button>
                    </div>
                  </li>
                ))}
              </ul>

            ) : (
              <p className="text-gray-500">Nessun place presente.</p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
