import { parseStringToDate } from "@/lib/utils";
import type { Cruise } from "@/routes/_guestLayout";
import { Card, CardAction, CardContent, CardFooter, CardHeader, CardTitle } from "./ui/card";
import { Link } from "@tanstack/react-router";

type CardListProps = {
    cruise: Cruise
}

export function CruiseCard({cruise}: CardListProps) {
    const formattedStart = parseStringToDate(cruise.date_start as string, "medium")
    const formattedEnd = parseStringToDate(cruise.date_end as string, "medium")
    const formattedPrice = new Intl.NumberFormat("it-IT", {
        style: "currency",
        currency: "EUR",
    }).format(cruise.lowest_price)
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
        <Card className="bg-[#f8fafc] p-6 border border-blue-grey-50 rounded-lg">
            <div className="flex flex-wrap -mx-3 justify-between">
                <div className="px-3 flex-1">
                    <CardHeader>
                        <CardTitle className="font-bold text-[#344767] text-xl">{cruise.name_cruise}</CardTitle>
                    </CardHeader>
                    <CardContent className="font-bold text-[#344767]">
                        <p>{cruise.name_itinerary}</p>
                        <p>Prices starting from {formattedPrice}</p>
                        <p className="text-md underline">{formattedStart} - {formattedEnd}</p>
                        <p>{cruise.ship.name_ship}</p>
                        <div className="inline-flex items-center justify-between">
                            {cruise.ship.gradoconf}
                            {renderStars(Number(cruise.ship.gradoconf))}
                        </div>
                        <p>{cruise.type_cruise}</p>
                    </CardContent>
                    <CardFooter>
                        <CardAction className="mt-3 text-sm font-bold text-[#344767]">
                            <Link className="hover:bg-accent hover:text-blue-600 dark:hover:bg-accent/50 hover:underline" 
                            to="/cruises/$cruiseId" params={{cruiseId: cruise.id}}>See Cruise ➜</Link></CardAction>
                    </CardFooter>
                </div>
                <div className="max-w-full max-h-full px-3 mt-4 text-center rounded-xl lg:mt-0 lg:w-4/12 lg:flex-none flex items-center">
                    <img loading="lazy" className="w-full min-h-[105px] max-h-[135px] rounded-xl" 
                        src={`http://localhost/static/${cruise.img_url}`} 
                        alt={cruise.name_cruise}
                        onError={(e) => {                        
                            e.currentTarget.src = "public/placeholder.png";
                            e.currentTarget.onerror = null;
                        }} 
                    />
                </div>
            </div>
        </Card>
    )
}