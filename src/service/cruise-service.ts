import type { searchCruiseSchemaType } from "@/routes/_guestLayout/homepage/-components/search-form";
import { queryOptions } from "@tanstack/react-query"

export const cruisesQuery = () => {
    return queryOptions({
        queryKey: ["allCruises"],
        queryFn: fetchCruises
    })
}

async function fetchCruises() {
    const response = await fetch('http://localhost/api/v0/cruise', {
        method: 'GET',
        credentials: 'include',
    })
    return await response.json();
}

function isNull(value: (string | number)[] | string | null) {
    if (!value || !value.length) {
        return null
    } else {
        return value
    }
}

export async function fetchFilteredCruises({params}: {params: searchCruiseSchemaType}) {
    const response = await fetch(`http://localhost/api/v0/cruise/filtered_cruises`, {
        method: "POST",
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(
            {num_guests:params.adults+params.kids, 
            num_cabins:params.num_cabins,
            name_itinerary:isNull(params.itinerary_name),
            date_start:params.period.from?.toISOString(),
            date_end:params.period.to?.toISOString(),
            cruise_type:isNull(params.cruise_type),
            gradoconf:isNull(params.gradoConf)
        }),
        credentials: "include"
    })
    if (!response.ok) {
        throw new Error("No results match your filters")
    }
    return await response.json();   
}

export const cruiseDetailsQuery = ( cruiseId: string ) => {
    return queryOptions({
        queryKey: ["cruiseID", cruiseId],
        queryFn: () => fetchCruiseDetails(cruiseId),
    });
}

async function fetchCruiseDetails(cruiseId: string) {
    const response = await fetch(`http://localhost/api/v0/cruise/${cruiseId}`, {
        method: 'GET',
        credentials: 'include'
    })
    return await response.json()
}