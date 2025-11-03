import { withForm } from "@/hooks/form"
import { searchFormParams } from "./search-form"
import React from "react"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Button } from "@/components/ui/button"
import { ChevronsDown } from "lucide-react"

export const ComfortLevelSelection = withForm({
  ...searchFormParams,
  render: ({ form }) => {
    const [open, setOpen] = React.useState(false)
    const options = [
      { value: '1', disabled: false },
      { value: '2', disabled: false },
      { value: '3', disabled: false },
      { value: '4', disabled: false },
      { value: '5', disabled: false }
    ]
    return (
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            aria-expanded={open}
            className=" w-[200px] cursor-pointer bg-white text-[#1b2a41] font-bold tracking-wide  border border-white/30 shadow-[0_4px_15px_rgba(255,255,255,0.4)] rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-[0_6px_20px_rgba(255,255,255,0.5)] focus:outline-none focus:ring-2 focus:ring-cyan-300">
            <span>
              {!!form.state.values.gradoConf?.length 
                ? `${form.state.values.gradoConf}` 
                : "Select comfort level"}
            </span>
            <ChevronsDown className="opacity-80" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-full p-0 flex flex-col gap-4 bg-transparent shadow-none border-none">
          <form.AppField name="gradoConf">
            {(field) => <field.MultipleOptsSelection options={options} />}
          </form.AppField>
        </PopoverContent>
      </Popover>
    )
  }
})