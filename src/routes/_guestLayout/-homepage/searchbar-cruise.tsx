import { useMutation, useSuspenseQuery } from '@tanstack/react-query'
import { useEffect } from 'react'
import { useAppForm } from '@/hooks/form'
import { searchFormParams, type searchCruiseSchemaType } from './-components/search-form'
import { SearchItinerary } from "@/components/search-itinerary-combobox"
import { SelectDates } from "@/components/select-dates-range-calendar"
import { CruiseTypeSelection } from "./-components/cruise-type-checkbox"
import { ComfortLevelSelection } from "./-components/comfort-level-checkbox"
import { SelectGuests } from "./-components/select-guests"
import { SelectCabins } from "./-components/select-cabins"
import { cruisesQuery, fetchFilteredCruises } from '@/service/cruise-service'
import { type Cruise } from '@/routes/_guestLayout'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { Eraser } from 'lucide-react'
import { queryClient } from '@/integrations/tanstack-query/root-provider'

type Props = {
  onDataUpdate: (cruises: Cruise[]) => void
}

export function CruiseSearchbar({ onDataUpdate }: Props) {
  const { data: cruises } = useSuspenseQuery(cruisesQuery())
  useEffect(() => {
    if (cruises) {
      onDataUpdate(cruises) 
    }
  }, [cruises])

  const handleReset = () => {
          onDataUpdate(cruises)
          form.reset()
          queryClient.refetchQueries({queryKey: ["allCruises"]})
      }

  const form = useAppForm({
    ...searchFormParams,
    onSubmit: ({ value }) => {
      searchMutation.mutate(value)
    },
  })
  const searchMutation = useMutation({
    mutationFn: (params: searchCruiseSchemaType) => fetchFilteredCruises({ params }),
    onSuccess: (data) => {
      onDataUpdate(data)
    },
    onError: (error: any) => {
      toast.error(error?.message || "Error", { position: "top-center" })
    },
  })
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        e.stopPropagation()
        form.handleSubmit()
      }}
      className="flex flex-wrap items-center justify-between gap-4"
    >
      <SelectGuests form={form} />
      <SelectCabins form={form} />
      <SearchItinerary form={form} />
      <SelectDates form={form} />
      <CruiseTypeSelection form={form} />
      <ComfortLevelSelection form={form} />
      <Button type="submit" className="relative cursor-pointer bg-gradient-to-r from-cyan-300 to-sky-400 text-[#1b2a41] font-extrabold tracking-wide px-8 py-4 rounded-full shadow-xl overflow-hidden transition-all duration-300 ease-out hover:scale-105 hover:shadow-cyan-400/70">
        Search
      </Button>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="ghost" size="sm" onClick={handleReset} 
            className=" w-[120px] h-[37px] cursor-pointer relative bg-gradient-to-r from-slate-300 to-slate-200 text-blue-900 font-extrabold tracking-wide px-8 py-4 rounded-full  overflow-hidden transition-all duration-300 ease-out hover:scale-105 hover:shadow--400/70">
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
