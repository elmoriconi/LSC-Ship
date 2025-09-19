import { withForm } from "@/hooks/form"
import { searchFormParams } from "./search-form"
import React from "react"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Button } from "@/components/ui/button"
import { ChevronsDown } from "lucide-react"

export const ComfortLevelSelection = withForm({
    ...searchFormParams,
    render: ({form}) => {
        const [open, setOpen] = React.useState(false) 
        const options = [{value: '1', disabled: false}, {value: '2', disabled: false}, {value: '3', disabled: false}, {value: '4', disabled: false}, {value: '5', disabled: false}]   
        return (
            <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger asChild>
                    <Button variant="outline" aria-expanded={open} className="w-full justify-between w-[180px] text-[#344767] font-bold">
                        <span>    
                            {!!form.state.values.gradoConf?.length ? `${form.state.values.gradoConf}` : "Select comfort level"}
                        </span>
                        <ChevronsDown className="opacity-70" />
                    </Button>
                </PopoverTrigger>
                <PopoverContent className="w-full p-0">
                    <form.AppField name="gradoConf">
                        {(field) => <field.MultipleOptsSelection options={options} />}
                    </form.AppField>
                </PopoverContent>
            </Popover>
        )
    } 
}
) 