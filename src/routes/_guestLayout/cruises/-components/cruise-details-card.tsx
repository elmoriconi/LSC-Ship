import { Card, CardContent, CardDescription, CardTitle } from "@/components/ui/card"
import { parseStringToDate } from "@/lib/utils"
import { Link } from "@tanstack/react-router"
import { DestinationsCollapsible } from "./destinations-collapsible"
import { FiltersDialog } from "./filters-dialog"
import { type searchCabinsSchemaType } from "./search-cabins-form"
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table"
import { CabinCard } from "@/components/cabin-card"
import { useMutation, useSuspenseQuery } from "@tanstack/react-query"
import { availableCabinsQuery, fetchFilteredCabins } from "@/service/cruise-service"
import { useState } from "react"
import { toast } from "sonner"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { Button } from "@/components/ui/button"
import { queryClient } from "@/integrations/tanstack-query/root-provider"
import { CalendarDays, Eraser, UsersRound } from "lucide-react"

export type CruiseDetails = {
    id: string,
    name_cruise: string,
    date_start: string,
    date_end: string,
    type_cruise: "Per famiglia e bambini" | "Luna di miele tradizionale" | "Per famiglia" | "Luna di miele alternativa"
    img_url: string,
    ship: {
        name_ship: string
        gradoconf: "1" | "2" | "3" | "4" | "5"
    },
    itinerary_id: string,
    itinerary_name: string,
    destination_associations: {
        id: string,
        arrive: string,
        departure: string,
        destination: {
            id: string,
            name_destination: string,
            continent: string,
            destination_type: "Divertente" | "Romantica"
        }
    } []
}

export type Cabin = {
    id: string,
    type_cabin: 'singola' | 'doppia' | 'famigliare'
    num_places: number
    price: number
}

export type CabinsDetails = {
    lowest_price: number,
    highest_price: number,
    cabins: Cabin[]
}

export type CruiseDetailsProps = {
    cruise: CruiseDetails
}

export function CruiseDetailsCard({cruise}: CruiseDetailsProps) {
    const { data: cabins } = useSuspenseQuery(availableCabinsQuery(cruise.id))
    const [filteredCabins, setFilteredCabins] = useState<Cabin[]>([])
    const [filters, setFilters] = useState<(number | string | number[])[]>([])
    const { mutate: searchCabins } = useMutation({
        mutationKey: ["filteredCabins", cruise.id],
        mutationFn: (params: searchCabinsSchemaType) => fetchFilteredCabins(cruise.id, params),
        onMutate: async () => {
            const previousCabins = filteredCabins.length ? filteredCabins : cabins;
            return {previousCabins}
        },
        onSuccess: (data, params) => {
            setFilteredCabins(data);
            const newFilters: (number|string|number[])[] = [];
            if (params.adults + params.kids > 0) newFilters.push(params.adults + params.kids)
            if (params.singola > 0) newFilters.push("Singola")
            if (params.doppia > 0) newFilters.push("Doppia")
            if (params.famigliare > 0) newFilters.push("Famigliare")
            if (params.price_range && params.price_range?.length > 0) newFilters.push(params.price_range);
            setFilters(newFilters)
        },
        onError: (error, _params, context) => {
            if (context?.previousCabins) {
                setFilteredCabins(context.previousCabins)
            }
            toast.error(error.message, {position:"top-center"})
        },
    })
    const handleSearchCabins = (params: searchCabinsSchemaType) => {
        searchCabins(params)
    }
    const handleReset = () => {
        setFilteredCabins([]),
        queryClient.refetchQueries({queryKey: ["cabinsList", cruise.id]})
    }
    const formattedStart = parseStringToDate(cruise.date_start as string, "medium")
    const formattedEnd = parseStringToDate(cruise.date_end as string, "medium")
    function renderStars(count: number) {
        const maxStars = 5;
        const filledStars = Array.from({ length: count }, (_, i) => (
            <img
            key={`filled-${i}`}
            className="ml-1"
            src="/star-icon-filled.svg"
            width="16"
            height="16"
            alt="filled star"
            />
        ));
        const emptyStars = Array.from({ length: maxStars - count }, (_, i) => (
            <img
            key={`empty-${i}`}
            className="ml-1"
            src="/star-icon.svg"
            width="16"
            height="16"
            alt="empty star"
            />
        ));
        return [...filledStars, ...emptyStars];
    }  
    return (
        <Card className="p-8">
            <CardContent className="px-0">
                <div className="flex flex-wrap gap-12 -mt-0 -mr-[0.75rem]">
                    <div className="xl:w-5/11 lg:w-5/12 justify-items-start lg:mt- lg:flex-none">
                        <img loading="lazy" className="w-full min-h-107 max-h-107 rounded-xl" 
                            src={cruise.img_url ?? "/placeholder.png"} 
                            alt={cruise.name_cruise}
                            onError={(e) => {                        
                                e.currentTarget.src = "/public/registration-background.png";
                                e.currentTarget.onerror = null;
                            }}
                        />
                    </div>
                    <div className="lg:w-6/12 mx-auto">
                        <CardTitle className="gap-5 inline-flex">
                            <h1 className="font-bold text-[#1b2a41] -mt-1 text-3xl">{cruise.name_cruise}</h1>
                            <span className="inline-flex items-center justify-between py-2 px-3 text-md rounded-sm inline-block whitespace-nowrap bg-blue-200 text-center align-baseline font-bold leading-none text-blue-700">{cruise.ship.gradoconf}{renderStars(Number(cruise.ship.gradoconf))}</span>
                        </CardTitle>
                        <div className="mt-2 flex gap-3">
                            <h4 className="inline-flex items-center gap-1 text-xl underline font-bold text-[#1b2a41]  justify-left">{formattedStart} - {formattedEnd} <CalendarDays strokeWidth={2}/></h4>
                            <span className="py-2 px-3 text-md rounded-sm inline-block whitespace-nowrap bg-rose-100 text-center align-baseline font-bold leading-none text-rose-700">{cruise.type_cruise}</span>    
                        </div>                    
                        <CardTitle className="inline-block my-2 ml-1 font-bold text-md text-[#1b2a41] dark:text-white/80">Description</CardTitle>
                        <CardDescription className="text-[#1b2a41] ml-4.5 space-y-1">
                            <span className="list-item">Ship: {cruise.ship.name_ship}</span>
                            <br />
                            <span  className="list-item -mt-6">
                                <Link className="text-blue-600 dark:text-blue-400 hover:text-blue-700 hover:underline" to="/itineraries/$itineraryId" params={{itineraryId:cruise.itinerary_id}}>Itinerary: {cruise.itinerary_name}</Link>
                            </span>
                            <span className="list-item">
                                <DestinationsCollapsible destinations={cruise.destination_associations.map((dest) => ({
                                    id: dest.id,
                                    destination_id: dest.destination.id,
                                    name_destination: dest.destination.name_destination,
                                    arrive: dest.arrive,
                                    departure: dest.departure
                                }))} />
                            </span>
                        </CardDescription>
                        <div className="sm:flex justify-end items-center gap-6">
                            {filters.length > 0 
                                ? <FiltersRecap filters={filters}/>
                                : null
                            }
                            <FiltersDialog cruise_type={cruise.type_cruise} cabins={cabins} onSearchCabins={(params) => handleSearchCabins(params)} />
                            <Tooltip>
                                <TooltipTrigger asChild>
                                    <Button className="cursor-pointer" variant={"ghost"} onClick={() => handleReset()}><Eraser /></Button> 
                                </TooltipTrigger>
                                <TooltipContent>
                                    <p>Erase Filters</p>
                                </TooltipContent>
                            </Tooltip>
                        </div>
                        <Table>
                            <TableBody>
                                <TableRow>
                                    <TableCell className="bg-white p-0">
                                        <div className="inline-flex gap-5 p-2">
                                            {!!filteredCabins.length 
                                                ? filteredCabins.map((item: Cabin) => {
                                                    return <CabinCard key={item.id} cruise={cruise} cabin={item} className="w-50" />
                                                }) : cabins.cabins.map((item: Cabin) => {
                                                    return <CabinCard key={item.id} cruise={cruise} cabin={item} className="w-50" />
                                                })
                                            }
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

function FiltersRecap({filters}: {filters:(number | string | number[])[]}) {
    const price_range = filters.find(Array.isArray) as number[] | undefined
    return (
        <div className="inline-flex items-center gap-2 mt-0.5">
            {typeof(filters[0]) === "number" 
                ? (
                    <span className="text-orange-800 bg-orange-200 inline-flex items-center px-3 py-1 my-0 rounded-full text-sm gap-2 font-semibold">
                        {filters[0]}
                        <UsersRound size={17} />
                    </span>
                ) : null
            }
            {filters.filter((f) => typeof(f) === "string").map((f, index)=> (
                <span key={index} className="text-orange-800 bg-orange-200 inline-flex items-center px-3 py-1 my-0 rounded-full text-sm gap-2 font-semibold">
                    {f}
                </span>
            ))}
            {!!price_range
                ? (
                    <span className="text-orange-800 bg-orange-200 inline-flex items-center px-3 py-1 my-0 rounded-full text-sm gap-2 font-semibold">
                        {price_range[0]}€ - {price_range[1]}€
                    </span>
                ) : null
            }
        </div>
    )
}