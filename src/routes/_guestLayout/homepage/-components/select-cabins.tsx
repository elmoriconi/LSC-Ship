import { withForm } from "@/hooks/form"
import { searchFormParams } from "./search-form"
import React from "react"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Button } from "@/components/ui/button"
import { ChevronsDown } from "lucide-react"

export const SelectCabins = withForm({
    ...searchFormParams,
    render: ({form}) => {
        const [open, setOpen] = React.useState(false)
        return (
            <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger asChild>
                    <Button variant="outline" aria-expanded={open} className="w-full justify-between w-[170px] text-[#344767] font-bold">
                        <span>
                            {!!form.state.values.num_cabins ? `${form.state.values.num_cabins} Cabins `
                            : "Select cabins"}
                        </span>
                        <ChevronsDown className="opacity-70" />
                    </Button>
                </PopoverTrigger>
                <PopoverContent className="w-full p-0">
                    <form.AppField name="num_cabins">
                        {(field) => <field.PlusMinus label="Cabins" />}
                    </form.AppField>
                </PopoverContent>
            </Popover>
        )
    }
})