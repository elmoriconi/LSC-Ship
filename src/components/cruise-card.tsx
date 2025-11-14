import { parseStringToDate } from "@/lib/utils";
import type { Cruise } from "@/routes/_guestLayout";
import { Card, CardContent, CardFooter, CardHeader} from "./ui/card";
import { Link } from "@tanstack/react-router";

type CardListProps = {
  cruise: Cruise;
};

export function CruiseCard({ cruise }: CardListProps) {
  const formattedStart = parseStringToDate(cruise.date_start as string, "medium");
  const formattedEnd = parseStringToDate(cruise.date_end as string, "medium");
  const formattedPrice = new Intl.NumberFormat("it-IT", {
      style: "currency",
      currency: "EUR",
  }).format(cruise.lowest_price);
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
    <Card className="w-full max-w-4xl mx-auto rounded-2xl py-0 bg-white hover:shadow-md transition-shadow duration-300 overflow-hidden gap-4 h-full">
      <CardHeader className="p-0 w-full h-[300px] flex overflow-hidden relative">
        <img
          loading="lazy"
          className="w-full h-full object-cover mb-0 object-center"
          alt={cruise.name_cruise}
          src={cruise.img_url ?? "/placeholder.png"} //immagini 800×800
          onError={(e) => {
            e.currentTarget.src = "/placeholder.png"; // fallback
            e.currentTarget.onerror = null;
          }}
        />
      </CardHeader>
      <CardContent className="px-4 py-0 mt-0 flex justify-between">
        <h2 className="text-lg font-bold text-[#1b2a41] truncate">{cruise.name_cruise}</h2>
        <Link
              to="/cruises/$cruiseId"
              params={{ cruiseId: cruise.id }}
              preload="intent"
            className="px-3 py-1 rounded-lg bg-blue-50 text-blue-600 font-semibold text-sm hover:bg-blue-100 hover:shadow-md transition-all duration-300">
            See Cruise ➜
            </Link>

      </CardContent>
      <CardFooter className="border-t border-gray-200 flex justify-between px-4 py-3 text-sm text-gray-700 relative mt-0 mb-2">
        <div className="space-y-1 text-left">
          <p className="font-semibold ">Itinerary:{" "}<span className="font-normal">{cruise.name_itinerary}</span></p>
          <p className="font-semibold">Lowest Price:{" "}<span className="font-normal">{formattedPrice}</span></p>
          <p className="font-semibold">Dates:{" "}<span className="font-normal">{formattedStart}{" "}-{" "}{formattedEnd}</span></p>
        </div>
        <div className="space-y-1 text-right">
          <p className="font-semibold">Ship:{" "}<span className="font-normal">{cruise.ship.name_ship}</span></p>
          <p className="font-semibold flex items-center justify-end gap-1">
            Grade:
            <span className="font-normal flex items-center">
              {cruise.ship.gradoconf}{renderStars(Number(cruise.ship.gradoconf))}
            </span>
          </p>
          <p className="font-semibold">Cruise type:{" "}<span className="font-normal">{cruise.type_cruise}</span></p>
        </div>
      </CardFooter>
    </Card>
  );
}
