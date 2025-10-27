import { CancellationAlert } from "@/components/cancellation-alert"
import { Card, CardContent, CardDescription, CardTitle } from "@/components/ui/card"
import { parseStringToDate } from "@/lib/utils"
import { Link } from "@tanstack/react-router"
import { CalendarDays } from "lucide-react"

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
    itinerary_id: string,
    itinerary_name: string
    cabins: Array<{
        num: string
        type_cabin: 'singola' | 'doppia' | 'famigliare'
    }>

}

type ReservationsDetailsProps = {
    reservation: ReservationDetails
}

// function StatusComponent({ reservation }: ReservationsDetailsProps) {
//     if (reservation.status == "Active"){
//         return <span className="py-1 px-2 text-xs rounded-sm inline-block whitespace-nowrap bg-lime-200 text-center align-baseline font-bold leading-none text-lime-700">Active</span>
//     } else if (reservation.status == "Passed") {
//         return <span className="py-1 px-2 text-xs rounded-sm inline-block whitespace-nowrap bg-gray-200 text-center align-baseline font-bold leading-none text-gray-700">Passed</span>
//     } else {
//         return <span className="py-1 px-2 text-xs rounded-sm inline-block whitespace-nowrap bg-red-200 text-center align-baseline font-bold leading-none text-red-700">Cancelled</span>
//     }
// }

export function ReservationDetailsCard({ reservation }: ReservationsDetailsProps) {
    const formattedStart = parseStringToDate(reservation.cruise.date_start as string, "medium")
    const formattedEnd = parseStringToDate(reservation.cruise.date_end as string, "medium")
    const formattedPrice = new Intl.NumberFormat("it-IT", {
        style: "currency",
        currency: "EUR",
    }).format(reservation.price)

    if (!(reservation.status === "Cancelled")) {
        const now = new Date();
        reservation.status = now < new Date(reservation.cruise.date_start) ? "Active" : "Passed"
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
        ))
        const emptyStars = Array.from({ length: maxStars - count }, (_, i) => (
            <img
                key={`empty-${i}`}
                className="ml-1"
                src="/star-icon.svg"
                width="16"
                height="16"
                alt="empty star"
            />
        ))
        return [...filledStars, ...emptyStars]
    }
    return (
        <Card className="rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300">
            <CardContent className="p-6">
                <div className="flex flex-col lg:flex-row gap-6 lg:gap-12">
                    <div className="lg:w-5/12 flex-shrink-0">
                        <img
                            loading="lazy"
                            className="w-full h-[240px] lg:h-[450px] object-cover rounded-xl shadow-md"
                            src={reservation.cruise.img_url ?? "public/placeholder.png"}
                            alt={`Image of ${reservation.cruise.name_cruise}`}
                            onError={(e) => { e.currentTarget.src = "/placeholder.png"; e.currentTarget.onerror = null }}
                        />
                    </div>
                    <div className="lg:w-7/12 flex flex-col justify-between">
                        <div>
                            <CardTitle className="text-2xl lg:text-3xl font-extrabold text-[#1b2a41]">{reservation.cruise.name_cruise}</CardTitle>
                            <h5 className="text-lg underline text-[#1b2a41] font-bold gap-3 mt-1 inline-flex items-center">
                                {formattedStart} - {formattedEnd}
                                <CalendarDays size={21} strokeWidth={2}/>
                            </h5>
                            <div className="mt-3 mb-3">
                                <h6 className="text-xs text-gray-500 uppercase font-semibold">Price</h6>
                                <span className="text-xl font-bold text-blue-700">{formattedPrice}</span>
                            </div>
                            <p className={`inline-block px-3 py-1.5 my-0 rounded-lg text-xs font-semibold
                                ${reservation.status === 'Active' ? 'bg-green-300 text-green-800' 
                                : reservation.status === 'Passed' ? 'bg-yellow-300 text-yellow-800' 
                                : 'bg-red-300 text-red-800'}`}>
                                {reservation.status.toUpperCase()}
                            </p>                            
                            <CardTitle className="mt-3.5 mb-2 text-xs font-bold text-slate-700">Description</CardTitle>
                            <CardDescription className="text-gray-700 text-sm">
                                <ul className="pl-6 list-disc space-y-1">
                                    <li>Cruise type: {reservation.cruise.type_cruise}</li>
                                    <li>
                                        <div className="inline-flex">
                                            Ship info: {reservation.ship.name_ship}, {reservation.ship.gradoconf}{" "}
                                            <span className="inline-flex">{renderStars(Number(reservation.ship.gradoconf))}</span>
                                        </div>
                                    </li>
                                    <li>
                                        <Link className="text-blue-600 hover:text-blue-500"
                                            to="/itineraries/$itineraryId"
                                            params={{ itineraryId: reservation.itinerary_id }}>
                                            Itinerary: {reservation.itinerary_name}
                                        </Link>
                                    </li>
                                    {reservation.cabins.map((item) => (
                                        <li key={item.num}>Cabin: {item.num}, {item.type_cabin}</li>
                                    ))}
                                </ul>
                            </CardDescription>
                        </div>
                        {reservation.status === 'Active' && <div className="mt-4"><CancellationAlert id={reservation.id} /></div>}
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}