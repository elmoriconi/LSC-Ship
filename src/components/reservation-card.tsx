import type { Reservations } from "@/routes/customers/-components/columns";
import { Card, CardAction, CardContent, CardFooter, CardHeader, CardTitle } from "./ui/card";
import { parseStringToDate } from "@/lib/utils";
import { Link } from "@tanstack/react-router";

type CardListProps = {
    reservation: Reservations;
};

export function ReservationCard({ reservation }: CardListProps) {
    const formattedStart = parseStringToDate(reservation.cruise.date_start as string, "medium");
    const formattedEnd = parseStringToDate(reservation.cruise.date_end as string, "medium");
    const formattedPrice = new Intl.NumberFormat("it-IT", {
        style: "currency",
        currency: "EUR",
    }).format(reservation.price);

    let statusClass: string;

    if (reservation.status === "Active") {
    statusClass = "bg-green-300 text-green-800";
    } else if (reservation.status === "Passed") {
    statusClass = "bg-yellow-300 text-yellow-800";
    } else {
    statusClass = "bg-red-300 text-red-800";
    }

    return (
        <Card className="bg-gradient-to-br from-white via-slate-100 to-white p-6 rounded-2xl shadow-md hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 border border-gray-200">
            <div className="flex flex-wrap -mx-3 justify-between items-center">
                <div className="px-3 flex-1">
                    <CardHeader>
                        <CardTitle className="font-extrabold text-[#1b2a41] text-2xl mb-2">
                            {reservation.cruise.name_cruise}
                        </CardTitle>
                    </CardHeader>

                    <CardContent className="space-y-1 text-[#1b2a41] font-semibold">
                        <p className="text-sm text-gray-500">
                            {formattedStart}{" - "}{formattedEnd}
                        </p>

                        <p className="text-lg text-blue-600 font-bold">{formattedPrice}</p>

                        <p className={`inline-block px-3 py-1.5 mt-1 rounded-lg text-xs font-semibold ${statusClass}`}>
                            {reservation.status.toUpperCase()}
                        </p>
                    </CardContent>

                    <CardFooter>
                        <CardAction className="mt-3 text-sm font-bold text-[#1b2a41]">
                            <Link
                                className="inline-block px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-400 text-white font-semibold rounded-xl shadow-md hover:from-blue-400 hover:to-cyan-300 hover:scale-105 transition-all duration-300"
                                to="/customers/reservations/$reservationId"
                                params={{ reservationId: reservation.id }}
                            >
                                See Reservation ➜
                            </Link>
                        </CardAction>
                    </CardFooter>
                </div>

                {/* Immagine crociera */}
                <div className="max-w-full max-h-full px-3 mt-4 text-center rounded-xl lg:mt-0 lg:w-4/12 flex items-center justify-center">
                    <img
                        loading="lazy"
                        className="w-full min-h-[120px] max-h-[150px] rounded-xl object-cover shadow-lg hover:scale-105 transition-transform duration-300"
                        src={reservation.cruise.img_url ?? "/placeholder.png"}
                        onError={(e) => {
                            e.currentTarget.src = "public/placeholder.png";
                            e.currentTarget.onerror = null;
                        }}
                    />
                </div>
            </div>
        </Card>
    );
}
