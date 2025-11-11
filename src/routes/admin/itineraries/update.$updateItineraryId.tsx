import { createFileRoute, Link, useNavigate } from '@tanstack/react-router'
import { queryClient } from '@/integrations/tanstack-query/root-provider'
import {itineraryDetailQuery, removeDestinationMutationOptions, updateItineraryDestinationMutationOptions, updateItineraryMutationOptions} from '@/service/itinerary-admin'
import { useMutation, useQuery, useSuspenseQuery } from '@tanstack/react-query'
import { useAppForm } from "@/hooks/form"
import { z } from "zod"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { toast } from "sonner"
import { Button } from '@/components/ui/button'
import { destinationsQueryOptions } from '@/service/destination-admin'
import type { Destination } from './create'
import { useState } from 'react'

export const Route = createFileRoute('/admin/itineraries/update/$updateItineraryId')({
  loader: async ({ params, context }) => {
    const { updateItineraryId } = params
    await context.queryClient.ensureQueryData(itineraryDetailQuery(updateItineraryId))
    return { updateItineraryId }
  },
  component: RouteComponent,
    staticData: {
      bread: {
        title: "Itinerary update"
      } 
    }
})

export function RouteComponent() {
  const navigate = useNavigate()
  const { updateItineraryId } = Route.useLoaderData()
  const { data: itinerary } = useSuspenseQuery(itineraryDetailQuery(updateItineraryId))
  const { data: destinations, isLoading, isError } = useQuery(destinationsQueryOptions())
  const [selectedDestinations, setSelectedDestinations] = useState<string[]>([])
  const mutation = useMutation(updateItineraryMutationOptions())  
  const updateDestinationMutation = useMutation(updateItineraryDestinationMutationOptions())
  const removeDestinationMutation = useMutation(removeDestinationMutationOptions())
  const schema = z.object({
    name_itinerary: z.string().min(1, "Field Required"),
  })
  const form = useAppForm({
    defaultValues: {
      name_itinerary: itinerary.name_itinerary ?? "",
    },
    validators: { onChange: schema },
    onSubmit: async ({ value }) => {
      mutation.mutate(
        { itinerary_id: updateItineraryId, data: value },
        {
          onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['itineraries', updateItineraryId] })
            toast.success("Itinerary successfully updated!")
            // setTimeout(() => navigate({ to: "/admin/itineraries" }), 2000)
          },
          onError: (err: any) => {
            toast.error(err?.message ?? "Error updating")
          }
        }
      )
    },
  })
  function toggleDestination(destId: string) {
    setSelectedDestinations(prev =>
      prev.includes(destId) ? prev.filter(id => id !== destId) : [...prev, destId]
    )
  }
  function handleAddDestinationsToItinerary() {
    if (!updateItineraryId || selectedDestinations.length === 0) return
    selectedDestinations.forEach(destId => {
      updateDestinationMutation.mutate(
        { itinerary_id: updateItineraryId, destination_id: destId },
        {onSuccess: () => {
          toast.success("Destination added successfully!"),
          queryClient.invalidateQueries({queryKey: ["itinerary"]}),
          queryClient.invalidateQueries({queryKey: ["destinations"]})
        },
        onError: (err) => console.error('Error adding destination', err)}
      )
    })
    setSelectedDestinations([])
  }
  function getDestinationName(destId: string) {
    return destinations?.find((d: Destination) => d.id === destId)?.name_destination || destId
  }
  function handleRemoveDestination(destination_id: string) {
    removeDestinationMutation.mutate(
      { itinerary_id: updateItineraryId, destination_id: destination_id },
      {onSuccess: () => {
        toast.success("Destination removed successfully!"),
        queryClient.invalidateQueries({queryKey: ["itinerary"]}),
        queryClient.invalidateQueries({queryKey: ["destinations"]})
      },
      onError: (err) => console.error('Error removing destination', err)}
    )
  }
  return (
    <form
      className="p-6 flex flex-col h-full w-full dark:bg-gray-900"
      onSubmit={(e) => {
        e.preventDefault()
        e.stopPropagation()
        form.handleSubmit()
      }}
    >
      <Card className="p-6 flex flex-col h-full w-full bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 transition-all hover:scale-[1.01] hover:shadow-2xl">
        <CardHeader className="border-b border-gray-200 dark:border-gray-700 pb-4">
          <div className="flex items-center justify-between">
            <Button
              type="button"
              onClick={() => {
                toast.success("Ritorno alla dashboard")
                setTimeout(() => navigate({ to: "/admin/itineraries" }), 1000)
              }}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg shadow hover:bg-blue-700 transition disabled:opacity-50"
            >
              Itineraries Dashboard
            </Button>
            <CardTitle className="absolute left-1/2 transform -translate-x-1/2 text-4xl font-extrabold text-blue-600 dark:text-blue-400">
              Update Itinerary
            </CardTitle>
          </div>
          <CardDescription className="text-center text-gray-600 dark:text-gray-300 mt-1">
            Update name, add and remove destinations
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6 mt-4">
          <div className='grid grid-cols-3 w-full gap-15'>
            <form.AppField name="name_itinerary">
              {(field) => (
                <div className="col-span-2">
                  <field.TextField placeholder="Itinerary Name" label="Itinerary Name" />
                </div>
              )}
            </form.AppField>
            <form.AppForm>
              <form.SubscribeButton
                label="Update"
                className="bg-blue-600 col-span-1 cursor-pointer text-white py-3 self-end rounded-md shadow hover:bg-blue-700 transition disabled:opacity-50"
              />
            </form.AppForm>
          </div>
          <div className="grid grid-cols-3 gap-1  mt-10 border-gray-200 dark:border-gray-700 items-stretch">
            {/* --- COLONNA 1 --- */}
            <div className="col-span-1 flex flex-col justify-between border-r border-gray-200 dark:border-gray-700 p-4 min-h-[500px]">
              <div>
                <h3 className="font-semibold mb-2">Destinations</h3>
                {itinerary.destinations && itinerary.destinations.length > 0 && (
                  <ul className="space-y-1 mb-2">
                    {itinerary.destinations.map((d: Destination) => (
                      <li
                        key={d.id}
                        className="flex justify-between items-center hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md px-3 py-1.5 transition-colors"
                      >
                        <span>{d.name_destination}</span>
                        <div className="gap-5 inline-flex items-center">
                          <Link
                            to={`/admin/destinations/update/$updateDestinationId`}
                            params={{ updateDestinationId: d.id }}
                            className="text-white bg-blue-600 px-3 py-1 rounded hover:bg-blue-700 transition"
                          >
                            Update
                          </Link>
                          <Button
                            type="button"
                            size="sm"
                            onClick={() => handleRemoveDestination(d.id)}
                            className="bg-red-600 text-white px-2.5 py-1 cursor-pointer rounded hover:bg-blue-700 transition"
                          >
                            ❌
                          </Button>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            {/* --- COLONNA 2 --- */}
            <div className="col-span-1 flex flex-col justify-between border-r border-gray-200 dark:border-gray-700 p-4 min-h-[500px]">
              <div>
                <h3 className="text-base font-extrabold text-blue-600 dark:text-blue-400">Update</h3>
                <div className="mt-4 text-gray-700 dark:text-gray-200">
                  {isLoading && <p>Loading Destinations...</p>}
                  {isError && <p className="text-red-600">Loading Error</p>}
                  <ul className="space-y-2">
                    {(destinations ?? [])
                      .filter(
                        (dest: Destination) =>
                          !itinerary.destinations.some((d: Destination) => d.id === dest.id)
                      )
                      .map((dest: Destination) => (
                        <li
                          key={dest.id}
                          className="flex justify-between items-center rounded-md px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                        >
                          <span>{dest.name_destination}</span>
                          <Button
                            type="button"
                            size="sm"
                            onClick={() => toggleDestination(dest.id)}
                            className={`text-white px-2.5 py-1 rounded cursor-pointer ${
                              selectedDestinations.includes(dest.id)
                                ? "bg-green-600 hover:bg-green-700"
                                : "bg-blue-600 hover:bg-blue-700"
                            } transition`}
                          >
                            {selectedDestinations.includes(dest.id) ? "✓" : "+"}
                          </Button>
                        </li>
                      ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* --- COLONNA 3 --- */}
            <div className="col-span-1 flex flex-col justify-between p-4 min-h-[500px]">
              <div>
                <h3 className="text-lg font-semibold mb-2">Selected Destinations</h3>
                {selectedDestinations.length === 0 && <p>No Destination Selected</p>}
                <ul className="space-y-2 mr-3">
                  {selectedDestinations.map(destId => (
                    <li
                      key={destId}
                      className="flex justify-between items-center rounded-md px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors border border-gray-100 dark:border-gray-700"
                    >
                      <span>{getDestinationName(destId)}</span>
                      <Button
                        type="button"
                        size="sm"
                        className="bg-red-600 text-white px-2.5 py-1 cursor-pointer rounded hover:bg-red-700 transition"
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
                    className="mt-4 w-full bg-blue-600 text-white cursor-pointer py-2 rounded-md hover:bg-blue-700 transition"
                    onClick={handleAddDestinationsToItinerary}
                  >
                    Add Destinations
                  </Button>
                )}
              </div>
            </div>
          </div>

        </CardContent>
        <CardFooter className="flex flex-col gap-3 mt-4">
          <Button
            type="button"
            onClick={() => {toast.success("Ritorno alla dashboard"), setTimeout(() => navigate({ to: "/admin/itineraries" }), 1000)}}  
            className="bg-blue-600 text-white px-6 py-3 cursor-pointer rounded-lg shadow hover:bg-blue-700 transition disabled:opacity-50"
          > 
            Itineraries Dashboard
          </Button>
        </CardFooter>
      </Card>
    </form>
  )
}
