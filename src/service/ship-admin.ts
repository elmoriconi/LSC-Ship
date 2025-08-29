
import { queryOptions } from "@tanstack/react-query";


export const shipsQueryOptions = () => {
    return queryOptions({
        queryKey: ["ships"],
        queryFn: fetchShips,
    });
}

async function fetchShips() {
    
    const response = await fetch("http://localhost/api/v0/ship", {
        method: 'GET',
        credentials: "include",
    })
    return await response.json();

}