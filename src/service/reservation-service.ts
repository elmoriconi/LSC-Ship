import type { User } from "@/integrations/auth/auth-provider";
import type { ReservationFilters } from "@/routes/customers";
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
    if (!response.ok) {
        return []
    }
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
        const errorText = await response.text().catch(() => "")
        throw new Error(errorText || "Could not make reservation")
    }
    return await response.json(); 
}

export const filterReservationMutationOptions = () =>
  mutationOptions({
    mutationKey: ['filter-reservation'],
    mutationFn: ({ data }: {  data: any }) => fetchReservationFilter(data)
  });

async function fetchReservationFilter(data: ReservationFilters) {
  const response = await fetch("http://localhost:8000/api/v0/customers/filter/reservations", {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  })
  if (!response.ok) throw new Error(`Errore nella richiesta: ${response.statusText}`);
  return await response.json()
}

export const deleteReservationMutationOptions = () =>
    mutationOptions({
        mutationKey: ['delete-reservation'],
        mutationFn: ({resId}: {resId: string}) => deleteReservation(resId)
    })

async function deleteReservation(resId: string) {
    const response = await fetch(`http://localhost/api/v0/reservation/${resId}`, {
        method: "DELETE",
        headers: {'Content-Type': 'application/json'},
        credentials: "include",
    })
    if (!response.ok) throw new Error('Error during cancellation')
    return await response.json()
}