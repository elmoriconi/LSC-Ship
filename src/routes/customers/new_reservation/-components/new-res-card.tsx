import { CabinCard } from "@/components/cabin-card";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";
import { useAppForm } from "@/hooks/form";
import { useCart } from "@/integrations/cart/cart-provider";
import { parseStringToDate } from "@/lib/utils";
import type { Cabin } from "@/routes/_guestLayout/cruises/-components/cruise-details-card";
import { CalendarDays } from "lucide-react";
import { Button } from "@/components/ui/button";

import z from "zod"

export const makeReservationSchema = z.object({
    adults: z.number().min(0),
    kids: z.number().min(0),
    cruise_id: z.string(),
    cabins: z.array(z.string())
}).refine((data) => {
    return !(data.cabins.length > data.adults) 
}, { message: "At least one adult per cabin", path: ["adults"] })

export function NewResCard() {
    const {cartItems, guests, selectGuests} = useCart()
    const cartItem = cartItems[1]
    const total = Number(cartItem.cabins.reduce((accumulator, cab) => 
        accumulator + cab.price, 0).toFixed(2))
    const formattedTotal = new Intl.NumberFormat("it-IT", {
        style: "currency",
        currency: "EUR",
        }).format(total)
    const form = useAppForm({
        defaultValues: {
            adults: guests[0],
            kids: guests[1],
            cruise_id: cartItem.cruise.id,
            cabins: ["1", "2"]
        },
        validators: {
            onChange: makeReservationSchema
        }
    })
    const max_guests = cartItem.cabins.reduce((accumulator, cab) =>
        accumulator + cab.num_places, 0)
    const formattedStart = parseStringToDate(cartItems[1].cruise.date_start as string, "medium")
    const formattedEnd = parseStringToDate(cartItems[1].cruise.date_end as string, "medium")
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
            <CardContent>
                <form onSubmit={(e) => {
                    e.preventDefault()
                    e.stopPropagation()
                    form.handleSubmit()
                }}>
                    <div className="flex flex-wrap gap-12 -mt-0 -mr-[0.75rem]">
                        <div className="xl:w-5/12 lg:w-5/12 justify-items-start lg:mt-0 lg:flex-none ">
                            <img loading="lazy" className="w-full rounded-xl" 
                            src={`http://localhost/static/${cartItems[1].cruise.img_url}`} 
                            onError={(e) => {                        
                                e.currentTarget.src = "/public/placeholder.png";
                                e.currentTarget.onerror = null;
                            }} />
                        </div>
                        <div className="lg:w-6/12 mx-auto">
                            <CardTitle className="font-bold text-[#344767] text-3xl -mt-1 inline-flex items-center justify-between w-full">
                                <p>{cartItems[1].cruise.name_cruise}</p>
                                <p className="ml-4 mr-4 text-5xl">{formattedTotal}</p>
                            </CardTitle>
                            <div>
                            <h4 className="inline-flex items-center gap-3 text-xl underline font-bold text-[#344767] mt-1 justify-left">{formattedStart} - {formattedEnd} <CalendarDays strokeWidth={2}/></h4>
                            <h4 className="text-xl font-bold text-[#344767] mt-1 justify-left">{cartItems[1].cruise.itinerary_name}</h4>
                            <div className="mt-2 flex gap-3">
                                <span className="py-2 px-3 text-md rounded-sm inline-block whitespace-nowrap bg-rose-200 text-center align-baseline font-bold leading-none text-rose-700">{cartItems[1].cruise.type_cruise}</span>    
                                <span className="inline-flex items-center justify-between py-2 px-3 text-md rounded-sm inline-block whitespace-nowrap bg-blue-200 text-center align-baseline font-bold leading-none text-blue-700">{cartItems[1].cruise.ship.gradoconf}{renderStars(Number(cartItems[1].cruise.ship.gradoconf))}</span>
                            </div> 
                            </div>
                            <Table className="-ml-2 w-fit">
                                <TableBody>
                                    <TableRow>
                                        <TableCell>
                                            <div className="inline-flex gap-3">
                                                {cartItems[1].cabins.map((item: Cabin) => {return <CabinCard key={item.id} cruise={cartItems[1].cruise} cabin={item} />})}
                                            </div>
                                        </TableCell>                    
                                    </TableRow>
                                </TableBody>
                            </Table>
                            <div className="inline-flex items-center">
                                <div className="inline-flex shadow rounded-xl text-xl mr-5">
                                    <form.AppField name="adults" listeners={{
                                        onChange: ({value}) => selectGuests(value, guests[1]) 
                                    }}>
                                        {(field) => <field.PlusMinus label="Adults" max={(guests[0] + guests[1]) >= max_guests ? field.state.value : max_guests} />}
                                    </form.AppField>
                                    {!!(cartItem.cruise.type_cruise == "Per famiglia e bambini" || cartItem.cruise.type_cruise == "Per famiglia") &&
                                        <form.AppField name="kids" listeners={{
                                        onChange: ({value}) => selectGuests(guests[0],value) 
                                    }}>
                                            {(field) => <field.PlusMinus label="Children" max={(guests[0] + guests[1]) >= max_guests ? field.state.value : max_guests}/>}
                                        </form.AppField>
                                    }
                                </div>
                                {/* onclick => renderizzo componente con i form per inserimento dati degli ospiti. tanti quanti ospiti selezionati */}
                                <Button className='inline-flex items-center w-fit rounded-lg bg-gradient-to-tl from-blue-600 to-cyan-400 py-2 px-4 font-bold text-lg text-black'>Next</Button>     
                            </div>
                        </div>
                    </div>
                </form>   
            </CardContent>
        </Card>
    )
}