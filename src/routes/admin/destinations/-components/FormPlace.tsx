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

import { createPlaceMutationOptions, updatePlaceMutationOptions, deletePlaceMutationOptions } from '@/service/place-admin'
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

  if (isLoading) return <div className="text-center mt-6 text-gray-500">Caricamento...</div>
  if (error) return <div className="text-center mt-6 text-red-500">Errore nel caricamento: {(error as Error).message}</div>

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }
async function handleCreate(e: React.FormEvent) {
  e.preventDefault()
  if (!formData.place_name.trim()) return
  createMutation.mutate(
    { data: { name_place: formData.place_name } },
    {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ['destination-list-place', destinationId] })
        toast.success("Place creato con successo!")
        setFormData({ place_name: '', destination_id: destinationId })
      },
      onError: (err: any) => {
        toast.error(err?.message ?? "Errore durante la creazione")
      }
    }
  )
}

async function handleUpdate(place_id: string, oldName: string) {
  const newName = prompt("Modifica nome del place", oldName)
  if (newName && newName.trim()) {
    updateMutation.mutate(
      { place_id, data: { name_place: newName } },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: ['destination-list-place', destinationId] })
          toast.success("Place aggiornato con successo!")
        },
        onError: (err: any) => {
          toast.error(err?.message ?? "Errore durante l'aggiornamento")
        }
      }
    )
  }
}

async function handleDelete(place_id: string) {
  if (confirm("Vuoi davvero eliminare questo place?")) {
    deleteMutation.mutate(
      { place_id },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: ['destination-list-place', destinationId] })
          toast.success("Place eliminato con successo!")
        },
        onError: (err: any) => {
          toast.error(err?.message ?? "Errore durante l'eliminazione")
        }
      }
    )
  }
}


  return (
    <div className="p-6 flex flex-col h-full w-full dark:bg-gray-900">
      <Card className="p-6 flex flex-col h-full w-full bg-white dark:bg-gray-800 rounded-2xl shadow-lg transition-all hover:scale-[1.01] hover:shadow-2xl">
        <CardHeader>
          <CardTitle className="text-center text-2xl font-bold text-blue-600 dark:text-blue-400">Gestisci luoghi</CardTitle>
          <CardDescription className="text-center text-gray-600 dark:text-gray-300">
            Aggiungi, modifica o elimina i luoghi per questa destinazione
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6 mt-4">
          {/* Form per nuovo place */}
          <div className="flex items-center gap-2">
            <Label htmlFor="place_name" className="sr-only">Nome Place</Label>
            <Input
              id="place_name"
              type="text"
              name="place_name"
              value={formData.place_name}
              onChange={handleChange}
              placeholder="Inserisci nuovo place"
              className="w-2/3 text-sm rounded-lg border border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
            />
            <Button
              type="button"
              className="bg-blue-600 text-white px-3 py-2 rounded-lg hover:bg-blue-700 transition"
              onClick={handleCreate}
            >
              ➕
            </Button>
          </div>

          {/* Lista dei posti */}
          <div>
            <h3 className="text-lg font-semibold mb-2 text-gray-800 dark:text-gray-200">Lista dei posti</h3>
            {arrayPlaces?.places && arrayPlaces.places.length > 0 ? (
              <ul className="pl-5 space-y-2 text-gray-700 dark:text-gray-300">
                {arrayPlaces.places.map((place: any) => (
                  <li key={place.place_id} className="flex justify-between items-center bg-gray-50 dark:bg-gray-700 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition">
                    <span className="flex-1">
                      {place.place_name}
                      <span className="ml-2 text-sm text-gray-500 dark:text-gray-400">
                        ({place.is_enabled ? "✅ attivo" : "❌ disattivo"})
                      </span>
                    </span>
                    <div className="flex gap-2">
                      <Button type="button" variant="outline" onClick={() => handleUpdate(place.place_id, place.place_name)} className="text-sm px-2 py-1">
                        ⋯ Modifica
                      </Button>
                      <Button type="button" variant="destructive" onClick={() => handleDelete(place.place_id)} className="text-sm px-2 py-1">
                        ❌ Elimina
                      </Button>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-500 dark:text-gray-400">Nessun place presente.</p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

