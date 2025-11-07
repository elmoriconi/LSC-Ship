import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { ChevronsDown, Eraser } from "lucide-react"
import { useQuery, useQueryClient } from "@tanstack/react-query"
import { useState, useEffect } from "react"
import { useAppForm } from "@/hooks/form"
import { cabinsCruise } from "@/service/reservation-admin"

type Cruise = {
  cruise_id: string
  name_cruise: string
}

type Props = {
  cruises: Cruise[]
  onCruiseSelected: (cruiseId?: string, dataCruise?: any) => void
}

export function SearchReservations({ cruises, onCruiseSelected }: Props) {
  const queryClient = useQueryClient()
  const [selectedCruise, setSelectedCruise] = useState<string | undefined>()
  const [searchTriggered, setSearchTriggered] = useState(false)

//attiva la query solo se selectedCruise e searchTriggered sono definiti
 const { data: dataCruise, isFetching } = useQuery({
    ...cabinsCruise(selectedCruise!),
    enabled: !!selectedCruise && searchTriggered, 
  })

  // Quando la query ha successo passa i dati index
  useEffect(() => {
    if (dataCruise && selectedCruise) {
      onCruiseSelected(selectedCruise, dataCruise)
      setSearchTriggered(false) // resetta il flag
    }
  }, [dataCruise, selectedCruise])

  const form = useAppForm({
    defaultValues: { cruise_id: undefined },
    onSubmit: () => {
      const cruise_id = form.state.values.cruise_id
      if (!cruise_id) return
      setSelectedCruise(cruise_id)
      setSearchTriggered(true) // attiva la query
    },
  })

  const handleReset = () => {
    setSelectedCruise(undefined)
    form.reset()
    onCruiseSelected(undefined)
    queryClient.invalidateQueries({ queryKey: ["statsRes"] })
    queryClient.invalidateQueries({ queryKey: ["reservationsMarketing"] })
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        form.handleSubmit()
      }}
      className="flex flex-wrap items-center justify-between gap-4 mb-8"
    >
      <CruiseSelect form={form} cruises={cruises} />

      <Button
        type="submit"
        disabled={isFetching}
        className="relative cursor-pointer bg-gradient-to-r from-cyan-300 to-sky-400 text-[#1b2a41] font-extrabold tracking-wide px-8 py-4 rounded-full shadow-xl overflow-hidden transition-all duration-300 ease-out hover:scale-105 hover:shadow-cyan-400/70 disabled:opacity-60"
      >
        {isFetching ? "Loading..." : "Search"}
      </Button>

      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleReset}
            className="w-[120px] h-[37px] bg-gradient-to-r from-slate-300 to-slate-200 text-blue-900 font-extrabold tracking-wide px-8 py-4 rounded-full hover:scale-105"
          >
            Reset
            <Eraser className="w-5 h-5 ml-2 dark:text-gray-300" />
          </Button>
        </TooltipTrigger>
        <TooltipContent>
          <p>Erase Filters</p>
        </TooltipContent>
      </Tooltip>
    </form>
  )
}

function CruiseSelect({ form, cruises }: { form: any; cruises: Cruise[] }) {
  const [open, setOpen] = useState(false)
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-[250px] bg-white cursor-pointer text-[#1b2a41] font-bold tracking-wide border border-white/30 shadow rounded-xl flex justify-between items-center"
        >
          <span className="truncate text-[#344767] font-bold">
            {cruises.find((c) => c.cruise_id === form?.state?.values?.cruise_id)?.name_cruise ||
              "Select Cruise"}
          </span>
          <ChevronsDown className="opacity-80" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="z-[2000] w-full p-4 rounded-xl border border-white/30 shadow-xl flex flex-col gap-4">
        <form.AppField name="cruise_id">
          {(field: any) => (
            <field.SearchAndSelect
              label="Select Cruise"
              options={cruises.map((cruise) => ({
                label: cruise.name_cruise,
                value: cruise.cruise_id,
              }))}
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
