import { queryOptions } from "@tanstack/react-query";

export const destinationDetailsByPlaceQuery = ( placeId: string ) => {
    return queryOptions({
        queryKey: ["placeId", placeId],
        queryFn: () => fetchDestinationDetailsByPlace(placeId),
    });
}

async function fetchDestinationDetailsByPlace( placeId: string ) {
    const response = await fetch(`http://localhost/api/v0/place/place_destination/${placeId}`, {
        method: 'GET',
        credentials: 'include',
    });
    return await response.json()
}