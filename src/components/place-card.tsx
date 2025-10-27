
import { Link } from "@tanstack/react-router";
import { Card, CardContent, CardHeader } from "./ui/card";
import type { Place } from "@/routes/_guestLayout/-homepage/search-place";

type CardListProps = {
  place: Place;
};

export function PlaceCard({ place }: CardListProps) {
  return (
    <Card className="w-[450px] gap-0 max-w-4xl mt-0 rounded-2xl p-0 bg-white shadow-lg hover:shadow-2xl transition-shadow duration-300 overflow-hidden grid flex flex-col">
      <CardHeader className="p-0 display:flex w-full h-[270px] overflow-hidden relative">
        <img
          loading="lazy"
          className="w-full h-full object-cover object-center  "
          alt={place.name_place}
          src={place.img_url ?? "/placeholder.png"}
          onError={(e) => {
            e.currentTarget.src = "/placeholder.png";
            e.currentTarget.onerror = null;
          }}
        />
      </CardHeader>
      <CardContent className="flex items-center justify-between mt-0 px-3 py-2 bg-white/90 border-t border-gray-100">
        <h2 className="text-lg font-semibold text-[#1b2a41] truncate">
          {place.name_place}
        </h2>
        <Link to ="/destinations/$destinationId" params = {{destinationId:place.destination_id}}
          className="px-3 py-1.5 rounded-lg bg-blue-50 text-blue-600 font-medium text-sm hover:bg-blue-100 hover:shadow-md transition-all duration-300"
        >
          See Place ➜
        </Link>
      </CardContent>
    </Card>
  );
}
