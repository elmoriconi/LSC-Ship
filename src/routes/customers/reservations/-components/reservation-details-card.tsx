import { Card, CardContent, CardDescription, CardTitle } from "@/components/ui/card"
import { parseStringToDate } from "@/lib/utils"

export type ReservationDetails = {
    id: string
    cruise: {
        name_cruise: string
        date_start: string
        date_end: string
        type_cruise: 'Per famiglia e bambini' | 'Luna di miele tradizionale'| 'Per famiglia' | 'Luna di miele alternativa'
    }
    status: "Active" | "Passed" | "Cancelled"
    price: number
    ship: {
        name_ship: string
        gradoconf: "1" | "2" | "3" | "4" | "5"
    }
    itinerary_name: string
    cabins: [{
        id: string
        type_cabin: 'singola'| 'doppia' | 'famigliare'
    }]
}

type ReservationsDetailsProps = {
    reservation : ReservationDetails
}

export function ReservationDetailsCard({reservation}: ReservationsDetailsProps) {
    const formattedStart = parseStringToDate(reservation.cruise.date_start as string, "medium")
    const formattedEnd = parseStringToDate(reservation.cruise.date_end as string, "medium")
    const formattedPrice = new Intl.NumberFormat("it-IT", {
        style: "currency",
        currency: "EUR",
      }).format(reservation.price)
    const status = ""
    return (
        <>
        <Card>
            <CardContent>
                <div className="flex flex-wrap -mt-0 -mr-[0.75rem] -ml-[0.75rem]">
                    <div className="col-xl-5 col-lg-6 text-center lg:mt-0 lg:w-2/12 lg:flex-none ml-auto">
                        <div className="h-full max-w-full px-3border-radius-lg mx-auto bg-gradient-to-tl from-blue-600 to-cyan-400 rounded-xl"></div>
                    </div>
                    <div className="col-lg-5 mx-auto">
                        <CardTitle className="font-bold text-[#344767] text-xl">{reservation.cruise.name_cruise}</CardTitle>
                        <div className="">
                            <h5 className="justify-left">{formattedStart} - {formattedEnd}</h5>
                            <h5 className="justify-right">{status}</h5>
                        </div>
                        <h6 className="mb-0 mt-3">Price</h6>
                        <h5>{formattedPrice}</h5>
                        <CardTitle className="font-bold text-[#344767] text-sm">Description</CardTitle>
                        <CardDescription>
                            <p>- Cruise type: {reservation.cruise.type_cruise}</p>
                            <p>- Ship info: {reservation.ship.name_ship}, {reservation.ship.gradoconf}</p>
                            <p>- Itinerary: {reservation.itinerary_name}</p>
                            
                        </CardDescription>
                    </div>
                </div>
            </CardContent>
        </Card>
        </>
    )
}
//<p>- Booked cabins: {[reservation.cabins]}</p>