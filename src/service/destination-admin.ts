import { mutationOptions, queryOptions } from "@tanstack/react-query";

export const destinationsQueryOptions = () => {
    return queryOptions({
        queryKey: ["destinations"],
        queryFn: fetchDestinations,
    });
}

async function fetchDestinations() {
    
    const response = await fetch("http://localhost/api/v0/destination", {
        method: 'GET',
        credentials: "include",
    })
    return await response.json();
    

}

export const destinationDetailQuery = (id: string) => {
  return queryOptions({
    queryKey: ['destination', id],
    queryFn: () => fetchDestination(id),
  });
}

async function fetchDestination(id : string) {
    const response = await fetch(`http://localhost/api/v0/destination/${id}`, {
        method: 'GET',
        credentials: "include",
        })
        return await response.json();
        } 


export const updateDestinationMutationOptions = () =>
  mutationOptions({
    mutationKey: ['update-destination'],
    mutationFn: ({ destination_id, data }: { destination_id: string; data: any }) => updateDestination(destination_id, data),
    
  });

export async function updateDestination(destination_id: string, updatedData: any) {
  const response = await fetch(`http://localhost/api/v0/destination/${destination_id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      
    },
    credentials: "include",
    body: JSON.stringify(updatedData),
  });

  return await response.json();
}


export const createDestinationMutationOptions = () =>
  mutationOptions({
    mutationKey: ['create-destination'],
    mutationFn: ({ data }: {  data: any }) => createDestination(data),

    
  });

export async function createDestination(data : any) {
  const response = await fetch('http://localhost/api/v0/destination', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      
    },
    credentials: "include",
    body: JSON.stringify(data),
  });

  return await response.json();
}

export const deleteDestinationMutationOptions = () =>
  mutationOptions({
    mutationKey: ['delete-destination'],
    mutationFn: ({ destination_id }: { destination_id: any }) => deleteDestination(destination_id),
  });

export async function deleteDestination(destination_id : any) {
  const response = await fetch(`http://localhost/api/v0/destination/${destination_id}`, {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json',
      
    },
    credentials: "include",
    body: JSON.stringify(destination_id),
  });

  return await response.json();
}


export const destinationsListPlaces = (destination_id : string) => {
  return queryOptions({
    queryKey: ['destination-list-place', destination_id],
    queryFn: () => fetchListPlace(destination_id),
    enabled: true
  });
}

export async function fetchListPlace(destination_id: string) {
    
    const response = await fetch(`http://localhost/api/v0/destination/${destination_id}/places`, {
        method: 'GET',
        credentials: "include",
    })
    return await response.json();
    

}

export const filterDestinationMutationOptions = () =>
  mutationOptions({
    mutationKey: ['filter-destination'],
    mutationFn: ({ data }: {  data: any }) => filterDestination(data),

    
  });

 async function filterDestination(data : any) {
  const response = await fetch('http://localhost/api/v0/destination/filter', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      
    },
    credentials: "include",
    body: JSON.stringify(data),
  });

  return await response.json();
}



export const uploadDestinationMutationOptions = () =>
  mutationOptions({
    mutationKey: ['upload-destination'],
    mutationFn: ({ file, destination_id }: { file: File; destination_id: string }) =>
      uploadDestination(file, destination_id),
  });

async function uploadDestination(file: File, destination_id: string) {
  const formData = new FormData();
  formData.append('file', file); 

  
  const response = await fetch(`http://localhost/api/v0/files/upload-destination?destination_id=${destination_id}`, {
    method: 'POST',
    credentials: "include",
    body: formData,
  });

  if (!response.ok) {
    throw new Error('Upload failed');
  }

  return await response.json();
}
