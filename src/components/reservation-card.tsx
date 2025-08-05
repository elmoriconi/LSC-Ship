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
            <Card className="grid size-auto bg-[#f8fafc] p-6 border border-blue-grey-50 rounded-lg scroll-mt-48 overflow-x-scroll lg:overflow-visible">
                <div className="flex flex-wrap -mx-3">
                    <div className="max-w-full px-3 lg:w-1/2 lg:flex-none">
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
                    <div className="max-w-full px-3 mt-12 ml-auto text-center lg:mt-0 lg:w-5/12 lg:flex-none">
                        <div className="h-full max-w-full px-3 bg-gradient-to-tl from-blue-600 to-cyan-400 rounded-xl">
                        </div>
                    </div>
                </div>
            </Card>
        </>
    )
}