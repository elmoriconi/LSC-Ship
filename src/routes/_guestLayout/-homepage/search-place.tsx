import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { useAppForm } from "@/hooks/form"
import { destinationsListPlaces } from "@/service/destination-admin"
import { limitInfoDestination } from "@/service/destination-service"
import { placesQueryOptions } from "@/service/place-admin"
import { useQuery, useQueryClient, useSuspenseQuery } from "@tanstack/react-query"
import { ChevronsDown, Eraser } from "lucide-react"
import { useState } from "react"
import { useEffect } from "react"

export type Place = {
  destination_id: string
  name_destination: string
  id: string
  name_place: string
  img_url: string
  is_enabled: boolean
}

type Props = {
  onDataPlaceUpdate: (places: Place[]) => void
}

export function PlaceSearchbar({ onDataPlaceUpdate }: Props) {
  const queryClient = useQueryClient()
  const [selectedDestination, setSelectedDestination] = useState<string | undefined>(undefined)

  const { data: places } = useSuspenseQuery(placesQueryOptions())

  const form = useAppForm({
    defaultValues: { destination_id: undefined },
    onSubmit: () => {
      const destination_id = form.state.values.destination_id
      if (!destination_id) {
        setSelectedDestination(undefined)
        return
      }

      setSelectedDestination(destination_id)
    },
  })

  // Mostra tutti i posti 
  useEffect(() => {
    if (places && selectedDestination === undefined) {
      onDataPlaceUpdate(places)
    }
  }, [places, selectedDestination])


  const handleReset = () => {
            onDataPlaceUpdate(places)
            form.reset()
            queryClient.refetchQueries({queryKey: ["places"]})
        }

  // Fetch dei posti filtrati quando selectedDestination è definito
  useEffect(() => {
    if (!selectedDestination) return

    const fetchFilteredPlaces = async () => {
      try {
        const filteredPlaces = await queryClient.fetchQuery(
          destinationsListPlaces(selectedDestination)
        )
        const result = filteredPlaces?.data || filteredPlaces
        if (result) {
          onDataPlaceUpdate(result)
        }
      } catch (err) {
        console.error("Errore fetch filtered places:", err)
      }
    }

    fetchFilteredPlaces()
  }, [selectedDestination])

  

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        e.stopPropagation()
        form.handleSubmit()
      }}
      className="flex flex-wrap items-center justify-between gap-4"
    >
      <DestinationSelect form={form} />
      <Button
        type="submit"
        className="relative bg-gradient-to-r from-cyan-300 to-sky-400 text-[#1b2a41] font-extrabold tracking-wide px-8 py-4 rounded-full shadow-xl overflow-hidden transition-all duration-300 ease-out hover:scale-105 hover:shadow-cyan-400/70"
      >
        Search
      </Button>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={handleReset} 
              className=" w-[120px] h-[37px]  relative bg-gradient-to-r from-slate-300 to-slate-200 text-blue-900 font-extrabold tracking-wide px-8 py-4 rounded-full  overflow-hidden transition-all duration-300 ease-out hover:scale-105 hover:shadow--400/70">
              Reset
              <Eraser className="w-5 h-5 dark:text-gray-300" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>Erase Filters</p>
          </TooltipContent>
        </Tooltip>
    </form>
  )
}
export function DestinationSelect({ form }: { form: any }) {
  const { data: destinations } = useQuery(limitInfoDestination())
  const [open, setOpen] = useState(false)
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-[200px] bg-white text-[#1b2a41] font-bold tracking-wide border border-white/30 shadow-[0_4px_15px_rgba(255,255,255,0.4)] rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-[0_6px_20px_rgba(255,255,255,0.5)] focus:outline-none focus:ring-2 focus:ring-cyan-300 flex justify-between items-center">
          <span className="truncate text-[#344767] font-bold">
            {destinations?.find(
              (d: any) => d.id === form?.state?.values?.destination_id
            )?.name_destination || 'Select Destination'}
          </span>
          <ChevronsDown className="opacity-80" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="z-[2000] w-full p-4 rounded-xl backdrop-blur-md border border-white/30 shadow-xl flex flex-col gap-4">
        <form.AppField name="destination_id">
          {(field: any) => (
            <field.SearchAndSelect
              label="Select destination"
              options={destinations?.map((con: any) => ({
                label: con.name_destination,
                value: con.id,
              })) || []}
              value={field.value}
              onOptionSelected={(option: any) => {
                if (!option) return
                field.setValue(option.value)
                setOpen(false)
              }}
            />
          )}
        </form.AppField>
      </PopoverContent>
    </Popover>
  )
}
