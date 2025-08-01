import { queryOptions } from "@tanstack/react-query";

export const reservationQueryOptions = () => {
    return queryOptions({
        queryKey: ["reservation"],
        queryFn: () => fetchReservations(),
    });
}

async function fetchReservations() {
    const response = await fetch('http://localhost/api/v0/customers/reservations', {
        method: 'GET',
        credentials: "include",
    })
    return response.json();
}