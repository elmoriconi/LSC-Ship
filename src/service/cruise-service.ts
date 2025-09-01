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

export async function fetchFilteredCruises({params}: {params: searchCruiseSchemaType}) {
    const response = await fetch(`http://localhost/api/v0/cruise/filtered_cruises`, {
        method: "POST",
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(
            {num_guests:params.adults+params.kids, 
            num_cabins:params.num_cabins,
            name_itinerary:params.itinerary_name,
            date_start:params.period["from"],
            date_end:params.period["to"],
            cruise_type:params.cruise_type,
            gradoconf:params.gradoConf
        }),
        credentials: "include"
    })
    return await response.json();
}