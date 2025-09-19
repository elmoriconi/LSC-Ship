import { Button } from "@/components/ui/button";
import { PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { withForm } from "@/hooks/form";
import { Popover } from "@radix-ui/react-popover";
import { ChevronsDown } from "lucide-react";
import React from "react";
import { searchFormParams } from "./search-form";

export const SelectGuests = withForm({
    ...searchFormParams,
    render: ({form}) => {
        const [open, setOpen] = React.useState(false)
        return (
            <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger asChild>
                    <Button variant="outline" aria-expanded={open} className="w-full justify-between w-[170px] text-[#344767] font-bold">
                        <span>
                            {!!form.state.values.adults && !!form.state.values.kids ? `${form.state.values.adults} Adults - ${form.state.values.kids} Kids` 
                            : !!form.state.values.adults && !form.state.values.kids ?  `${form.state.values.adults} Adults`
                            : "Select guests"}
                        </span>
                        <ChevronsDown className="opacity-70" />
                    </Button>
                </PopoverTrigger>
                <PopoverContent className="w-full p-0">
                    <form.AppField name="adults">
                        {(field) => <field.PlusMinus label="Adult" />}
                    </form.AppField>
                    {(!!form.state.values.cruise_type 
                        && (form.state.values.cruise_type.includes("Per famiglia") 
                        || form.state.values.cruise_type.includes("Per famiglia e bambini")) 
                    || !form.state.values.cruise_type) &&
                        <form.AppField name="kids">
                            {(field) => <field.PlusMinus label="Children" />}
                        </form.AppField>
                    }
                </PopoverContent>
            </Popover>
        )
    }
})