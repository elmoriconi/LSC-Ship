import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";
import { Link } from "@tanstack/react-router";
import { ZoomIn } from "lucide-react";
import React from "react";

export type DestinationDetails = {
    id: string,
    name_destination: string,
    continent: string,
    type_destination: "Divertente" | "Romantica",
    img_url: string,
    places: {
        name_place: string
        img_url: string
    } [],
    itineraries: {
        id: string,
        name_itinerary: string
    } []
}

export type DestinationDetailsProps = {
    destination: DestinationDetails
}

export function DestinationDetailsCard({destination}: DestinationDetailsProps) {
    const [isOpen, setIsOpen] = React.useState(false)
    return (
        <Card>
            <CardContent className="px-4">
                <div className="flex flex-wrap gap-12 -mt-0 -mr-[0.75rem]">
                    <div className="xl:w-5/11 lg:w-5/12 justify-items-start lg:mt- lg:flex-none ">
                        <img loading="lazy" className="w-full rounded-xl" 
                            src={destination.img_url ?? "/placeholder.png"}
                            alt={destination.name_destination}
                            onError={(e) => {                        
                                e.currentTarget.src = "/public/registration-background.png";
                                e.currentTarget.onerror = null;
                        }} />                    
                    </div>
                    <div className="lg:w-6/12 mx-auto">
                        <CardTitle className="font-bold text-[#1b2a41] text-3xl">{destination.name_destination}</CardTitle>
                        <div className="mt-3 flex gap-3">
                            <span className="py-2 px-3 text-md rounded-sm inline-block whitespace-nowrap bg-rose-100 text-center align-baseline font-bold leading-none text-rose-700">{destination.type_destination}</span>    
                        </div>                    
                        <CardTitle className="inline-block mt-6 mb-2 ml-1 font-bold text-md text-slate-700 dark:text-white/80">Description</CardTitle>
                        <CardDescription className="text-[#1b2a41] ml-1">
                            <Collapsible open={isOpen} onOpenChange={setIsOpen} className="flex w-fit max-w-fit flex-col gap-2">
                                <div className="flex items-center justify-between max-w-fit">
                                    <h4 className="text-md">- Itineraries</h4>
                                    <CollapsibleTrigger asChild>
                                        <Button variant="link" className="size-7 -mt-2">
                                            <ZoomIn className="mt-2"/>
                                        </Button>
                                    </CollapsibleTrigger>
                                </div>
                                <CollapsibleContent className="flex flex-col">
                                    {destination.itineraries.map((itinerary) => (
                                        <div>
                                            <Link className="hover:text-blue-500" to="/itineraries/$itineraryId" params={{itineraryId:itinerary.id}}>{itinerary.name_itinerary}</Link>
                                        </div>
                                    ))}
                                </CollapsibleContent>
                            </Collapsible>
                        </CardDescription>
                        <Table>
                            <TableBody>
                                <TableRow>
                                    <TableCell className="bg-white">
                                        <div className="inline-flex gap-5 p-2">
                                            {destination.places.map((place) => (
                                                <Card className="w-50 rounded-2xl p-0 bg-white shadow-lg hover:shadow-2xl transition-shadow duration-300 overflow-hidden flex flex-col">
                                                    <CardHeader className="p-0 h-full overflow-hidden relative">
                                                        <img
                                                            loading="lazy"
                                                            className="w-full h-full object-cover object-center"
                                                            alt={place.name_place}
                                                            src={place.img_url ?? "/placeholder.png"}
                                                            onError={(e) => {
                                                                e.currentTarget.src = "/placeholder.png";
                                                                e.currentTarget.onerror = null;
                                                        }} />
                                                    </CardHeader>
                                                    <CardContent className="flex items-center justify-between px-3 py-3 bg-white/90 -mt-8">
                                                        <h2 className="text-2xl font-bold text-[#1b2a41] truncate">
                                                            {place.name_place}
                                                        </h2>
                                                    </CardContent>
                                                </Card>
                                            ))}
                                        </div>
                                    </TableCell>
                                </TableRow>
                            </TableBody>
                        </Table>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}