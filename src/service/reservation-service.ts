import { queryOptions } from "@tanstack/react-query";

export const reservationQueryOptions = () => {
    return queryOptions({
        queryKey: ["reservation"],
        queryFn: fetchReservations,
    });
}

async function fetchReservations() {
    await new Promise((resolve) => setTimeout(() => {resolve(null)}, 2000))
    const response = await fetch('http://localhost/api/v0/customers/reservations', {
        method: 'GET',
        credentials: "include",
    })
    return await response.json();
}

export const reservationDetailsQuery = (resId: string) => {
    return queryOptions({
        queryKey: ["reservationID", resId],
        queryFn: () => fetchReservationDetails(resId),
    });
}

async function fetchReservationDetails( resId: string ) {
    const response = await fetch(`http://localhost/api/v0/reservation/${resId}`, {
        method: 'GET',
        credentials: "include",
    });
    return await response.json();
}