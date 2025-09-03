import { Button } from "@/components/ui/button";
import { DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Dialog, DialogTrigger } from "@radix-ui/react-dialog";
import { Eraser, SlidersHorizontalIcon } from "lucide-react";
import { PlusMinus } from "@/components/inputs/FormComponents";

export function FiltersDialog() {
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
                    <DialogHeader>
                        <DialogTitle>Select filters</DialogTitle>
                    </DialogHeader>
                    <div className="grid gap-4">
                        <div className="grid gap-3">
                            <PlusMinus label="Guests" />
                        </div>
                        <div className="grid gap-3">
                            <PlusMinus label="Cabins"/>                    
                        </div>
                    </div>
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

