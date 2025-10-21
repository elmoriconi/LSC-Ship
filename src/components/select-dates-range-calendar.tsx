import React from "react";
import { Popover } from "@radix-ui/react-popover";
import { PopoverContent, PopoverTrigger } from "./ui/popover";
import { Button } from "./ui/button";
import { ChevronsDown } from "lucide-react";
import { withForm } from "@/hooks/form";
import { formatDateString } from "@/lib/utils";
import { searchFormParams } from "@/routes/_guestLayout/-homepage/-components/search-form";

export const SelectDates = withForm({
  ...searchFormParams,
  render: ({ form }) => {
    const [open, setOpen] = React.useState(false);
    return (
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            aria-expanded={open}
            className=" w-[180px] bg-white text-blue-900 font-bold tracking-wide border border-white/30 shadow-[0_4px_15px_rgba(255,255,255,0.4)] rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-[0_6px_20px_rgba(255,255,255,0.5)] focus:outline-none focus:ring-2 focus:ring-cyan-300">
            <span>
              {!!form.state.values.period.from && !!form.state.values.period.to
                ? `${formatDateString(form.state.values.period.from)} - ${formatDateString(form.state.values.period.to)}`
                : "Select dates"}
            </span>
            <ChevronsDown className="opacity-80" />
          </Button>
        </PopoverTrigger>

        <PopoverContent className="w-full p-0 flex flex-col gap-4 bg-white shadow-none border-none">
          <form.AppField name="period">
            {(field) => <field.DateRangeSelection />}
          </form.AppField>
        </PopoverContent>
      </Popover>
    );
  },
});

{/* <span>    
    {!!form.state.values.period.from && !!form.state.values.period.to
    ? `${formatDateString(form.state.values.period.from.toDateString())}-${formatDateString(form.state.values.period.to.toDateString())}` 
    : "Select dates"}
</span> */}
