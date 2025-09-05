
import { Button } from "@/components/ui/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { ChevronsDown } from "lucide-react";
import React from "react";
import { formatDateString } from "@/lib/utils";

type DestinationsCollapsibleType = {
    destinations: {
        id: string,
        name_destination: string,
        arrive: string,
        departure: string
    }[]
}

export function DestinationsCollapsible({destinations}: DestinationsCollapsibleType) {
    const [isOpen, setIsOpen] = React.useState(false)
    
    return (
        <Collapsible open={isOpen} onOpenChange={setIsOpen} className="flex w-fit max-w-fit flex-col gap-2">
            <div className="flex items-center justify-between max-w-fit">
                <h4 className="text-sm">Destinations</h4>
                <CollapsibleTrigger asChild>
                    <Button variant="link" className="size-8 -mt-2">
                        <ChevronsDown className="mt-2"/>
                    </Button>
                </CollapsibleTrigger>
            </div>
            <CollapsibleContent className="flex flex-col">
                {destinations.map((item) => (
                    <div className="px-1 py-1 text-sm" key={item.id}>{item.name_destination}, Arrival {formatDateString(item.arrive)} - Departure {formatDateString(item.departure)}</div>
                ))}
            </CollapsibleContent>
        </Collapsible>
    )
}