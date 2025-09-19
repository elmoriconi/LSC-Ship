import type { User } from "@/integrations/auth/auth-provider";
import { queryOptions } from "@tanstack/react-query";

export const reservationQueryOptions = ( user: User | null ) => {
    return queryOptions({
        queryKey: ["reservation"],
        queryFn: fetchReservations,
        enabled : !!user
    });
}

async function fetchReservations() {
    const response = await fetch('http://localhost/api/v0/customers/reservations', {
        method: 'GET',
        credentials: "include",
    })
    return await response.json();
}

export const reservationDetailsQuery = ( resId: string ) => {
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