import React from "react";
import { Popover } from "@radix-ui/react-popover";
import { PopoverContent, PopoverTrigger } from "./ui/popover";
import { Button } from "./ui/button";
import { ChevronsDown } from "lucide-react";
import { withForm } from "@/hooks/form";

export const SelectDates = withForm({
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
            <PopoverTrigger className="">
                <Button variant="outline" aria-expanded={open} className="w-full justify-between">
                    {form.state.values.period?.toString() || "Select dates"}
                    <ChevronsDown className="opacity-70" />
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-full p-0">
                <form.AppField name="period">
                    {(field) => <field.DatesSelection mode="multiple"/>}
                </form.AppField>
            </PopoverContent>
        </Popover>
    )
    }
})