import { CancellationAlert } from "@/components/cancellation-alert"
import { Card, CardContent, CardDescription, CardFooter, CardTitle } from "@/components/ui/card"
import { parseStringToDate } from "@/lib/utils"
import { Link } from "@tanstack/react-router"

export type ReservationDetails = {
    id: string
    cruise: {
        name_cruise: string
        date_start: string
        date_end: string
        type_cruise: 'Per famiglia e bambini' | 'Luna di miele tradizionale' | 'Per famiglia' | 'Luna di miele alternativa'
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
        type_cabin: 'singola' | 'doppia' | 'famigliare'
    }]
}

type ReservationsDetailsProps = {
    reservation: ReservationDetails
}

export function ReservationDetailsCard({ reservation }: ReservationsDetailsProps) {
    const formattedStart = parseStringToDate(reservation.cruise.date_start as string, "medium")
    const formattedEnd = parseStringToDate(reservation.cruise.date_end as string, "medium")
    const formattedPrice = new Intl.NumberFormat("it-IT", {
        style: "currency",
        currency: "EUR",
    }).format(reservation.price)
    if (!(reservation.status == "Cancelled")) {
        const now = new Date();
        if (now < new Date(reservation.cruise.date_start)) {
            reservation.status = "Active"
        } else {
            reservation.status = "Passed"
        }
    }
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
        <>
            <Card>
                <CardContent className="px-7">
                    <div className="flex flex-wrap -mt-0 -mr-[0.75rem]">
                        <div className="xl:w-5/12 lg:w-5/12 justify-items-start lg:mt-0 lg:flex-none ">
                            <div className="h-full max-w-full bg-gradient-to-tl from-blue-600 to-cyan-400 rounded-xl"></div>
                        </div>
                        <div className="lg:w-6/12 mx-auto">
                            <CardTitle className="font-bold text-[#344767] text-3xl">{reservation.cruise.name_cruise}</CardTitle>
                            <div className="mt-6 text-lg font-bold text-[#344767]">
                                <h5 className="justify-left">{formattedStart} - {formattedEnd}</h5>
                                <h5 className="justify-right">Status: {reservation.status}</h5>
                                <h6 className="">Price: {formattedPrice}</h6>
                            </div>
                            <CardTitle className="font-bold text-[#344767] text-lg mt-4 mb-2">Description</CardTitle>
                            <CardDescription className="text-[#344767] font-bold">
                                <ul className="list-disc list-inside">
                                    <li>Cruise type: {reservation.cruise.type_cruise}</li>
                                    <li>
                                        <div className="inline-flex items-center justify-between">
                                            Ship info: {reservation.ship.name_ship}, {reservation.ship.gradoconf}
                                            {renderStars(Number(reservation.ship.gradoconf))}
                                        </div>
                                    </li>
                                    <li><Link className="hover:text-blue-500" to="/register">Itinerary: {reservation.itinerary_name}</Link></li>
                                    {reservation.cabins.map((item) => (
                                        <ul className="list-disc list-inside">
                                            <li key={item.id}>Cabin: {item.id}, {item.type_cabin}</li>
                                        </ul>
                                    ))}
                                </ul>
                            </CardDescription>
                        </div>
                    </div>
                </CardContent>
                <CardFooter className="justify-end">
                    <CancellationAlert id={reservation.id}/>
                </CardFooter>
            </Card>
        </>
    )
}

// itinerary link to="/$itineraryName" to see details (list of destinations)