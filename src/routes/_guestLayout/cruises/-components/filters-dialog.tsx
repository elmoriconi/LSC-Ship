import { Button } from "@/components/ui/button";
import { DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Dialog, DialogTrigger } from "@radix-ui/react-dialog";
import { SlidersHorizontalIcon } from "lucide-react";
import { useAppForm } from "@/hooks/form";
import { searchCabinsFormParams, type searchCabinsSchemaType } from "./search-cabins-form";
import type { CabinsDetails } from "./cruise-details-card";
import { useCart } from "@/integrations/cart/cart-provider";

export function FiltersDialog({cabins, onSearchCabins}: {cabins: CabinsDetails, onSearchCabins: (value: searchCabinsSchemaType) => void}) {
    const {selectGuests} = useCart()
    const form = useAppForm({
        ...searchCabinsFormParams,
        onSubmit: ({value}) => {
            selectGuests(value.adults, value.kids)
            onSearchCabins(value)
        }
    })
    return (
        <Dialog>
            <Tooltip>
                <TooltipTrigger asChild>
                    <DialogTrigger asChild>
                        <Button variant={"ghost"}><SlidersHorizontalIcon /></Button>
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
                        <form.AppField name="adults">
                            {(field) => <field.PlusMinus label="Adults" />}
                        </form.AppField>
                        <form.AppField name="kids">
                            {(field) => <field.PlusMinus label="Children" />}
                        </form.AppField>
                    </div>
                    <div className="grid gap-3">
                        <form.AppField name="singola">
                            {(field) => <field.PlusMinus label="Singola" />}
                        </form.AppField>
                        <form.AppField name="doppia">
                            {(field) => <field.PlusMinus label="Doppia" />}
                        </form.AppField>
                        <form.AppField name="famigliare">
                            {(field) => <field.PlusMinus label="Famigliare" />}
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
                        <form.Button className="bg-gradient-to-tl from-blue-600 to-cyan-400 text-black shadow-xl" onClick={() => form.handleSubmit()}>Search</form.Button>
                    </form.AppForm>
                </DialogFooter>
            </form>
            </DialogContent>
        </Dialog>
    )
}