import { mutationOptions, queryOptions } from "@tanstack/react-query"

export const itinerariesQuery = () => {
    return queryOptions({
        queryKey: ["allItineraries"],
        queryFn: fetchItineraries
    })
}

async function fetchItineraries() {
    const response = await fetch('http://localhost/api/v0/itinerary/limitInfo', {
        method: 'GET',
        credentials: 'include',
    })
    return await response.json();
}


export const itineraryDetailsQuery = (itinerary_id: string) => {
    return queryOptions({
        queryKey: ["itinerary", itinerary_id],
        queryFn: () => fetchItinerary(itinerary_id),
    })
}

async function fetchItinerary(itinerary_id: string) {
    const response = await fetch(`http://localhost/api/v0/itinerary/${itinerary_id}`, {
        method: 'GET',
        credentials: 'include',
    })
    return await response.json();
}


export const summaryItineraryMutationOptions = () =>
  mutationOptions({
    mutationKey: ['summary-itinerary'],
    mutationFn: ({ text }: {  text: string  }) => summaryFilterItinerary(text),

    
  });

export async function summaryFilterItinerary(text : string) {
  const response = await fetch('http://localhost/api/v0/itinerary/summary/search', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      
    },
    credentials: "include",
    body: JSON.stringify(text),
  });

  return await response.json();
}



export const summaryQueryItineraries = () =>
  queryOptions({
    queryKey: ["summary-itineraries"],
    queryFn: () => summaryItinerary(), 
  });

async function summaryItinerary() {
  const response = await fetch('http://localhost/api/v0/itinerary/summary', {
    method: 'GET',
    credentials: 'include',
  })
  return await response.json();
}