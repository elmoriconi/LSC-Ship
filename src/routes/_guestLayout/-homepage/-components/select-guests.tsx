import { Button } from "@/components/ui/button";
import { PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { withForm } from "@/hooks/form";
import { Popover } from "@radix-ui/react-popover";
import { ChevronsDown } from "lucide-react";
import React from "react";
import { searchFormParams } from "./search-form";

export const SelectGuests = withForm({
  ...searchFormParams,
  render: ({ form }) => {
    const [open, setOpen] = React.useState(false);

    return (
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            aria-expanded={open}
            className=" w-[170px] cursor-pointer bg-white text-[#1b2a41] font-bold tracking-wide border border-white/30 shadow-[0_4px_15px_rgba(255,255,255,0.4)] rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-[0_6px_20px_rgba(255,255,255,0.5)] focus:outline-none focus:ring-2 focus:ring-cyan-300">
            <span>
              {!!form.state.values.adults && !!form.state.values.kids
                ? `${form.state.values.adults} Adults - ${form.state.values.kids} Kids`
                : !!form.state.values.adults && !form.state.values.kids
                ? `${form.state.values.adults} Adults`
                : "Select guests"}
            </span>
            <ChevronsDown className="opacity-80" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-full p-4 rounded-xl bg-white/95 backdrop-blur-md border border-white/30 shadow-xl flex flex-col gap-4">
          <form.AppField name="adults">
            {(field) => (
              <field.PlusMinus label="Adults" min={0} />
            )}
          </form.AppField>
          {(!!form.state.values.cruise_type &&
            (form.state.values.cruise_type.includes("Per famiglia") ||
            form.state.values.cruise_type.includes("Per famiglia e bambini"))) ||
            !form.state.values.cruise_type ? (
              <form.AppField name="kids">
                {(field) => (
                  <field.PlusMinus label="Children" min={0} />
                )}
              </form.AppField>
            ) : null}
        </PopoverContent>
      </Popover>
    );
  },
});
