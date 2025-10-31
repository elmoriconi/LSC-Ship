import { Button } from "@/components/ui/button";
import { DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Dialog, DialogTrigger } from "@radix-ui/react-dialog";
import { SlidersHorizontalIcon } from "lucide-react";
import { useAppForm } from "@/hooks/form";
import { searchCabinsFormParams, type searchCabinsSchemaType } from "./search-cabins-form";
import type { CabinsDetails } from "./cruise-details-card";
import { useState } from "react";

type CruiseType = "Per famiglia e bambini" | "Luna di miele tradizionale" | "Per famiglia" | "Luna di miele alternativa"

export function FiltersDialog({cruise_type, cabins, onSearchCabins}: {cruise_type: CruiseType, cabins: CabinsDetails, onSearchCabins: (value: searchCabinsSchemaType) => void}) {
    const [guests, setGuests] = useState<number[]>([0,0])
    const [open, setOpen] = useState(false)
    const form = useAppForm({
        ...searchCabinsFormParams,
        defaultValues: {
            ...searchCabinsFormParams.defaultValues,
            adults: guests[0],
            kids: guests[1] 
        },
        onSubmit: ({value}) => {
            setOpen(false)
            onSearchCabins(value)
        }
    })
    return (
        <Dialog open={open}>
            <Tooltip>
                <TooltipTrigger asChild>
                    <DialogTrigger asChild>
                        <Button className="cursor-pointer" variant={"ghost"} onClick={() => setOpen(true)}><SlidersHorizontalIcon /></Button>
                    </DialogTrigger>
                </TooltipTrigger>
                <TooltipContent>
                    <p>Set Filters</p>
                </TooltipContent>
            </Tooltip>
            <DialogContent>
                <form onSubmit={(e) => {
                    e.preventDefault()
                    e.stopPropagation()
                }}>
                    <DialogHeader>
                        <DialogTitle>Select filters</DialogTitle>
                        <DialogDescription />
                    </DialogHeader>
                    <div className="grid gap-4">
                        <div className="grid gap-3">
                            <form.AppField name="adults" listeners={{onChange: ({value}) => setGuests([value, guests[1]])}}>
                                {(field) => <field.PlusMinus label="Adults" min={0} />}
                            </form.AppField>
                            {!!(cruise_type == "Per famiglia e bambini" || cruise_type == "Per famiglia") &&
                                <form.AppField name="kids" listeners={{onChange: ({value}) => setGuests([guests[0], value])}}>
                                    {(field) => <field.PlusMinus label="Children" min={0} />}
                                </form.AppField>
                            }
                        </div>
                        <div className="grid gap-3">
                            <form.AppField name="singola">
                                {(field) => <field.PlusMinus label="Singola" min={0} />}
                            </form.AppField>
                            <form.AppField name="doppia">
                                {(field) => <field.PlusMinus label="Doppia" min={0} />}
                            </form.AppField>
                            <form.AppField name="famigliare">
                                {(field) => <field.PlusMinus label="Famigliare" min={0} />}
                            </form.AppField>                 
                        </div>
                        <div className="grid gap-3">
                            <form.AppField name="price_range">
                                {(field) => <field.PriceRangeSlider label="Price range" min={cabins.lowest_price} max={cabins.highest_price}/>}
                            </form.AppField>
                        </div>
                    </div>
                    <DialogFooter>
                        <form.AppForm>
                            <form.Button className="bg-gradient-to-tl from-blue-600 to-cyan-400 text-black cursor-pointer shadow-xl" onClick={() => form.handleSubmit()}>Search</form.Button>
                        </form.AppForm>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    )
}