import { useMutation, useQueryClient } from '@tanstack/react-query'

import { useAppForm } from '@/hooks/form'
import { toast } from 'sonner'
import { searchDestination } from '@/service/destination-service'

import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Button } from '@/components/ui/button'
import { ChevronsDown, Eraser } from 'lucide-react'
import React from 'react'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'

export type Itinerary = {
  id: string
  name_itinerary: string
}

export type Destination = {
  id: string
  name: string
  continent: string
  type_destination: 'Divertente' | 'Romantica'
  latitude: number
  longitude: number
  is_enabled: boolean
  img_url: string | null
  itineraries: Itinerary[]
}

type Props = {
  onDataDestinationUpdate: (destinations: Destination[]) => void
}

export function DestinationSearchbar({ onDataDestinationUpdate }: Props) {
  const queryClient = useQueryClient()
  const mutation = useMutation({
    mutationFn: searchDestination,
    onSuccess: (data: Destination[]) => {
      onDataDestinationUpdate(data)
      queryClient.invalidateQueries({ queryKey: ['destinations'] })
    },
    onError: (error: any) => {
      toast.error(error?.message || 'Errore durante la ricerca', { position: 'top-center' })
    },
  })

  const handleReset = () => {
            onDataDestinationUpdate([])
            form.reset()
            queryClient.refetchQueries({queryKey: ["destinations"]})
        }

  const form = useAppForm({
    defaultValues: {
      continent: undefined,
      type_destination: undefined,
    },
    onSubmit: () => {
      const continent = form.state.values.continent || undefined
      const typeDest = form.state.values.type_destination || undefined

      mutation.mutate({ continent, type: typeDest })
    },
  })

  return (
      <form
        onSubmit={(e) => {
          e.preventDefault()
          e.stopPropagation()
          form.handleSubmit()
        }}
        className="flex flex-wrap items-center justify-center  sm:gap-11 gap-4"
      >
        
        <TypeSelect form={form} />
        <ContinentSelect form={form} />

      <Button
        type="submit"
        className="relative bg-gradient-to-r from-cyan-300 to-sky-400 text-blue-900 font-extrabold tracking-wide px-8 py-4 rounded-full shadow-xl overflow-hidden transition-all duration-300 ease-out hover:scale-105 hover:shadow-cyan-400/70">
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

function TypeSelect({ form }: { form: any }) {
  const type_destination = ['Divertente', 'Romantica']
  const [open, setOpen] = React.useState(false)

  return (
    <Popover open={open} onOpenChange={setOpen} >
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-[180px] bg-white text-blue-900 font-bold tracking-wide border border-white/30 shadow-[0_4px_15px_rgba(255,255,255,0.4)] rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-[0_6px_20px_rgba(255,255,255,0.5)] focus:outline-none focus:ring-2 focus:ring-cyan-300 flex justify-between items-center"
        >
          <span className="truncate text-[#1b2a41] font-bold">
            {form?.state?.values?.type_destination || 'Select Type'}
          </span>
          <ChevronsDown className="opacity-80" />
        </Button>
      </PopoverTrigger>

      <PopoverContent className="z-[2000] w-full p-4 rounded-xl backdrop-blur-md border border-white/30 shadow-xl flex flex-col gap-4">
        <form.AppField name="type_destination">
          {(field: any) => (
            <field.SearchAndSelect
              label="Select type"
              options={type_destination.map((con) => ({ label: con, value: con }))}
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

function ContinentSelect({ form }: { form: any }) {
  const continents = ['Europe', 'North America','Central America', 'South America', 'Africa','Asia', 'Oceania']
  const [open, setOpen] = React.useState(false)

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-[180px] bg-white text-blue-900 font-bold tracking-wide border border-white/30 shadow-[0_4px_15px_rgba(255,255,255,0.4)] rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-[0_6px_20px_rgba(255,255,255,0.5)] focus:outline-none focus:ring-2 focus:ring-cyan-300 flex justify-between items-center"
        >
          <span className="truncate text-[#1b2a41] font-bold">
            {form?.state?.values?.continent || 'Select Continent'}
          </span>
          <ChevronsDown className="opacity-80" />
        </Button>
      </PopoverTrigger>

      <PopoverContent className="z-[2000] w-full p-4 rounded-xl backdrop-blur-md border border-white/30 shadow-xl flex flex-col gap-4">
        <form.AppField name="continent">
          {(field: any) => (
            <field.SearchAndSelect
              label="Search continent"
              options={continents.map((con) => ({ label: con, value: con }))}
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
