import { parseStringToDate } from "@/lib/utils";
import type { Cruise } from "@/routes/_guestLayout";
import { Card, CardAction, CardContent, CardFooter, CardHeader, CardTitle } from "./ui/card";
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
    console.log(cruise)

    return (
<Card className="w-full h-300px bg-gradient-to-br from-white via-slate-100 to-white p-6 border border-blue-50 rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300 flex flex-col lg:flex-row gap-6">
  {/* Testo crociera */}
  <div className="flex-1 flex flex-col justify-between min-h-[280px]">
    <CardHeader>
      <CardTitle className="font-extrabold text-[#1b2a41] text-2xl mb-2">
        {cruise.name_cruise}
      </CardTitle>
    </CardHeader>

    <CardContent className="text-[#344767] space-y-2 font-semibold">
      {cruise.itinerary_name ? (
        <p className="text-lg">{cruise.itinerary_name}</p>
      ) : (
        <p className="text-lg text-gray-400 italic">Itinerary not available</p>
      )}
      <p className="text-md text-blue-600">
        Prices starting from {formattedPrice}
      </p>
      <p className="text-sm text-gray-500 underline">
        {formattedStart} - {formattedEnd}
      </p>
      <p className="text-md font-medium">{cruise.ship.name_ship}</p>
      <div className="inline-flex items-center gap-2 mt-1">
        <span>{cruise.ship.gradoconf}</span>
        {renderStars(Number(cruise.ship.gradoconf))}
      </div>
      <p className="text-sm italic text-gray-600">{cruise.type_cruise}</p>
    </CardContent>

    <CardFooter>
      <CardAction className="mt-4 text-sm font-bold text-[#1b2a41]">
        <Link
          className="px-3 py-1 rounded-lg bg-blue-50 text-blue-600 font-semibold hover:bg-blue-100 hover:shadow-md hover:scale-105 transition-all duration-300"
          to="/cruises/$cruiseId"
          params={{ cruiseId: cruise.id }}
        >
          See Cruise ➜
        </Link>
      </CardAction>
    </CardFooter>
  </div>

  {/* Immagine crociera */}
  <div className="lg:w-4/12 w-full flex-shrink-0 flex items-center justify-center">
    <img
      loading="lazy"
      className="w-full h-[160px] rounded-xl object-cover shadow-md hover:scale-105 transition-transform duration-300"
      src={`http://localhost/static/${cruise.img_url}`}
      alt={cruise.name_cruise}
      onError={(e) => {
        e.currentTarget.src = "/placeholder.png";
        e.currentTarget.onerror = null;
      }}
    />
  </div>
</Card>

    );
}
