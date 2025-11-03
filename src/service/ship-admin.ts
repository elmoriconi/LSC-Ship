
import { mutationOptions, queryOptions } from "@tanstack/react-query";


export const shipsQueryOptions = () => {
    return queryOptions({
        queryKey: ["ships"],
        queryFn: fetchShips,
    });
}

async function fetchShips() {
    
    const response = await fetch("http://localhost/api/v0/ship", {
        method: 'GET',
         credentials: "include",
    })
    return await response.json();

}


export const shipDetailQuery = (id: string) => {
  return queryOptions({
    queryKey: ['ship', id],
    queryFn: () => fetchShip(id),
  });
}

async function fetchShip(id : string) {
    const response = await fetch(`http://localhost/api/v0/ship/${id}`, {
        method: 'GET',
        credentials: "include",
        })
        return await response.json();
        } 



export const updateShipMutationOptions = () =>
  mutationOptions({
    mutationKey: ['update-ship'],
    mutationFn: ({ ship_id, data }: { ship_id: string; data: any }) => updateShip(ship_id, data),
    
  });

export async function updateShip(ship_id: string, updatedData: any) {
  const response = await fetch(`http://localhost/api/v0/ship/${ship_id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      
    },
    credentials: "include",
    body: JSON.stringify(updatedData),
  });

  return await response.json();
}


export const createShipMutationOptions = () =>
  mutationOptions({
    mutationKey: ['create-ship'],
    mutationFn: ({ data }: {  data: any }) => createShip(data),

    
  });

export async function createShip(data : any) {
  const response = await fetch('http://localhost/api/v0/ship', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      
    },
    credentials: "include",
    body: JSON.stringify(data),
  });

  return await response.json();
}


export const deleteShipMutationOptions = () =>
  mutationOptions({
    mutationKey: ['delete-ship'],
    mutationFn: ({ ship_id }: {  ship_id: any }) => deleteShip(ship_id),

    
  });

export async function deleteShip(ship_id : any) {
  const response = await fetch(`http://localhost/api/v0/ship/${ship_id}`, {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json',
      
    },
    credentials: "include",
    body: JSON.stringify(ship_id),
  });

  return await response.json();
}



export const filterShipMutationOptions = () =>
  mutationOptions({
    mutationKey: ['filter-ship'],
    mutationFn: ({ data }: {  data: any }) => filterShip(data),

    
  });

export async function filterShip(data : any) {
  const response = await fetch('http://localhost/api/v0/ship/filter', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      
    },
    credentials: "include",
    body: JSON.stringify(data),
  });

  return await response.json();
}

export const shipsLimitInfoQueryOptions = () => {
    return queryOptions({
        queryKey: ["ships-limitInfo"],
        queryFn: fetchShipsLimitInfo,
    });
}

async function fetchShipsLimitInfo() {
  const response = await fetch("http://localhost/api/v0/ship/limitInfo", {
    method: 'GET',
    credentials: "include",
  })
  return await response.json();
}