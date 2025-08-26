import { queryOptions } from "@tanstack/react-query"

export const cruisesQuery = () => {
    return queryOptions({
        queryKey: ["activeCruises"],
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