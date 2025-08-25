import { CancellationAlert } from "@/components/cancellation-alert"
import { Card, CardContent, CardDescription, CardTitle } from "@/components/ui/card"
import { parseStringToDate } from "@/lib/utils"
import { Link } from "@tanstack/react-router"

export type ReservationDetails = {
    id: string
    cruise: {
        name_cruise: string
        date_start: string
        date_end: string
        type_cruise: 'Per famiglia e bambini' | 'Luna di miele tradizionale' | 'Per famiglia' | 'Luna di miele alternativa'
        img_url: string
    }
    status: "Active" | "Passed" | "Cancelled"
    price: number
    ship: {
        name_ship: string
        gradoconf: "1" | "2" | "3" | "4" | "5"
    }
    itinerary_name: string
    cabins: [{
        num: string
        type_cabin: 'singola' | 'doppia' | 'famigliare'
    }]
}

type ReservationsDetailsProps = {
    reservation: ReservationDetails
}

function StatusComponent({ reservation }: ReservationsDetailsProps) {
    if (reservation.status == "Active"){
        return <span className="py-1 px-2 text-xs rounded-sm inline-block whitespace-nowrap bg-lime-200 text-center align-baseline font-bold leading-none text-lime-700">Active</span>
    } else if (reservation.status == "Passed") {
        return <span className="py-1 px-2 text-xs rounded-sm inline-block whitespace-nowrap bg-grey-200 text-center align-baseline font-bold leading-none text-gray-700">Passed</span>
    } else {
        return <span className="py-1 px-2 text-xs rounded-sm inline-block whitespace-nowrap bg-red-200 text-center align-baseline font-bold leading-none text-red-700">Cancelled</span>
    }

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
                <CardContent className="px-4">
                    <div className="flex flex-wrap gap-12 -mt-0 -mr-[0.75rem]">
                        <div className="xl:w-5/12 lg:w-5/12 justify-items-start lg:mt-0 lg:flex-none ">
                            <img loading="lazy" className="w-full rounded-xl" 
                            src={`http://localhost/static/${reservation.cruise.img_url}`} 
                            onError={(e) => {                        
                                e.currentTarget.src = "/public/placeholder.png";
                                e.currentTarget.onerror = null;
                            }} />
                        </div>
                        <div className="lg:w-6/12 mx-auto">
                            <CardTitle className="font-bold text-[#344767] text-3xl">{reservation.cruise.name_cruise}</CardTitle>
                             <h5 className="text-sm font-bold text-[#344767] justify-left">{formattedStart} - {formattedEnd}</h5>
                            <div className="mt-6 font-bold text-[#344767]">
                                <h6 className="text-sm">Price</h6>
                                <h5 className="dark:text-white">{formattedPrice}</h5>
                                <StatusComponent reservation={reservation} />
                            </div>
                            <CardTitle className="inline-block mt-6 mb-2 ml-1 font-bold text-xs text-slate-700 dark:text-white/80">Description</CardTitle>
                            <CardDescription className="text-[#344767]">
                                <ul className="pl-8 mt-0 mb-4 list-disc text-sm">
                                    <li>Cruise type: {reservation.cruise.type_cruise}</li>
                                    <li>
                                        <div className="inline-flex items-center justify-between">
                                            Ship info: {reservation.ship.name_ship}, {reservation.ship.gradoconf}
                                            {renderStars(Number(reservation.ship.gradoconf))}
                                        </div>
                                    </li>
                                    <li><Link className="hover:text-blue-500" to="/register">Itinerary: {reservation.itinerary_name}</Link></li>
                                    {reservation.cabins.map((item) => (
                                        <li key={item.num}>Cabin: {item.num}, {item.type_cabin}</li>
                                    ))}
                                </ul>
                            </CardDescription>
                            {reservation.status == 'Active' && <CancellationAlert id={reservation.id} />}
                        </div>
                    </div>
                </CardContent>
            </Card>
        </>
    )
}
// itinerary link to="/$itineraryName" to see details (list of destinations)

