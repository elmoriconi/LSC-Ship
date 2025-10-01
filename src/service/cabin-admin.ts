
import { mutationOptions, queryOptions } from "@tanstack/react-query";


// export const CabinsQueryOptions = () => {
//     return queryOptions({
//         queryKey: ["cabins"],
//         queryFn: fetchCabins,
//     });
// }

// async function fetchCabins() {
    
//     const response = await fetch("http://localhost/api/v0/cabin", {
//         method: 'GET',
//         credentials: "include",
//     })
//     return await response.json();

// }


export const cabinDetailQuery = (id: string | null) => {
  return queryOptions({
    queryKey: ['cabin', id],
    queryFn: () => fetchCabin(id!),
    enabled: !!id
  });
}

async function fetchCabin(id : string) {
    const response = await fetch(`http://localhost/api/v0/cabin/${id}`, {
        method: 'GET',
        credentials: "include",
        })
        return await response.json();
        } 



export const updateCabinMutationOptions = () =>
  mutationOptions({
    mutationKey: ['update-cabin'],
    mutationFn: ({ cabin_id, data }: { cabin_id: string; data: any }) => updateCabin(cabin_id, data),
    
  });

export async function updateCabin(cabin_id: string, updatedData: any) {
  const response = await fetch(`http://localhost/api/v0/cabin/${cabin_id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      
    },
    credentials: "include",
    body: JSON.stringify(updatedData),
  });

  return await response.json();
}


export const createCabinMutationOptions = () =>
  mutationOptions({
    mutationKey: ['create-cabin'],
    mutationFn: ({ data }: {  data: any }) => createCabin(data),

  });

export async function createCabin(data : any) {
  const response = await fetch('http://localhost/api/v0/cabin', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      
    },
    credentials: "include",
    body: JSON.stringify(data),
  });

  return await response.json();
}


export const deleteCabinMutationOptions = () =>
  mutationOptions({
    mutationKey: ['delete-cabin'],
    mutationFn: ({ cabin_id }: {  cabin_id: any }) => deleteCabin(cabin_id),

    
  });

export async function deleteCabin(cabin_id : any) {
  const response = await fetch(`http://localhost/api/v0/cabin/${cabin_id}`, {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json',
      
    },
    credentials: "include",
    body: JSON.stringify(cabin_id),
  });

  return await response.json();
}

export const shipListCabins = (ship_id : string) => {
  return queryOptions({
    queryKey: ['ship-list-cabin', ship_id],
    queryFn: () => fetchListCabin(ship_id),
  });
}

async function fetchListCabin(ship_id: string) {
    
    const response = await fetch(`http://localhost/api/v0/cabin/ship/${ship_id}/cabins`, {
         method: 'GET',
        credentials: "include",
    })
    return await response.json();
    

}



