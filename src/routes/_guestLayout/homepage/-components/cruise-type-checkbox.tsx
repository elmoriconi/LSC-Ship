import { withForm } from "@/hooks/form"
import React from "react"
import { searchFormParams } from "./search-form"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Button } from "@/components/ui/button"
import { ChevronsDown } from "lucide-react"

export const CruiseTypeSelection = withForm({
    ...searchFormParams,
    render: ({form}) => {
    const [open, setOpen] = React.useState(false) 
    const options = [{value: 'Per famiglia e bambini', disabled: false}, {value: 'Per famiglia', disabled: false}, {value: 'Luna di miele tradizionale', disabled: form.state.values.kids > 0}, {value: 'Luna di miele alternativa', disabled: form.state.values.kids > 0}]   

    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
                <Button variant="outline" aria-expanded={open} className="w-full justify-between w-[170px] text-[#344767] font-bold">
                    <span>    
                        {!!form.state.values.cruise_type?.length ? `${form.state.values.cruise_type.length} selected` : "Select cruise type"}
                    </span>
                    <ChevronsDown className="opacity-70" />
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-full p-0">
                <form.AppField name="cruise_type">
                    {(field) => <field.MultipleOptsSelection options={options} />}
                </form.AppField>
            </PopoverContent>
        </Popover>
    )
    } 
}
) 