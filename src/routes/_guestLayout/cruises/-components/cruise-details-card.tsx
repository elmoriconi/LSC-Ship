import { Card, CardContent, CardDescription, CardFooter, CardTitle } from "@/components/ui/card"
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
import { Eraser } from "lucide-react"
import { CartDrawer } from "./cart-drawer"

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
    destination_associations: [{
        id: string,
        arrive: string,
        departure: string,
        destination: {
            name_destination: string,
            continent: string,
            destination_type: "Divertente" | "Romantica"
        }
    }]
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
    const { mutate: searchCabins } = useMutation({
        mutationKey: ["filteredCabins", cruise.id],
        mutationFn: (params: searchCabinsSchemaType) => fetchFilteredCabins(cruise.id, params),
        onMutate: async () => {
            const previousCabins = filteredCabins.length ? filteredCabins : cabins;
            return {previousCabins}
        },
        onSuccess: (data) => {
            console.log("onSuccess", data.length)
            setFilteredCabins(data)
            console.log(filteredCabins.length)
        },
        onError: (error, _params, context) => {
            if (context?.previousCabins) {
                setFilteredCabins(context.previousCabins)
            }
            toast.error(error.message, {position:"top-center"})
        }
    })
    const handleSearchCabins = (params: searchCabinsSchemaType) => {
        console.log("HANDLE SEARCH", params)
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
        <Card>
            <CardContent className="px-4">
                <div className="flex flex-wrap gap-12 -mt-0 -mr-[0.75rem]">
                    <div className="xl:w-5/12 lg:w-5/12 justify-items-start lg:mt-0 lg:flex-none ">
                        <img loading="lazy" className="w-full rounded-xl" 
                        src={`http://localhost/static/${cruise.img_url}`} 
                        onError={(e) => {                        
                            e.currentTarget.src = "/public/placeholder.png";
                            e.currentTarget.onerror = null;
                        }} />
                    </div>
                    <div className="lg:w-6/12 mx-auto">
                        <CardTitle className="font-bold text-[#344767] text-3xl">{cruise.name_cruise}</CardTitle>
                        <h4 className="text-xl underline font-bold text-[#344767] justify-left">{formattedStart} - {formattedEnd}</h4>
                        <div className="mt-3 flex gap-3">
                            <span className="py-2 px-3 text-md rounded-sm inline-block whitespace-nowrap bg-rose-200 text-center align-baseline font-bold leading-none text-rose-700">{cruise.type_cruise}</span>    
                            <span className="inline-flex items-center justify-between py-2 px-3 text-md rounded-sm inline-block whitespace-nowrap bg-blue-200 text-center align-baseline font-bold leading-none text-blue-700">{cruise.ship.gradoconf}{renderStars(Number(cruise.ship.gradoconf))}</span>
                        </div>                    
                        <CardTitle className="inline-block mt-6 mb-2 ml-1 font-bold text-md text-slate-700 dark:text-white/80">Description</CardTitle>
                        <CardDescription className="text-[#344767]">
                            <ul className="pl-8 mt-0 mb-4 list-disc text-md">
                                <li>
                                    <div className="inline-flex items-center justify-between">
                                        Ship: {cruise.ship.name_ship}
                                    </div>
                                </li>
                                <li><Link className="hover:text-blue-500" to="/">Itinerary: {cruise.itinerary_name}</Link></li>
                                <li><DestinationsCollapsible destinations={cruise.destination_associations.map((dest) => ({
                                    id: dest.id,
                                    name_destination: dest.destination.name_destination,
                                    arrive: dest.arrive,
                                    departure: dest.departure
                                }))} /></li>
                            </ul>
                        </CardDescription>
                        <div className="sm:flex justify-end mr-1 items-center mb-4 gap-6">
                            <FiltersDialog cabins={cabins} onSearchCabins={(params) => handleSearchCabins(params)} />
                            <Tooltip>
                                <TooltipTrigger asChild>
                                    <Button variant={"ghost"} onClick={() => handleReset()}><Eraser /></Button> 
                                </TooltipTrigger>
                                <TooltipContent>
                                    <p>Erase Filters</p>
                                </TooltipContent>
                            </Tooltip>
                        </div>
                        <Table>
                            <TableBody>
                                <TableRow>
                                    <TableCell>
                                        <div className="inline-flex gap-3">
                                            {
                                            !!filteredCabins.length 
                                            ? filteredCabins.map((item: Cabin) => {return <CabinCard key={item.id} cabin={item} />})
                                            : cabins.cabins.map((item: Cabin) => {return <CabinCard key={item.id} cabin={item} />})
                                            }
                                        </div>
                                    </TableCell>
                                </TableRow>
                            </TableBody>
                        </Table>
                        <CardFooter className="flex justify-end mt-3 -mr-5">
                            <CartDrawer cruise={cruise} cabins={cabins}/>
                            {/* CONTEXT cabine scelte (scelte in CabinCard component) e i guests (si trovano in searchCabinsForm) */}
                        </CardFooter> 
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}

/* 
quando apro il carrello:

devo vedere ->

    OSPITI TOTALI: adults + kids selezionati
    CABINE: [ {id, tipo, ospiti, prezzo}, {}, etc ] 
    PREZZO TOTALE: somma delle cab in lista
        

nel frontend form da inviare per la chiamata di reservation:

    cart: {
        ospiti 
        cruiseId
        cabins: Cabin[]
    }
*/


// link RESERVE NOW to="/new_reservation_route" params={{cabinId: cabin.id}} if logged in, else login then new_reservation