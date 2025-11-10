import { queryOptions } from "@tanstack/react-query";
import { mutationOptions } from '@tanstack/react-query'

export const cruisesQueryOptions = () => {
  return queryOptions({
    queryKey: ["cruises"],
    queryFn: fetchCruises,
    enabled: true
  });
}

async function fetchCruises() { 
  const response = await fetch("http://localhost/api/v0/cruise", {
    method: 'GET',
    credentials: "include",
  })
  return await response.json();
}

export const cruiseDetailQuery = (id: string) => {
  return queryOptions({
    queryKey: ['cruise', id],
    queryFn: () => fetchCruise(id),
  });
}

async function fetchCruise(id : string) {
  const response = await fetch(`http://localhost/api/v0/cruise/${id}`, {
    method: 'GET',
    credentials: "include",
  })
  return await response.json();
} 

export const updateCruiseMutationOptions = () =>
  mutationOptions({
    mutationKey: ['update-cruise'],
    mutationFn: ({ cruise_id, data }: { cruise_id: string; data: any }) => updateCruise(cruise_id, data), 
  });

export async function updateCruise(cruise_id: string, updatedData: any) {
  const response = await fetch(`http://localhost/api/v0/cruise/${cruise_id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json', 
    },
    credentials: "include",
    body: JSON.stringify(updatedData),
  });
  return await response.json();
}

export const createCruiseMutationOptions = () =>
  mutationOptions({
    mutationKey: ['create-cruise'],
    mutationFn: ({ data }: {  data: any }) => createCruise(data), 
  });

export async function createCruise(data : any) {
  const response = await fetch('http://localhost/api/v0/cruise', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json', 
    },
    credentials: "include",
    body: JSON.stringify(data),
  });
  const json = await response.json();

  if (!response.ok) {
    throw new Error("Cruise creation error")
  }
  
  return json;
}

export const deleteCruiseMutationOptions = () =>
  mutationOptions({
    mutationKey: ['delete-cruise'],
    mutationFn: ({ cruise_id }: {  cruise_id: any }) => deleteCruise(cruise_id),
  });

export async function deleteCruise(cruise_id : any) {
  const response = await fetch(`http://localhost/api/v0/cruise/${cruise_id}`, {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json',  
    },
    credentials: "include",
    body: JSON.stringify(cruise_id),
  });
  return await response.json();
}

export const filterCruiseMutationOptions = () =>
  mutationOptions({
    mutationKey: ['filter-cruise'],
    mutationFn: ({ data }: {  data: any }) => filterCruise(data)
  });

export async function filterCruise(data : any) {
  const response = await fetch('http://localhost/api/v0/cruise/filter', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    credentials: "include",
    body: JSON.stringify(data),
  });
  return await response.json();
}




export const addDestinationMutationOptions = () =>
  mutationOptions({
    mutationKey: ['add-destination'],
    mutationFn: ({ cruise_id, data }: { cruise_id: string; data: any }) =>
      addDestination(cruise_id, data),
  });

async function addDestination(cruise_id : any, data : any) {
    const response = await fetch(`http://localhost/api/v0/cruise/add_destinations/${cruise_id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        
      },
      credentials: "include",
      body: JSON.stringify(data),
    });
  
    return await response.json();
  }

export const delDestinationMutationOptions = () =>
  mutationOptions({
    mutationKey: ['del-destination'],
    mutationFn: ({ cruise_id, data }: { cruise_id: string; data: any[] }) =>
      delDestination(cruise_id, data),
  });

async function delDestination(cruise_id: string, data: { deparr_id: string }[]) {
  const response = await fetch(`http://localhost/api/v0/cruise/remove_destinations/${cruise_id}`, {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json',
    },
    credentials: "include",
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error(`Delete failed: ${response.status}`);
  }

  return await response.json();
}


export const depArrQuery = (cruiseId: string) => {
    return queryOptions({
        queryKey: ["depArr", cruiseId],
        queryFn: () => fetchDepArr(cruiseId),
    });
}

async function fetchDepArr(cruiseId: string) {
    const response = await fetch(`http://localhost/api/v0/cruise/depArr/${cruiseId}`, {
        method: 'GET',
        credentials: 'include'
    })
    return await response.json()
}