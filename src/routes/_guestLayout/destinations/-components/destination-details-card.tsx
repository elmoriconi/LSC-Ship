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
        <Card className="p-8">
            <CardContent className="px-0">
                <div className="flex flex-wrap gap-12 -mt-0 -mr-[0.75rem]">
                    <div className="xl:w-5/11 lg:w-5/12 justify-items-start lg:mt- lg:flex-none ">
                        <img loading="lazy" className="w-full rounded-xl" 
                            src={destination.img_url ?? "/placeholder.png"}
                            alt={destination.name_destination}
                            onError={(e) => {                        
                                e.currentTarget.src = "/public/registration-background.png";
                                e.currentTarget.onerror = null;
                            }} 
                        />                    
                    </div>
                    <div className="lg:w-6/12 mx-auto">
                        <CardTitle className="gap-5 inline-flex">
                            <h1 className="font-bold text-[#1b2a41] -mt-1 text-3xl">{destination.name_destination}</h1>
                            <span className="inline-flex items-center justify-between py-2 px-3 text-md rounded-sm inline-block whitespace-nowrap bg-rose-100 text-center align-baseline font-bold leading-none text-rose-700">{destination.type_destination}</span>
                        </CardTitle>
                        <CardTitle className="my-2 ml-1 font-bold text-md text-[#1b2a41] dark:text-white/80">Description</CardTitle>
                        <CardDescription className="text-[#1b2a41] ml-1">
                            <Collapsible open={isOpen} onOpenChange={setIsOpen} className="flex w-fit max-w-fit flex-col gap-2">
                                <div className="flex items-center justify-between max-w-fit ml-4">
                                    <h4 className="text-md list-item">Itineraries</h4>
                                    <CollapsibleTrigger asChild>
                                        <Button variant="link" className="size-7 cursor-pointer -mt-2">
                                            <ZoomIn className="mt-2"/>
                                        </Button>
                                    </CollapsibleTrigger>
                                </div>
                                <CollapsibleContent className="flex flex-col -mt-1 ml-5 mb-1">
                                    {destination.itineraries.map((itinerary, _index) => (
                                        <div key={itinerary.id} className="px-1 py-0.5 text-sm list-item">
                                            <Link className="text-blue-600 dark:text-blue-400 hover:text-blue-700 hover:underline"
                                                to="/itineraries/$itineraryId" params={{itineraryId:itinerary.id}}>{itinerary.name_itinerary}</Link>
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
                                            {destination.places.map((place, _index) => (
                                                <Card key={place.name_place} className="w-50 rounded-2xl p-0 bg-white shadow-lg hover:shadow-2xl transition-shadow duration-300 overflow-hidden flex flex-col">
                                                    <CardHeader className="p-0 h-full overflow-hidden relative">
                                                        <img
                                                            loading="lazy"
                                                            className="w-full h-[148px] object-cover object-center"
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