import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { withForm } from "@/hooks/form";
import { itinerariesQuery } from "@/service/itinerary-service";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ChevronsDown } from "lucide-react";
import React from "react";

export type Itinerary = {
    name_itinerary: string
    is_enabled: boolean
}

export const SearchItinerary = withForm({
    defaultValues: {
        adults: 0,
        kids: 0,
        itinerary_name: "",
        period: {
            from: "",
            to: ""
        }
    },
    render: ({form}) => {
      const [open, setOpen] = React.useState(false)
      const { data: itineraries } = useSuspenseQuery(itinerariesQuery())
      const activeItineraries = filterActiveItineraries(itineraries)
      console.log("ITINERARIES BEFORE FILTER: ", activeItineraries)
      function filterActiveItineraries(itineraries: Itinerary[]) {
        if (!Array.isArray(itineraries))
          return []
        return itineraries.filter((itinerary) => itinerary.is_enabled == true)
      }
      return (
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger>
            <Button variant="outline" role="combobox" aria-expanded={open} className="w-full justify-between">
              {form.state.values.itinerary_name
                ? activeItineraries.find((activeItinerary) => activeItinerary.name_itinerary === form.state.values.itinerary_name)?.name_itinerary
                : "Select itinerary"}
                <ChevronsDown className="opacity-70" />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-full p-0">
            <form.AppField name="itinerary_name">
              {(field) => <field.SearchAndSelect label="Search itinerary" options={activeItineraries.map(it => ({label:it.name_itinerary, value:it.name_itinerary}))} onOptionSelected={() => setOpen(false)} />}
            </form.AppField>
          </PopoverContent>
      </Popover>
      )
    }
})
