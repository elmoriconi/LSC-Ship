import { mutationOptions, queryOptions } from "@tanstack/react-query";

export const destinationDetailsQuery = ( destinationId: string ) => {
    return queryOptions({
        queryKey: ["destinationId", destinationId],
        queryFn: () => fetchDestinationDetails(destinationId),
    });
}

async function fetchDestinationDetails( destinationId: string ) {
    const response = await fetch(`http://localhost/api/v0/destination/details/${destinationId}`, {
        method: 'GET',
        credentials: 'include',
    });
    return await response.json()
}

export const searchDestinationMutationOptions = () =>
  mutationOptions({
    mutationKey: ['search-destination'],
    mutationFn: (data: { continent?: string; type?: "Divertente" | "Romantica" }) =>
      searchDestination(data),
  })

export async function searchDestination(data: { continent?: string; type?: "Divertente" | "Romantica" }) {
  const response = await fetch('http://localhost/api/v0/destination/search', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: "include",
    body: JSON.stringify(data),
  })
  if (!response.ok) {
    throw new Error('Errore durante la ricerca delle destinazioni')
  }
  return await response.json()
}

export const limitInfoDestination = () =>
  queryOptions({
    queryKey: ['destinations-limit'],
    queryFn: () => fetchLimitInfoDestinations(),
  })

export async function fetchLimitInfoDestinations() {
    const response = await fetch("http://localhost/api/v0/destination/limitInfo", {
        method: 'GET',
        credentials: "include",
    })
    return await response.json();
}

export const mapDestinations = () =>
  queryOptions({
    queryKey: ['map-destinations'],
    queryFn: () => fetchMapDestinations(),
  })

async function fetchMapDestinations() {
    const response = await fetch('http://localhost/api/v0/destination/map', {
        method: 'GET',
        credentials: 'include',
    })
    return await response.json();
}