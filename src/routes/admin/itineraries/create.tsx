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
  staticData: {
    bread: {
      title: "Itinerary create"
    }
  }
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
        { itinerary_id: createdItineraryId, destination_id: destId },
        {
          onSuccess: () => toast.success("Destinazione aggiunta con successo!"),
          onError: (err) => console.error('Errore aggiungendo destinazione', err),
        }
      )
    })
    setSelectedDestinations([])
  }

  function getDestinationName(destId: string) {
    return destinations?.find((d: Destination) => d.id === destId)?.name_destination || destId
  }

  return (
    <div className="p-6 flex flex-col h-full w-full dark:bg-gray-900 space-y-6">

      {/* Card Creazione Itinerario */}
      <Card className="p-6 flex flex-col w-full max-w-4xl mx-auto bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 transition-all hover:scale-[1.01] hover:shadow-2xl">
        <CardHeader className="border-b border-gray-200 dark:border-gray-700 pb-4">
          <CardTitle className="text-center text-3xl font-extrabold text-blue-600 dark:text-blue-400">
            Crea Itinerario
          </CardTitle>
          <CardDescription className="text-center text-gray-600 dark:text-gray-300 mt-1">
            Inserisci un nome per l'itinerario
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 mt-4">
          <form onSubmit={handleCreateItinerary} className="flex gap-4">
            <Input
              type="text"
              value={itineraryName}
              onChange={e => setItineraryName(e.target.value)}
              required
              placeholder="Nome itinerario"
              className="flex-1 p-3 rounded-xl border border-gray-300 shadow-sm hover:shadow-md focus:outline-none transition"
            />
            <Button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded-xl hover:bg-blue-700 transition">
              Crea
            </Button>
          </form>
          {createMutation.isSuccess && <p className="text-blue-600 mt-2">Itinerario creato con successo!</p>}
          {createMutation.isError && <p className="text-red-600 mt-2">Errore: {createMutation.error?.message}</p>}
        </CardContent>
      </Card>

      {/* Card Aggiungi Destinazioni */}
      {createdItineraryId && (
        <Card className="p-6 flex flex-col w-full max-w-4xl mx-auto bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 transition-all hover:scale-[1.01] hover:shadow-2xl">
          <CardHeader className="border-b border-gray-200 dark:border-gray-700 pb-4">
            <CardTitle className="text-center text-3xl font-extrabold text-blue-600 dark:text-blue-400">
              Aggiungi Destinazioni
            </CardTitle>
            <CardDescription className="text-center text-gray-600 dark:text-gray-300 mt-1">
              Seleziona le destinazioni da aggiungere all'itinerario
            </CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-6 mt-4 text-gray-700 dark:text-gray-200">

            
            <div>
              <h3 className="text-lg font-semibold mb-2">Destinazioni disponibili</h3>
              {isLoading && <p>Caricamento destinazioni...</p>}
              {isError && <p className="text-red-600">Errore nel caricamento</p>}
              <ul className="space-y-2">
                {destinations?.map((dest: Destination) => (
                  <li key={dest.id} className="flex justify-between items-center rounded-md px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors border border-gray-100 dark:border-gray-700">
                    <span>{dest.name_destination}</span>
                    <Button
                      type="button"
                      size="sm"
                      onClick={() => toggleDestination(dest.id)}
                      className={`text-white px-2 py-1 rounded ${selectedDestinations.includes(dest.id) ? 'bg-cyan-500 hover:bg-cyan-600' : 'bg-cyan-400 hover:bg-cyan-500'} transition`}
                    >
                      {selectedDestinations.includes(dest.id) ? '✔️' : '➕'}
                    </Button>
                  </li>
                ))}
              </ul>
              {selectedDestinations.length > 0 && (
                <Button
                  type="button"
                  className="mt-4 w-full bg-blue-600 text-white py-2 rounded-xl hover:bg-blue-700 transition"
                  onClick={handleAddDestinationsToItinerary}
                >
                  Aggiungi destinazioni all'itinerario
                </Button>
              )}
            </div>

            {/* Destinazioni selezionate */}
            <div>
              <h3 className="text-lg font-semibold mb-2">Destinazioni selezionate</h3>
              {selectedDestinations.length === 0 && <p>Nessuna destinazione selezionata</p>}
              <ul className="space-y-2">
                {selectedDestinations.map(destId => (
                  <li key={destId} className="flex justify-between items-center rounded-md px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors border border-gray-100 dark:border-gray-700">
                    <span>{getDestinationName(destId)}</span>
                    <Button
                      type="button"
                      size="sm"
                      className="bg-blue-600 text-white px-2 py-1 rounded hover:bg-blue-700 transition"
                      onClick={() => toggleDestination(destId)}
                    >
                      ❌
                    </Button>
                  </li>
                ))}
              </ul>

              {/* Bottone per tornare alla lista itinerari */}
              <Button
                type="button"
                className="mt-6 w-full bg-gray-500 text-white py-2 rounded-xl hover:bg-gray-600 transition"
                onClick={() => navigate({ to: "/admin/itineraries" })}
              >
                Torna alla lista itinerari
              </Button>
            </div>

          </CardContent>
        </Card>
      )}

    </div>
  )
}
