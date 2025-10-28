import { mutationOptions, queryOptions } from "@tanstack/react-query";

export const reservationSummaryQueryOptions = () => {
  return queryOptions({
    queryKey: ["reservationSummary"],
    queryFn: fetchReservationSummary,
  });
};

async function fetchReservationSummary() {
  const response = await fetch("http://localhost:8000/api/v0/reservation/summary", {
    method: "GET",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
  });

  if (!response.ok) throw new Error(`Errore nella richiesta: ${response.statusText}`);
  return await response.json();
}

export const chartReservationsQueryOptions = () => {
  return queryOptions({
    queryKey: ["chartReservations"],
    queryFn: fetchChartReservations,
  });
};

async function fetchChartReservations() {
  const response = await fetch("http://localhost:8000/api/v0/itinerary/reservations_chart", {
    method: "GET",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
  });

  if (!response.ok) throw new Error(`Errore nella richiesta: ${response.statusText}`);
  return await response.json();
}


export const userSummaryQueryOptions = () => {
  return queryOptions({
    queryKey: ["userSummary"],
    queryFn: fetchUserSummary,
  });
};

async function fetchUserSummary() {
  const response = await fetch("http://localhost:8000/api/v0/users/count", {
    method: "GET",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
  });

  if (!response.ok) throw new Error(`Errore nella richiesta: ${response.statusText}`);
  return await response.json();
}

export const cruiseSummaryQueryOptions = () => {
  return queryOptions({
    queryKey: ["cruiseSummary"],
    queryFn: fetchCruiseSummary,
  });
};

async function fetchCruiseSummary() {
  const response = await fetch("http://localhost:8000/api/v0/cruise/summary", {
    method: "GET",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
  });

  if (!response.ok) throw new Error(`Errore nella richiesta: ${response.statusText}`);
  return await response.json();
}


export const filterReservationSummaryMutationOptions = () =>
  mutationOptions({
    mutationKey: ['filter-summary-reservation'],
    mutationFn: ({ data }: {  data: any }) => filterReservationSummary(data),
  });



export async function filterReservationSummary(data : any) {
  const response = await fetch('http://localhost/api/v0/reservation/summary/filter', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      
    },
    credentials: "include",
    body: JSON.stringify(data),
  });

  return await response.json();
}