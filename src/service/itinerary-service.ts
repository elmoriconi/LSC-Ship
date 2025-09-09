import { queryOptions } from "@tanstack/react-query"

export const itinerariesQuery = () => {
    return queryOptions({
        queryKey: ["allItineraries"],
        queryFn: fetchItineraries
    })
}

async function fetchItineraries() {
    const response = await fetch('http://localhost/api/v0/itinerary', {
        method: 'GET',
        credentials: 'include',
    })
    return await response.json();
}