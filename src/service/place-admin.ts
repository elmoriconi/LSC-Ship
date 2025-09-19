import { mutationOptions, queryOptions } from "@tanstack/react-query";

export const placesQueryOptions = () => {
    return queryOptions({
        queryKey: ["places"],
        queryFn: fetchPlaces,
    });
}

async function fetchPlaces() {
    
    const response = await fetch("http://localhost/api/v0/place", {
        method: 'GET',
        credentials: "include",
    })
    return await response.json();
    

}

export const placeDetailQuery = (id: string) => {
  return queryOptions({
    queryKey: ['place', id],
    queryFn: () => fetchPlace(id),
  });
}

async function fetchPlace(id : string) {
    const response = await fetch(`http://localhost/api/v0/place/${id}`, {
        method: 'GET',
        credentials: "include",
        })
        return await response.json();
        } 


export const updatePlaceMutationOptions = () =>
  mutationOptions({
    mutationKey: ['update-place'],
    mutationFn: ({ place_id, data }: { place_id: string; data: any }) => updatePlace(place_id, data),

    
  });

export async function updatePlace(place_id: string, updatedData: any) {
  const response = await fetch(`http://localhost/api/v0/place/${place_id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      
    },
    credentials: "include",
    body: JSON.stringify(updatedData),
  });

  return await response.json();
}


export const createPlaceMutationOptions = (desti_id: string) =>
  mutationOptions({
    mutationKey: ['create-place', desti_id],
    mutationFn: ({ data }: { data: any }) => createPlace(desti_id, data),
  });

export async function createPlace(desti_id: string, data: any) {
  const response = await fetch(`http://localhost/api/v0/place/${desti_id}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    credentials: "include",
    body: JSON.stringify(data),
  });
  return await response.json();
}


export const deletePlaceMutationOptions = () =>
  mutationOptions({
    mutationKey: ['delete-place'],
    mutationFn: ({ place_id }: {  place_id: any }) => deletePlace(place_id)
    
  });

export async function deletePlace(place_id : any) {
  const response = await fetch(`http://localhost/api/v0/place/${place_id}`, {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json',
      
    },
    credentials: "include",
    body: JSON.stringify(place_id),
  });

  return await response.json();
}
