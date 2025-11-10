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
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { ChevronsDown } from 'lucide-react'
import { itinerariesQuery } from '@/service/itinerary-service'
import type { Itinerary } from '@/components/search-itinerary-combobox'
import { shipsLimitInfoQueryOptions } from '@/service/ship-admin'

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
  const { data: itineraries } = useSuspenseQuery(itinerariesQuery());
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
    <form onSubmit={handleSubmit} className="p-6 flex flex-col h-full w-full">
      <Card className="p-8 flex flex-col h-full w-full shadow-2xl rounded-3xl bg-white border border-gray-100 transition-transform hover:scale-[1.01] hover:shadow-3xl">
        <CardHeader className="mb-6">
          <CardTitle className="text-center text-3xl font-extrabold text-blue-700 tracking-wide">
            New Cruise
          </CardTitle>
          <CardDescription className='text-center text-gray-500'>
            The following fields are required, make sure to fill them all.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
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
            <Label htmlFor="ship_id" className="text-gray-700 font-medium mb-2">
              Ship
            </Label>
            <Popover open={openShip} onOpenChange={setOpenShip}>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  role="combobox"
                  className=" w-100 bg-white cursor-pointer text-[#1b2a41] font-bold tracking-wide border border-slate-100 shadow-[0_4px_15px_rgba(255,255,255,0.4)] rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-[0_6px_20px_rgba(255,255,255,0.5)] focus:outline-none focus:ring-2 focus:ring-cyan-300 ">
                  <span className="truncate text-[#1b2a41]">
                    {formData.ship_id 
                      ? ships?.find((ship: Ship) => ship.id === formData.ship_id)?.name_ship
                      : "Select ship"}
                  </span>
                  <ChevronsDown className="opacity-80" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-full p-4 rounded-xl bg-white/95 backdrop-blur-md border border-white/30 shadow-xl flex flex-col gap-2">
                {ships.map((ship: Ship) => (
                  <button key={ship.id} type="button" onClick={() => {{setFormData(prev => ({ ...prev, ship_id: ship.id}))}; setOpenShip(false)}}>
                    {ship.name_ship}
                  </button>
                ))}
              </PopoverContent>
            </Popover>
          </div>
          <div className={wrapperClass}>
            <Label htmlFor="itinerary_id" className="text-gray-700 font-medium mb-2">
              Itinerary
            </Label>
            <Popover open={openItinerary} onOpenChange={setOpenItinerary}>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  role="combobox"
                  className=" w-100 bg-white cursor-pointer text-[#1b2a41] font-bold tracking-wide border border-slate-100 shadow-[0_4px_15px_rgba(255,255,255,0.4)] rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-[0_6px_20px_rgba(255,255,255,0.5)] focus:outline-none focus:ring-2 focus:ring-cyan-300 ">
                  <span className="truncate text-[#1b2a41]">
                    {formData.itinerary_id 
                      ? itineraries?.find((it: Itinerary) => it.id === formData.itinerary_id)?.name_itinerary
                      : "Select itinerary"}
                  </span>
                  <ChevronsDown className="opacity-80" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-full p-4 rounded-xl bg-white/95 backdrop-blur-md border border-white/30 shadow-xl flex flex-col gap-2">
                {itineraries.map((it: Itinerary) => (
                  <button key={it.id} type="button" onClick={() => {{setFormData(prev => ({ ...prev, itinerary_id: it.id}))}; setOpenItinerary(false)}}>
                    {it.name_itinerary}
                  </button>
                ))}
              </PopoverContent>
            </Popover>
          </div>
        </CardContent>
        <CardFooter className="flex flex-col space-y-3 mt-4">
          <Button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-bold py-3 rounded-2xl shadow-lg hover:scale-105 hover:shadow-xl transition-transform"
          >
            Create Cruise
          </Button>

          {mutation.isError && (
            <p className="text-red-600 text-center font-medium">{mutation.error?.message}</p>
          )}
          {mutation.isSuccess && (
            <p className="text-green-600 text-center font-medium">Crociera creata con successo!</p>
          )}
        </CardFooter>

      </Card>
    </form>
  )
}

