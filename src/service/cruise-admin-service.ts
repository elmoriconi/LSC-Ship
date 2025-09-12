
import { queryOptions } from "@tanstack/react-query";
import { mutationOptions } from '@tanstack/react-query'


export const cruisesQueryOptions = () => {
    return queryOptions({
        queryKey: ["cruises"],
        queryFn: fetchCruises,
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

  return await response.json();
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
    mutationFn: ({ data }: {  data: any }) => filterCruise(data),

    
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