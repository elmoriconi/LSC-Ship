import { mutationOptions} from "@tanstack/react-query";

import { queryOptions } from "@tanstack/react-query";


export const itinerariesQueryOptions = () => {
    return queryOptions({
        queryKey: ["itinerary"],
        queryFn: fetchItineraries,
    });
}

async function fetchItineraries() {
    
    const response = await fetch("http://localhost/api/v0/itinerary", {
        method: 'GET',
        credentials: "include",
    })
    return await response.json();

}





export const itineraryDetailQuery = (id: string) => {
  return queryOptions({
    queryKey: ['itinerary', id],
    queryFn: () => fetchItinerary(id),
  });
}

async function fetchItinerary(id : string) {
    const response = await fetch(`http://localhost/api/v0/itinerary/${id}`, {
        method: 'GET',
        credentials: "include",
        })
        return await response.json();
        } 


export const updateItineraryMutationOptions = () =>
  mutationOptions({
    mutationKey: ['update-itinerary'],
    mutationFn: ({ itinerary_id, data }: { itinerary_id: string; data: any }) => updateItinerary(itinerary_id, data),

    
  });

export async function updateItinerary(itinerary_id: string, updatedData: any) {
  const response = await fetch(`http://localhost/api/v0/itinerary/${itinerary_id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      
    },
    credentials: "include",
    body: JSON.stringify(updatedData),
  });

  return await response.json();
}


export const createItineraryMutationOptions = () =>
  mutationOptions({
    mutationKey: ['create-itinerary'],
    mutationFn: ({ data }: { data: any }) => createItinerary( data),
  });

export async function createItinerary( data: any) {
  const response = await fetch(`http://localhost/api/v0/itinerary`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    credentials: "include",
    body: JSON.stringify(data),
  });
  return await response.json();
}


export const deleteItineraryMutationOptions = () =>
  mutationOptions({
    mutationKey: ['delete-itinerary'],
    mutationFn: ({ itinerary_id }: {  itinerary_id: any }) => deleteItinerary(itinerary_id)
    
  });

export async function deleteItinerary(itinerary_id : any) {
  const response = await fetch(`http://localhost/api/v0/itinerary/${itinerary_id}`, {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json',
      
    },
    credentials: "include",
    body: JSON.stringify(itinerary_id),
  });

  return await response.json();
}

export const removeDestinationMutationOptions = () =>
  mutationOptions({
    mutationKey: ['remove-destination-from-itinerary'],
    mutationFn: ({ itinerary_id, destination_id }:  { itinerary_id: string; destination_id: string }) =>
      removeDestinationFromItinerary(itinerary_id, destination_id)
  })

async function removeDestinationFromItinerary(itinerary_id: string, destination_id: string) {
  const response = await fetch(`http://localhost/api/v0/itinerary/remove_destination/${itinerary_id}?destination_id=${destination_id}`, {
    method: 'PUT',
    headers: {'Content-Type': 'application/json'},
     credentials: 'include'
  })
  return await response.json()
}

export const updateItineraryDestinationMutationOptions = () =>
  mutationOptions({
    mutationKey: ['update-itinerary-destination'],
    mutationFn: ({ itinerary_id, destination_id }: { itinerary_id: string; destination_id: string }) =>
      updateItineraryDestination(itinerary_id, destination_id),
  });

export async function updateItineraryDestination(itinerary_id: string, destination_id: string) {
  const response = await fetch(
    `http://localhost/api/v0/itinerary/add_destination/${itinerary_id}?destination_id=${destination_id}`,
    {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
    }
  );
  return await response.json();
}

export const filterItineraryMutationOptions = () =>
  mutationOptions({
    mutationKey: ['filter-itinerary'],
    mutationFn: ({ data }: {  data: any }) => filterItinerary(data),
  });

export async function filterItinerary(data : any) {
  const response = await fetch('http://localhost/api/v0/itinerary/filter', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      
    },
    credentials: "include",
    body: JSON.stringify(data),
  });

  return await response.json();
}

