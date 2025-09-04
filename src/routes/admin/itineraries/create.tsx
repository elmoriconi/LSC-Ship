import { useMutation, useQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { useNavigate } from '@tanstack/react-router'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

import { createItineraryMutationOptions, updateItineraryDestinationMutationOptions } from '@/service/itinerary-admin'
import { destinationsQueryOptions } from '@/service/destination-admin'
import { toast } from 'sonner'
import { queryClient } from '@/integrations/tanstack-query/root-provider'

export const Route = createFileRoute('/admin/itineraries/create')({
  component: RouteComponent,
})

type Destination = {
  id: string
  name_destination: string
}

function RouteComponent() {
  const navigate = useNavigate()
  const createMutation = useMutation(createItineraryMutationOptions())
  const updateDestinationMutation = useMutation(updateItineraryDestinationMutationOptions())
  const { data: destinations, isLoading, isError } = useQuery(destinationsQueryOptions())

  const [itineraryName, setItineraryName] = useState('')
  const [createdItineraryId, setCreatedItineraryId] = useState<string | null>(null)
  const [selectedDestinations, setSelectedDestinations] = useState<string[]>([])

  function handleCreateItinerary(e: React.FormEvent) {
    e.preventDefault()
    createMutation.mutate(
      { data: { name_itinerary: itineraryName } },
      {
        onSuccess: (createdItinerary) => {
          setCreatedItineraryId(createdItinerary.id)
          toast.success("Itinerario creato con successo!")               
          queryClient.invalidateQueries({ queryKey: ['itineraries'] })
          setTimeout(() => { navigate({ to: "/admin/itineraries" }) }, 2000)

        },
      }
    )
  }

  function toggleDestination(destId: string) {
    setSelectedDestinations(prev =>
      prev.includes(destId) ? prev.filter(id => id !== destId) : [...prev, destId]
    )
  }

  function handleAddDestinationsToItinerary() {
    if (!createdItineraryId || selectedDestinations.length === 0) return
    selectedDestinations.forEach(destId => {
      updateDestinationMutation.mutate(
        {
          itinerary_id: createdItineraryId,
          destination_id: destId,
        },
        {
          onSuccess: () => {
            toast.success("Destinazione aggiunta con successo!")
            setTimeout(() => { navigate({ to: "/admin/itineraries" })}, 2000)
          },
          onError: (err) => {
            console.error('Errore aggiungendo destinazione', err)
          },
        }
      )
    })
  }

  function getDestinationName(destId: string) {
    return destinations?.find((d: Destination) => d.id === destId)?.name_destination || destId
  }

  return (
    <div className="p-6 flex flex-col h-full w-full dark:bg-gray-900">
      <Card className="p-6 flex flex-col h-full w-full dark:bg-gray-900 mb-6">
        <CardHeader>
          <CardTitle className="text-center text-2xl font-bold text-blue-600">Crea Itinerario</CardTitle>
          <CardDescription className="text-center">
            Inserisci un nome per l'itinerario
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleCreateItinerary} className="flex space-x-4">
            <Input
              type="text"
              value={itineraryName}
              onChange={e => setItineraryName(e.target.value)}
              required
              placeholder="Nome itinerario"
            />
            <Button type="submit" className="bg-blue-600 text-white hover:bg-blue-700">Crea</Button>
          </form>
          {createMutation.isSuccess && <p className="text-blue-600 mt-2">Itinerario creato con successo!</p>}
          {createMutation.isError && <p className="text-red-600 mt-2">Errore: {createMutation.error?.message}</p>}
        </CardContent>
      </Card>

      {createdItineraryId && (
        <Card className="p-6 flex flex-col h-full w-full dark:bg-gray-900">
          <CardHeader>
            <CardTitle className="text-center text-2xl font-bold text-blue-600">Aggiungi Destinazioni</CardTitle>
            <CardDescription className="text-center">
              Seleziona le destinazioni da aggiungere all'itinerario
            </CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold mb-2">Destinazioni disponibili</h3>
              {isLoading && <p>Caricamento destinazioni...</p>}
              {isError && <p className="text-red-600">Errore nel caricamento</p>}
              <ul className="space-y-2">
                {destinations?.map((dest: Destination) => (
                  <li key={dest.id} className="flex justify-between items-center border p-2 rounded">
                    <span>{dest.name_destination}</span>
                    <Button
                      type="button"
                      size="sm"
                      onClick={() => toggleDestination(dest.id)}
                      className={`text-white ${selectedDestinations.includes(dest.id) ? 'bg-cyan-500' : 'bg-cyan-400'} hover:bg-cyan-600`}
                    >
                      {selectedDestinations.includes(dest.id) ? '✔️' : '➕'}
                    </Button>
                  </li>
                ))}
              </ul>
              {selectedDestinations.length > 0 && (
                <Button
                  type="button"
                  className="mt-4 bg-blue-600 text-white hover:bg-blue-700"
                  onClick={handleAddDestinationsToItinerary}
                >
                  Aggiungi destinazioni all'itinerario
                </Button>
              )}
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-2">Destinazioni selezionate</h3>
              {selectedDestinations.length === 0 && <p>Nessuna destinazione selezionata</p>}
              <ul className="space-y-2">
                {selectedDestinations.map(destId => (
                  <li key={destId} className="flex justify-between items-center border p-2 rounded">
                    <span>{getDestinationName(destId)}</span>
                    <Button
                      type="button"
                      size="sm"
                      className="bg-blue-600 text-white hover:bg-blue-700"
                      onClick={() => toggleDestination(destId)}
                    >
                      ❌
                    </Button>
                  </li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
