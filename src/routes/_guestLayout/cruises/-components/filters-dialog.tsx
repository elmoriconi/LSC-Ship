import { Button } from "@/components/ui/button";
import { DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Dialog, DialogTrigger } from "@radix-ui/react-dialog";
import { Eraser, SlidersHorizontalIcon } from "lucide-react";
import { useAppForm } from "@/hooks/form";
import { searchCabinsFormParams, type searchCabinsSchemaType } from "./search-cabins-form";
import type { CabinsDetails } from "./cruise-details-card";

export function FiltersDialog({cabins, onSearchCabins}: {cabins: CabinsDetails, onSearchCabins: (value: searchCabinsSchemaType) => void}) {
    const form = useAppForm({
        ...searchCabinsFormParams,
        onSubmit: ({value}) => {
            console.log("Search button")
            onSearchCabins(value)
        }
    })
    return (
        <div className="sm:flex justify-end mr-1 items-center mb-4 gap-6">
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
                            form.handleSubmit()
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
                                <form.AppField name="max_price">
                                    {(field) => <field.PriceRangeSlider label="Price range" min={cabins.lowest_price} max={cabins.highest_price}/>}
                                </form.AppField>
                            </div>
                            
                        </div>
                        <DialogFooter>
                            <form.AppForm>
                                <form.SubscribeButton className="bg-gradient-to-tl from-blue-600 to-cyan-400 text-black shadow-xl" label={"Search"}></form.SubscribeButton>
                            </form.AppForm>
                        </DialogFooter>
                        
                    </form>
                    </DialogContent>
                </Dialog>
                <Tooltip>
                    <TooltipTrigger asChild>
                    <Button variant={"ghost"}><Eraser /></Button>
                    </TooltipTrigger>
                    <TooltipContent>
                        <p>Erase Filters</p>
                    </TooltipContent>
                </Tooltip>
        </div>
    )
}