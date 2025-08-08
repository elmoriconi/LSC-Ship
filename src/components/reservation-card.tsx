import type { Reservations } from "@/routes/customers/-components/columns";
import { Card, CardAction, CardContent, CardFooter, CardHeader, CardTitle } from "./ui/card";
import { parseStringToDate } from "@/lib/utils";
import { Link } from "@tanstack/react-router";

type CardListProps = {
    reservation: Reservations
}

export function ReservationCard({reservation}: CardListProps) {
    const formattedStart = parseStringToDate(reservation.cruise.date_start as string, "medium")
    const formattedEnd = parseStringToDate(reservation.cruise.date_end as string, "medium")
    const formattedPrice = new Intl.NumberFormat("it-IT", {
        style: "currency",
        currency: "EUR",
      }).format(reservation.price)
    return (
        <>
            <Card className="bg-[#f8fafc] p-6 border border-blue-grey-50 rounded-lg">
                <div className="flex flex-wrap -mx-3 justify-between">
                    <div className="px-3 flex-1">
                        <CardHeader>
                            <CardTitle className="font-bold text-[#344767] text-xl">{reservation.cruise.name_cruise}</CardTitle>
                        </CardHeader>
                        <CardContent className="font-bold text-[#344767]">
                            <p>{formattedStart} - {formattedEnd}</p>
                            <p>{formattedPrice}</p>
                            <p>{reservation.status}</p>
                        </CardContent>
                        <CardFooter>
                            <CardAction className="mt-3 text-sm font-bold text-[#344767]"><Link to="/customers/reservations/$reservationId" params={{reservationId: reservation.id}}>See Reservation</Link></CardAction>
                        </CardFooter>
                    </div>
                    <div className="max-w-full max-h-full px-3 mt-4 text-center rounded-xl lg:mt-0 lg:w-4/12 lg:flex-none">
                        <img loading="lazy" className="w-full max-h-[135px] rounded-xl" src={`http://localhost/static/${reservation.cruise.img_url}`} />
                    </div>
                </div>
            </Card>
        </>
    )
}