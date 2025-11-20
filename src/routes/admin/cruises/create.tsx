import { createCruiseMutationOptions } from '@/service/cruise-admin-service'
import { useMutation, useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useState } from 'react'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { queryClient } from '@/integrations/tanstack-query/root-provider'
import { toast } from 'sonner'
import { ChevronsDown } from 'lucide-react'
import { shipsLimitInfoQueryOptions } from '@/service/ship-admin'
import { itinerariesQueryOptions } from '@/service/itinerary-admin'

export const Route = createFileRoute('/admin/cruises/create')({
  component: RouteComponent,
  staticData: {
    bread: {
      title: "Create Cruise"
    }
  }
})

type Ship = {
  name_ship: string,
  id: string
}

type newCruise = {
  ship_id: string
  itinerary_id: string
  name_cruise: string
  date_start: string
  date_end: string
  type_cruise: "Per famiglia e bambini" | "Luna di miele tradizionale" | "Per famiglia" | "Luna di miele alternativa" | null
}

function RouteComponent() {
  const mutation = useMutation(createCruiseMutationOptions())
  const { data: itineraries } = useSuspenseQuery(itinerariesQueryOptions());
  const { data: ships } = useSuspenseQuery(shipsLimitInfoQueryOptions())
  const navigate = useNavigate()
  const [openItinerary, setOpenItinerary] = useState(false);
  const [openShip, setOpenShip] = useState(false);
  const [formData, setFormData] = useState<newCruise>({
    name_cruise: '',
    date_start: '',
    date_end: '',
    type_cruise: null,
    ship_id: '',
    itinerary_id: '',
  })

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    mutation.mutate({ data: formData }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ['cruises'] })
        toast.success("Cruise created successfully!")
        setTimeout(() => { navigate({ to: "/admin/cruises" })}, 2000)
      },
      onError: () => toast.error("Error creating cruise"),
    })
  }

  const inputClass = "p-3 rounded-xl border border-gray-300 transition-all shadow-sm hover:shadow-md focus:outline-none"
  const wrapperClass = "flex flex-col space-y-3 relative"

  return (
    <form onSubmit={handleSubmit} className="p-6 flex flex-col py-10 w-full items-center">
      <Card className="p-8 flex flex-col h-full   sm:w-[900px] shadow-2xl rounded-3xl bg-white border border-gray-100 transition-transform hover:scale-[1.01] hover:shadow-3xl">
        <CardHeader className="mb-6">
          <CardTitle className="text-center text-3xl font-extrabold text-blue-700 tracking-wide">
            New Cruise
          </CardTitle>
          <CardDescription className='text-center text-gray-500'>
            The following fields are required, make sure to fill them all.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className={wrapperClass}>
            <Label htmlFor="name_cruise" className="text-gray-700 font-medium mb-2">
              Name
            </Label>
            <Input
              id="name_cruise"
              type="text"
              name="name_cruise"
              value={formData.name_cruise}
              onChange={handleChange}
              required
              className={inputClass}
            />
          </div> 
           <div className={wrapperClass}>
            <Label htmlFor="type_cruise" className="text-gray-700 font-medium mb-2">
              Type
            </Label>
            <Select
              value={formData.type_cruise ?? ''}
              onValueChange={value => setFormData(prev => ({ ...prev, type_cruise: value as newCruise["type_cruise"] }))}
            >
              <SelectTrigger className="p-3 rounded-xl border border-gray-300 hover:shadow-sm transition-shadow w-full cursor-pointer">
                <SelectValue placeholder="Seleziona tipo crociera" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Per famiglia e bambini">Per famiglia e bambini</SelectItem>
                <SelectItem value="Luna di miele tradizionale">Luna di miele tradizionale</SelectItem>
                <SelectItem value="Per famiglia">Per famiglia</SelectItem>
                <SelectItem value="Luna di miele alternativa">Luna di miele alternativa</SelectItem>
              </SelectContent>
            </Select>
          </div>   
          <div className={wrapperClass}>
            <Label htmlFor="date_start" className="text-gray-700 font-medium mb-2">
              Date Start
            </Label>
            <Input
              id="date_start"
              type="date"
              name="date_start"
              value={formData.date_start}
              onChange={handleChange}
              required
              className={inputClass}
            />
          </div>
          <div className={wrapperClass}>
            <Label htmlFor="date_end" className="text-gray-700 font-medium mb-2">
              Date End
            </Label>
            <Input
              id="date_end"
              type="date"
              name="date_end"
              value={formData.date_end}
              onChange={handleChange}
              required
              className={inputClass}
            />
          </div>
       
          <div className={wrapperClass}>
            <Label htmlFor="ship_id" className="text-gray-700 font-medium mb-2">
              Ship
            </Label>
            <div className="w-full relative">
              <button
                type="button"
                onClick={() => setOpenShip(prev => !prev)}
                className="p-3 rounded-xl border border-gray-300 hover:shadow-sm transition-shadow w-full text-left flex items-center justify-between cursor-pointer"
              >
                <span className="truncate text-[#1b2a41]">
                  {formData.ship_id
                    ? ships?.find((s: Ship) => s.id === formData.ship_id)?.name_ship
                    : "Select ship"}
                </span>
                <ChevronsDown className="opacity-80" />
              </button>

              {openShip && (
                <div className="absolute top-full left-0 w-full mt-2 p-3 rounded-xl bg-white/95 backdrop-blur-md border border-white/30 shadow-xl flex flex-col gap-2 z-50 max-h-60 overflow-auto">
                  {ships.map((s: Ship) => (
                    <button
                      key={s.id}
                      type="button"
                      className="text-left w-full p-2 rounded hover:bg-gray-100"
                      onClick={() => {
                        setFormData(prev => ({ ...prev, ship_id: s.id }));
                        setOpenShip(false);
                      }}
                    >
                      {s.name_ship}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
          <div className={wrapperClass}>
            <Label htmlFor="itinerary_id" className="text-gray-700 font-medium mb-2">
              Itinerary
            </Label>
            <div className="w-full relative">
              <button
                type="button"
                onClick={() => setOpenItinerary(prev => !prev)}
                className="p-3 rounded-xl border border-gray-300 hover:shadow-sm transition-shadow w-full text-left flex items-center justify-between cursor-pointer"
              >
                <span className="truncate text-[#1b2a41]">
                  {formData.itinerary_id
                    ? itineraries?.find((it: any) => it.id === formData.itinerary_id)?.name_itinerary
                    : "Select itinerary"}
                </span>
                <ChevronsDown className="opacity-80" />
              </button>

              {openItinerary && (
                <div
                  className="absolute top-full left-0 w-full mt-2 p-3 rounded-xl bg-white/95 backdrop-blur-md border border-white/30 shadow-xl flex flex-col gap-2 z-50 max-h-60 overflow-auto"
                >
                  {itineraries.map((it: any) => (
                    <button
                      key={it.id}
                      type="button"
                      className="text-left w-full p-2 rounded hover:bg-gray-100"
                      onClick={() => {
                        setFormData(prev => ({ ...prev, itinerary_id: it.id }));
                        setOpenItinerary(false);
                      }}
                    >
                      {it.name_itinerary}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex flex-col space-y-3 mt-4 mb-4">
          <Button
            type="submit"
            className="w-60 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-bold py-3 rounded-2xl shadow-lg hover:scale-105 hover:shadow-xl transition-transform"
          >
            Create Cruise
          </Button>
          {mutation.isError && (
            <p className="text-red-600 text-center font-medium">Error creating cruise</p>
          )}
          {mutation.isSuccess && (
            <p className="text-green-600 text-center font-medium">Cruise created successfully!</p>
          )}
        </CardFooter>

      </Card>
    </form>
  )
}

