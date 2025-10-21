import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { DetailItinerary } from "../$itineraryId"
import { Link } from "@tanstack/react-router"
import { CalendarDays, Earth } from "lucide-react"

export type ItineraryDetailsProps = {
    itinerary: DetailItinerary
}

export function ItineraryDetailsCard({itinerary}: ItineraryDetailsProps) {
    return (
        <Card className="w-full my-3 mx-auto p-6 rounded-2xl shadow-md hover:shadow-2xl border border-gray-200 dark:border-gray-700">
            <CardHeader>
                <CardTitle className="font-extrabold text-[#1b2a41] text-center text-5xl mb-2">
                    {itinerary.name_itinerary}
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-[#1b2a41] font-semibold grid grid-cols-3 -mr-[0.75rem] pb-5">
                <div className="col-span-1 font-bold text-[#1b2a41] p-10 text-xl">
                    <strong className="text-2xl">Cruises:</strong>
                    <ul className="list-disc list-inside mt-2 space-y-2">
                        {itinerary?.cruises?.length ? (
                        itinerary.cruises.map((cruise) => (
                            <li key={cruise.id} className="hover:bg-gray-200 dark:hover:bg-gray-800 rounded-md px-3 py-2 transition-colors flex justify-between items-center">
                                <div>
                                    <div className="inline-flex items-center">
                                        <Link
                                            to={"/cruises/$cruiseId"}
                                            params={{ cruiseId: cruise.id }}
                                            className="text-blue-600 dark:text-blue-400 hover:underline font-medium">
                                            {cruise.name_cruise}
                                        </Link>
                                        <span className="italic text-base opacity-80 ml-2">
                                            ({cruise.type_cruise})
                                        </span>
                                    </div>
                                    <div>
                                        <span className="text-lg inline-flex items-center gap-1 mt-3">
                                            {new Date(cruise.date_start).toLocaleDateString()} - {" "}
                                            {new Date(cruise.date_end).toLocaleDateString()}
                                            <CalendarDays size={18} strokeWidth={2}/>
                                        </span>
                                    </div>
                                    <div className="mt-5">
                                        <img src={cruise.img_url ?? "/placeholder.png"} className="rounded-2xl h-70 w-90" />
                                    </div>
                                </div>
                            </li>
                        ))
                        ) : (
                            <li className="text-gray-500 italic">No cruises available</li>
                        )}
                    </ul>
                </div>
                <div className="col-span-2 font-bold text-[#1b2a41] p-10 text-xl">
                    <strong className="text-2xl mb-2 block">Destinations:</strong>
                    <ul className="mt-2 space-y-4 grid grid-cols-2">
                        {!!itinerary?.destinations?.length ? (
                        itinerary.destinations.map((dest) => (
                            <li key={dest.id} className="hover:bg-gray-200 dark:hover:bg-gray-800 rounded-md px-3 py-2 transition-colors flex justify-between items-center col-span-1">
                                <div>
                                    <div className="inline-flex items-center">
                                        <Link
                                            to={"/destinations/$destinationId"}
                                            params={{ destinationId: dest.id }}
                                            className="text-blue-600 dark:text-blue-400 hover:underline font-medium">
                                            {dest.name_destination}
                                        </Link>
                                        <span className="italic text-base opacity-80 ml-2">
                                            ({dest.type_destination})
                                        </span>
                                    </div>
                                    <div>
                                        <span className="text-lg inline-flex items-center gap-1 mt-3">
                                            {dest.continent}
                                            <Earth size={18} strokeWidth={2} />
                                        </span>
                                    </div>
                                    <div className="mt-5">
                                        <img src={dest.img_url ?? "/placeholder.png"} className="rounded-2xl h-70 w-90" />
                                    </div>
                                </div>
                            </li>
                        ))
                        ) : (
                            <li className="text-gray-500 italic">No destinations available</li>
                        )}
                    </ul>
                </div>
            </CardContent>
        </Card>    
    )
}