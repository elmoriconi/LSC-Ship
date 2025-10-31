import { Button } from "@/components/ui/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { ZoomIn } from "lucide-react";
import React from "react";
import { formatDateString } from "@/lib/utils";
import { Link } from "@tanstack/react-router";

type DestinationsCollapsibleType = {
    destinations: {
        id: string,
        destination_id: string,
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
                    <Button variant="link" className="size-7 cursor-pointer -mt-2">
                        <ZoomIn className="mt-2"/>
                    </Button>
                </CollapsibleTrigger>
            </div>
            <CollapsibleContent className="flex flex-col -mt-1 ml-2 mb-1">
                {destinations.map((item) => (
                    <div className="px-1 py-0.5 text-sm list-item" key={item.id}>
                        <Link to="/destinations/$destinationId" params={{destinationId:item.destination_id}} className="text-blue-600 dark:text-blue-400 hover:text-blue-700 hover:underline">
                            {item.name_destination}
                        </Link>
                        , Arrival {formatDateString(item.arrive)} - Departure {formatDateString(item.departure)}</div>
                ))}
            </CollapsibleContent>
        </Collapsible>
    )
}