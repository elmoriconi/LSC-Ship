import { useMutation, useQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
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

export type Destination = {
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
      {onSuccess: (createdItinerary) => {
          setCreatedItineraryId(createdItinerary.id)
          toast.success("Itinerary created successfully!")               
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
          onSuccess: () => toast.success("Destination added successfully!"),
          onError: (err) => console.error('Error adding destination', err),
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
            New Itinerary
          </CardTitle>
          <CardDescription className="text-center text-gray-600 dark:text-gray-300 mt-1">
            Insert name, field required.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 mt-4">
          <form onSubmit={handleCreateItinerary} className="flex gap-4">
            <Input
              type="text"
              value={itineraryName}
              onChange={e => setItineraryName(e.target.value)}
              required
              placeholder="Name"
              className="flex-1 p-3 rounded-xl border border-gray-300 shadow-sm hover:shadow-md focus:outline-none transition"
            />
            <Button type="submit" className="bg-blue-600 text-white cursor-pointer px-4 py-2 rounded-xl hover:bg-blue-700 transition">
              Create Itinerary
            </Button>
          </form>
          {createMutation.isSuccess && <p className="text-blue-600 mt-2">Itinerary created successfully!</p>}
          {createMutation.isError && <p className="text-red-600 mt-2">Error: {createMutation.error?.message}</p>}
        </CardContent>
      </Card>

      {/* Card Aggiungi Destinazioni */}
      {createdItineraryId && (
        <Card className="p-6 flex flex-col w-full max-w-4xl mx-auto bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 transition-all hover:scale-[1.01] hover:shadow-2xl">
          <CardHeader className="border-b border-gray-200 dark:border-gray-700 pb-4">
            <CardTitle className="text-center text-3xl font-extrabold text-blue-600 dark:text-blue-400">
              Add Destinations
            </CardTitle>
            <CardDescription className="text-center text-gray-600 dark:text-gray-300 mt-1">
              Select destinations
            </CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-6 mt-4 text-gray-700 dark:text-gray-200">
            <div>
              <h3 className="text-lg font-semibold mb-2">All available destinations</h3>
              {isLoading && <p>Loading...</p>}
              {isError && <p className="text-red-600">Error loading data</p>}
              <ul className="space-y-2">
                {destinations?.map((dest: Destination) => (
                  <li key={dest.id} className="flex justify-between items-center rounded-md px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors border border-gray-100 dark:border-gray-700">
                    <span>{dest.name_destination}</span>
                    <Button
                      type="button"
                      size="sm"
                      onClick={() => toggleDestination(dest.id)}
                      className={`text-white px-2 py-1 rounded cursor-pointer ${selectedDestinations.includes(dest.id) ? "bg-green-600 hover:bg-green-700" : "bg-blue-600 hover:bg-blue-700"} transition`}
                    >
                      {selectedDestinations.includes(dest.id) ? "✓" : "+"}
                    </Button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Destinazioni selezionate */}
            <div>
              <h3 className="text-lg font-semibold mb-2">Selected</h3>
              {selectedDestinations.length === 0 && <p>No destination selected</p>}
              <ul className="space-y-2">
                {selectedDestinations.map(destId => (
                  <li key={destId} className="flex justify-between items-center rounded-md px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors border border-gray-100 dark:border-gray-700">
                    <span>{getDestinationName(destId)}</span>
                    <Button
                      type="button"
                      size="sm"
                      className="self-start bg-red-600 text-white px-3 py-1 text-sm rounded hover:bg-red-700 transition cursor-pointer"
                      onClick={() => toggleDestination(destId)}
                    >
                      ❌
                    </Button>
                  </li>
                ))}
              </ul>
              {selectedDestinations.length > 0 && (
                <Button
                  type="button"
                  className="mt-4 w-full bg-blue-600 text-white cursor-pointer py-2 rounded-xl hover:bg-blue-700 transition"
                  onClick={handleAddDestinationsToItinerary}
                >
                  Add Destinations
                </Button>
              )}
            </div>
          </CardContent>
          <CardFooter>
            {/* Bottone per tornare alla lista itinerari */}
              <Button
                type="button"
                className="mt-6 w-full bg-blue-600 text-white py-2 cursor-pointer rounded-xl hover:bg-gray-600 transition"
                onClick={() => navigate({ to: "/admin/itineraries" })}
              >
                Itineraries Dashboard
              </Button>
          </CardFooter>
        </Card>
      )}

    </div>
  )
}
