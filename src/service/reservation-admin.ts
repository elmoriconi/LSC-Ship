import { mutationOptions, queryOptions } from "@tanstack/react-query";

export const deleteReservationMutationOptions = () =>
  mutationOptions({
    mutationKey: ['delete-reservation'],
    mutationFn: ({ reservation_id }: {  reservation_id: any }) => deleteReservation(reservation_id),

    
  });
export async function deleteReservation(reservation_id: string) {
  const response = await fetch(`http://localhost/api/v0/reservation/${reservation_id}`, {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json',
    },
    credentials: "include",
  });

  return await response.json();
}

export const reservationsMarketing = (skip = 0, limit = 12) => {
  return queryOptions({
    queryKey: ["reservations-marketing", skip, limit], 
    queryFn: () => fetchReservationsMarketing(skip, limit)
    
  });
};
async function fetchReservationsMarketing(skip = 0, limit = 12) {
  const response = await fetch(`http://localhost/api/v0/reservation?skip=${skip}&limit=${limit}`, {
    method: "GET",
    credentials: "include",
  });

  if (!response.ok) {
    throw new Error(`Errore nel caricamento: ${response.statusText}`);
  }

  return await response.json();
}

export const statsRes = ()  => {
  return queryOptions({
    queryKey: ["stats-res"],
    queryFn: fetchStatsRes,
  });
}

async function fetchStatsRes() {
  const response = await fetch("http://localhost/api/v0/reservation/stats", {
    method: 'GET',
    credentials: "include",
  });
  return await response.json();
}

export const cabinsStatsCruise = (cruise_id: string)  => {
  return queryOptions({
    queryKey: ["cabins-cruise", cruise_id],
    queryFn: () => fetchCabinsCruise(cruise_id),
  });
}

async function fetchCabinsCruise(cruise_id: string) {
  const response = await fetch(`http://localhost/api/v0/reservation/cabinsStats/${cruise_id}`, {
    method: 'GET',
    credentials: 'include',
  })
  return await response.json();
}

export const reservationsFilter = () => {
  return mutationOptions({
    mutationKey: ["reservations-filter"],
    mutationFn: ({ cruise_id, skip, limit }: { cruise_id: string; skip?: number; limit?: number }) =>
      fetchReservationsFilter({ cruise_id, skip, limit }),
  })
}


async function fetchReservationsFilter({ cruise_id , skip = 3, limit = 12 }: { cruise_id: string, skip?: number, limit?: number }) {
  const response = await fetch('http://localhost/api/v0/reservation/filter', {
    method: 'POST',
    credentials: "include",
        headers: {
      "Content-Type": "application/json"
    },

    body: JSON.stringify({ cruise_id, skip, limit }),
  })
  return await response.json();
}


export const cabinsCruise = (cruise_id: string)  => {
  return queryOptions({
    queryKey: ["cabins-cruise", cruise_id],
    queryFn: () => fetchCabinsDetailsCruise(cruise_id),
  });
}

async function fetchCabinsDetailsCruise(cruise_id: string) {
  const response = await fetch(`http://localhost/api/v0/reservation/cabins/${cruise_id}`, {
    method: 'GET',
    credentials: 'include',
  })
  return await response.json();
}
