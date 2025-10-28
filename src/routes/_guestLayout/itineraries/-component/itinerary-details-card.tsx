import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { DetailItinerary } from "../$itineraryId"
import { Link } from "@tanstack/react-router"
import { CalendarDays, Earth } from "lucide-react"

export type ItineraryDetailsProps = {
    itinerary: DetailItinerary
}

export function ItineraryDetailsCard({itinerary}: ItineraryDetailsProps) {
return (
  <Card className="w-full my-6 mx-auto p-0y10 rounded-2xl shadow-lg hover:shadow-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 transition-all">
    <CardHeader className="text-center">
      <CardTitle className="font-extrabold text-[#1b2a41] dark:text-white text-4xl md:text-5xl mb-3 tracking-tight">
        {itinerary.name_itinerary}
      </CardTitle>
    </CardHeader>

    <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-8 text-[#1b2a41] dark:text-gray-200 font-semibold">
      {/* --- COLONNA SINISTRA --- */}
      <div className="col-span-1 flex flex-col py-6 dark:bg-gray-800 border-r border-gray-200 pr-8 dark:border-gray-700">
        <h3 className="text-2xl font-bold mb-4 text-blue-700  dark:text-blue-400">Cruises</h3>
        <ul className="space-y-4 ">
          {itinerary?.cruises?.length ? (
            itinerary.cruises.map((cruise) => (
              <li
                key={cruise.id}
                className="hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl px-4 py-3 transition-all border border-gray-100 dark:border-gray-700"
              >
                <div className="flex flex-col">
                  <div className="flex items-center justify-between">
                    <Link
                      to={"/cruises/$cruiseId"}
                      params={{ cruiseId: cruise.id }}
                      className="text-blue-600 dark:text-blue-400 hover:underline font-semibold"
                    >
                      {cruise.name_cruise}
                    </Link>
                    <span className="italic text-sm opacity-75">({cruise.type_cruise})</span>
                  </div>

                  <div className="mt-2 text-sm flex items-center gap-2 text-gray-600 dark:text-gray-300">
                    <CalendarDays size={16} strokeWidth={2} />
                    {new Date(cruise.date_start).toLocaleDateString()} →{" "}
                    {new Date(cruise.date_end).toLocaleDateString()}
                  </div>

                  <div className="mt-3 w-full flex justify-center">
                    <img
                      src={cruise.img_url ?? "/placeholder.png"}
                      alt={cruise.name_cruise}
                      className="rounded-xl w-full h-48 object-cover"
                    />
                  </div>
                </div>
              </li>
            ))
          ) : (
            <li className="text-gray-500 italic text-sm">No cruises available</li>
          )}
        </ul>
      </div>

      {/* --- COLONNA DESTRA --- */}
      <div className="col-span-2 flex flex-col  py-6 pl-3dark:bg-gray-800  dark:border-gray-700">
        <h3 className="text-2xl font-bold mb-4 text-blue-700 dark:text-blue-400">Destinations</h3>
        <ul className="grid grid-cols-1 lg:grid-cols-2  gap-6">
          {itinerary?.destinations?.length ? (
            itinerary.destinations.map((dest) => (
              <li
                key={dest.id}
                className="hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl px-4 py-3 transition-all border border-gray-100 dark:border-gray-700"
              >
                <div className="flex flex-col">
                  <div className="flex items-center justify-between">
                    <Link
                      to={"/destinations/$destinationId"}
                      params={{ destinationId: dest.id }}
                      className="text-blue-600 dark:text-blue-400 hover:underline font-semibold"
                    >
                      {dest.name_destination}
                    </Link>
                    <span className="italic text-sm opacity-75">({dest.type_destination})</span>
                  </div>

                  <div className="mt-2 text-sm flex items-center gap-2 text-gray-600 dark:text-gray-300">
                    <Earth size={16} strokeWidth={2} />
                    {dest.continent}
                  </div>

                  <div className="mt-3 w-full flex justify-center">
                    <img
                      src={dest.img_url ?? "/placeholder.png"}
                      alt={dest.name_destination}
                      className="rounded-xl w-full h-48 object-cover"
                    />
                  </div>
                </div>
              </li>
            ))
          ) : (
            <li className="text-gray-500 italic text-sm">No destinations available</li>
          )}
        </ul>
      </div>
    </CardContent>
  </Card>
);

}