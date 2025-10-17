import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { withForm } from "@/hooks/form";
import { searchFormParams } from "@/routes/_guestLayout/-homepage/-components/search-form";
import { itinerariesQuery } from "@/service/itinerary-service";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ChevronsDown } from "lucide-react";
import React from "react";


export type Itinerary = {
  name_itinerary: string;
  is_enabled: boolean;
};

export const SearchItinerary = withForm({
  ...searchFormParams,
  render: ({ form }) => {
    const [open, setOpen] = React.useState(false);
    const { data: itineraries } = useSuspenseQuery(itinerariesQuery());
    const activeItineraries = filterActiveItineraries(itineraries);

    function filterActiveItineraries(itineraries: Itinerary[]) {
      if (!Array.isArray(itineraries)) return [];
      return itineraries.filter((itinerary) => itinerary.is_enabled === true);
    }

    return (
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            role="combobox"
            aria-expanded={open}
            className=" w-[180px]  bg-white text-blue-900 font-bold tracking-wide border border-white/30 shadow-[0_4px_15px_rgba(255,255,255,0.4)] rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-[0_6px_20px_rgba(255,255,255,0.5)] focus:outline-none focus:ring-2 focus:ring-cyan-300 ">
            <span className="truncate text-[#344767] font-bold">


              {form.state.values.itinerary_name
                ? activeItineraries.find(
                    (activeItinerary) =>
                      activeItinerary.name_itinerary === form.state.values.itinerary_name
                  )?.name_itinerary
                : "Select itinerary"}
            </span>
            <ChevronsDown className="opacity-80" />
          </Button>
        </PopoverTrigger>

        <PopoverContent className="w-full p-4 rounded-xl bg-white/95 backdrop-blur-md border border-white/30 shadow-xl flex flex-col gap-4">
          <form.AppField name="itinerary_name">
            {(field) => (
              <field.SearchAndSelect
                label="Search itinerary"
                options={activeItineraries.map((it) => ({
                  label: it.name_itinerary,
                  value: it.name_itinerary,
                }))}
                onOptionSelected={() => setOpen(false)}
              />
            )}
          </form.AppField>
        </PopoverContent>
      </Popover>
    );
  },
});
