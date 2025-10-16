import { CabinCard } from "@/components/cabin-card";
import { Card, CardContent } from "@/components/ui/card";
import { useAppForm } from "@/hooks/form";
import { useCart } from "@/integrations/cart/cart-provider";
import { parseStringToDate } from "@/lib/utils";
import type { Cabin } from "@/routes/_guestLayout/cruises/-components/cruise-details-card";
import { CalendarDays } from "lucide-react";
import { Button } from "@/components/ui/button";
import z from "zod"
import { GuestsDetailsCard } from "./guests-data-form";
import React from "react";
import { PaymentCard } from "./payment-card";
import { makeReservationQuery } from "@/service/reservation-service";
import { useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";

export const makeReservationSchema = z.object({
    adults: z.number().min(0),
    kids: z.number().min(0),
    cruise_id: z.string(),
    cabins: z.array(z.string())
}).refine((data) => {
    return !(data.cabins!.length > data.adults) 
}, { message: "At least one adult per cabin", path: ["adults"] })

export type makeReservationSchemaType = z.infer<typeof makeReservationSchema>
const MAX_FILTERED_CABINS = 4

export function NewResCard({cruiseId}: {cruiseId: string}) {
    const {getCartItem, selectGuests, removeItemFromCart} = useCart()
    const navigate = useNavigate();
    const cartItem = getCartItem(cruiseId)
    const total = Number(cartItem!.cabins.reduce((accumulator, cab) => accumulator + cab.price, 0).toFixed(2))
    const formattedTotal = new Intl.NumberFormat("it-IT", {
        style: "currency",
        currency: "EUR",
    }).format(total)
    const form = useAppForm({
        defaultValues: {
            adults: cartItem!.cabins.length,
            kids: cartItem!.guests[1],
            cruise_id: cartItem!.cruise.id,
            cabins: cartItem?.cabins.map((cab) => cab.id)
        } as makeReservationSchemaType,
        validators: {
            onChange: makeReservationSchema
        },
        onSubmit: async ({value}) => {
            const response = await makeReservationQuery({adults: value.adults, kids: value.kids, cruise_id: value.cruise_id, cabins: value.cabins})
            if (response) {
                removeItemFromCart(cartItem!.cruise.id)
                navigate({
                    to: `/customers/reservations/${response}`
                })
            } else {
                toast.error("Could not make reservation") 
            }
        },
    })
    const formattedStart = parseStringToDate(cartItem!.cruise.date_start as string, "medium")
    const formattedEnd = parseStringToDate(cartItem!.cruise.date_end as string, "medium")
    const [renderGuestsForm, setRenderGuestsForm] = React.useState<boolean>(false);
    const [renderPaymentForm, setRenderPaymentForm] = React.useState<boolean>(false);
    const [loadAllCabins, setLoadAllCabins] = React.useState<boolean>(false);
    const filteredCabins = cartItem?.cabins.slice(0, loadAllCabins ? cartItem.cabins.length : MAX_FILTERED_CABINS) || []
    return (
        <>   
            <form onSubmit={(e) => {
                e.preventDefault()
                e.stopPropagation()
                form.handleSubmit()
            }}>
                <div className="grid grid-cols-3 gap-8 -mr-[0.75rem] p-10 pb-5">
                    <Card className="col-span-2 font-bold text-[#344767] p-10 text-5xl">
                        <CardContent className="">
                            <p>{cartItem!.cruise.name_cruise}</p>
                            <div className="py-3">
                                <h4 className="inline-flex items-center gap-3 text-2xl underline font-bold text-[#344767] mt-1 justify-left">{formattedStart} - {formattedEnd} <CalendarDays strokeWidth={2}/></h4>
                            </div>
                            <div className="grid grid-cols-4 text-lg py-3 gap-8">
                                {filteredCabins?.map((item: Cabin) => {return <CabinCard key={item.id} cruise={cartItem!.cruise} cabin={item} />})}
                            </div>
                            { ((filteredCabins.length === MAX_FILTERED_CABINS) && !loadAllCabins) && cartItem!.cabins.length > MAX_FILTERED_CABINS
                                ? <div className="flex justify-end pb-3">
                                    <Button type="button" className="text-lg bg-slate-200 text-[#344767] py-5 px-4" variant={"outline"} onClick={() => setLoadAllCabins(true)}>Load all cabins</Button>
                                </div>
                                : null
                            }
                            <div className="inline-flex items-center gap-5 text-xl mt-2">
                                <div className="shadow rounded-xl w-xs">
                                    <form.AppField name="adults" 
                                        listeners={{onChange: ({value}) => selectGuests(cruiseId, value, cartItem!.guests[1])}}>
                                            {(field) => {return <field.PlusMinus label="Adults" 
                                                max={(form.state.values.adults + form.state.values.kids) >= cartItem!.max_guests ? field.state.value : cartItem!.max_guests} 
                                                min={form.state.values.cabins!.length} />}}
                                    </form.AppField>
                                </div>
                                <div className="shadow rounded-xl w-xs">
                                    {!!(cartItem!.cruise.type_cruise == "Per famiglia e bambini" || cartItem!.cruise.type_cruise == "Per famiglia") ?
                                        <form.AppField name="kids" 
                                            listeners={{onChange: ({value}) => selectGuests(cruiseId, cartItem!.guests[0], value)}}>
                                                {(field) => <field.PlusMinus label="Children" 
                                                    max={(form.state.values.adults + form.state.values.kids) >= cartItem!.max_guests ? field.state.value : cartItem!.max_guests} 
                                                    min={0} />}
                                        </form.AppField>
                                        : null
                                    }
                                </div>
                            </div>
                            <div className="mt-4 py-3 flex items-center gap-15">
                                <p className="text-2xl">Total </p>
                                <p className="text-4xl">{formattedTotal}</p>
                            </div>
                            <div>
                                {(form.state.values.cabins!.length > 0 && form.state.values.adults >= form.state.values.cabins!.length && form.state.values.adults + form.state.values.kids <= cartItem!.max_guests) 
                                    ? <Button variant={"outline"} type="button" className='inline-flex items-center mt-2 w-fit rounded-lg bg-gradient-to-tl from-blue-500 to-cyan-300 py-6 px-4 font-bold text-2xl text-[#344767]'
                                        onClick={() => {setRenderGuestsForm(true)
                                            document.getElementById("guests-form")?.scrollIntoView({behavior: 'smooth', block: 'start', inline: 'nearest'})
                                    }}>Next</Button>     
                                    : null
                                }
                            </div>
                        </CardContent>
                    </Card>
                    <div id="payment-elem" className="col-span-1">
                        {!!renderPaymentForm  
                            ? <Card className="p-10 ">
                                <CardContent className="px-1">
                                    <h3 className="font-bold text-[#344767] text-5xl mb-7">Payment details</h3>
                                    <PaymentCard />
                                    <div className="mt-7 flex justify-end ">
                                        <form.AppForm>
                                            <form.Button type="submit" className='w-fit rounded-lg bg-gradient-to-tl from-blue-500 to-cyan-300 py-6 px-4 font-bold text-2xl text-[#344767]'>Pay</form.Button>
                                        </form.AppForm>
                                    </div>
                                </CardContent>
                            </Card>
                            : null
                        } 
                    </div>
                </div>
            </form> 
            <div id="guests-form" className="mb-5 w-full p-10 pt-5">
                {!!renderGuestsForm 
                    ? <>                        
                        <h3 className="font-bold text-[#344767] text-3xl w-fit mb-10">Enter guests' information</h3>
                        <div className="w-full grid grid-cols-3 gap-x-18 gap-y-8 mb-10">
                            {Array.from({ length: form.state.values.adults + form.state.values.kids }, () =>
                                <div className="inline-flex items-center"> 
                                    <GuestsDetailsCard />
                                </div>
                            )}
                        </div>
                        <Button variant={"outline"} type="button" className='inline-flex items-center w-max bg-gradient-to-tl from-blue-500 to-cyan-300 rounded-lg py-7 px-4 font-bold text-2xl text-[#344767]'
                            onClick={() => {setRenderPaymentForm(true)
                                document.getElementById("payment-elem")?.scrollIntoView({behavior: 'smooth', block: 'end', inline: 'nearest'})
                            }}>
                                Go to payment
                        </Button>
                    </>
                    : null
                }
            </div>
        </>
    )
}

// https://dribbble.com/shots/22609874-WEB-Payment-Page
