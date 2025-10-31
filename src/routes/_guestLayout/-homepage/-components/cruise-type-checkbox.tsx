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
    const options = [
      {value: 'Per famiglia e bambini', disabled: false}, 
      {value: 'Per famiglia', disabled: false}, 
      {value: 'Luna di miele tradizionale', disabled: form.state.values.kids > 0}, 
      {value: 'Luna di miele alternativa', disabled: form.state.values.kids > 0}
    ]   
    return (
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            aria-expanded={open}
            className="w-[180px] cursor-pointer border-white/30 bg-white text-[#1b2a41] font-bold tracking-wideshadow-[0_4px_15px_rgba(255,255,255,0.4)] rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-[0_6px_20px_rgba(255,255,255,0.5)] focus:outline-none focus:ring-2 focus:ring-cyan-300"
          >
            <span>    
              {!!form.state.values.cruise_type?.length ? `${form.state.values.cruise_type.length} selected` : "Select cruise type"}
            </span>
            <ChevronsDown />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-full p-4 flex flex-col gap-4 bg-transparent shadow-none border-none">
          <form.AppField name="cruise_type">
              {(field) => <field.MultipleOptsSelection options={options} />}
          </form.AppField>
        </PopoverContent>
      </Popover>
    )
  } 
})