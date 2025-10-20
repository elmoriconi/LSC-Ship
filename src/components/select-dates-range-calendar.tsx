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
    render: ({form}) => {
        const [open, setOpen] = React.useState(false)
        return (
            <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger asChild>
                    <Button variant="outline" aria-expanded={open} className="w-full justify-between w-[205px] text-[#344767] font-bold">
                        <span>    
                            {!!form.state.values.period.from && !!form.state.values.period.to
                            ? `${formatDateString(form.state.values.period.from.toDateString())}-${formatDateString(form.state.values.period.to.toDateString())}` 
                            : "Select dates"}
                        </span>
                        <ChevronsDown className="opacity-70" />
                    </Button>
                </PopoverTrigger>
                <PopoverContent className="w-full p-0">
                    <form.AppField name="period">
                        {(field) => <field.DateRangeSelection />}
                    </form.AppField>
                </PopoverContent>
            </Popover>
        )
    }
})
