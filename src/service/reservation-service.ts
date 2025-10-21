import type { User } from "@/integrations/auth/auth-provider";
import type { makeReservationSchemaType } from "@/routes/customers/new_reservation/-components/new-res-card";
import { mutationOptions, queryOptions } from "@tanstack/react-query";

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

export async function makeReservationQuery(params: makeReservationSchemaType) {
    const response = await fetch(`http://localhost/api/v0/reservation/`, {
        method: "POST",
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({ 
            num_places:params.adults+params.kids,
            cruise_id:params.cruise_id,
            cabins:params.cabins
        }),
        credentials: "include"
    })
    if (!response.ok) {
        throw new Error("Could not make reservation")
    }
    return await response.json(); 
}

export const filterReservationsMutationOptions = () =>
    mutationOptions({
        mutationKey: ["filter-reservations"],
        mutationFn:( { data }: {  data: any }) => filterReservations(data)
    })

async function filterReservations(data: any) {
    const response = await fetch('http://localhost/api/v0/customers/reservations/filter', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: "include",
        body: JSON.stringify(data),
    })
    return await response.json()
}
