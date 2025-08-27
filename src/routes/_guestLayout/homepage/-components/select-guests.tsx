import { Button } from "@/components/ui/button";
import { PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { withForm } from "@/hooks/form";
import { Popover } from "@radix-ui/react-popover";
import { ChevronsDown } from "lucide-react";
import React from "react";


export const SelectGuests = withForm({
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
        return (
            <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger>
                    <Button variant="outline" aria-expanded={open} className="w-full justify-between">
                        Select guests
                        <ChevronsDown className="opacity-70" />
                    </Button>
                </PopoverTrigger>
                <PopoverContent className="w-full p-0">
                    <form.AppField name="adults">
                        {(field) => <field.PlusMinus label="Adult" />}
                    </form.AppField>
                    <form.AppField name="kids">
                        {(field) => <field.PlusMinus label="Children" />}
                    </form.AppField>
                </PopoverContent>
            </Popover>
        )
    }
})