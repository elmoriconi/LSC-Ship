import type { searchCabinsSchemaType } from "@/routes/_guestLayout/cruises/-components/search-cabins-form";
import type { searchCruiseSchemaType } from "@/routes/_guestLayout/-homepage/-components/search-form";
import { mutationOptions, queryOptions } from "@tanstack/react-query"

export const cruisesQuery = () => {
    return queryOptions({
        queryKey: ["allCruises"],
        queryFn: fetchCruises
    })
}

async function fetchCruises() {
    const response = await fetch('http://localhost/api/v0/cruise', {
        method: 'GET',
        credentials: 'include',
    })
    return await response.json();
}

function isNull(value: (string | number)[] | string | null) {
    if (!value || !value.length) {
        return null
    } else {
        return value
    }
}

export async function fetchFilteredCruises({params}: {params: searchCruiseSchemaType}) {
    const date_start = !!params.period.from ? params.period.from.toISOString() : null
    const date_end = !!params.period.to ? params.period.to.toISOString() : null
    const response = await fetch(`http://localhost/api/v0/cruise/filtered_cruises`, {
        method: "POST",
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
            num_guests:params.adults+params.kids, 
            num_cabins:params.num_cabins,
            name_itinerary:isNull(params.itinerary_name),
            date_start:date_start,
            date_end:date_end,
            cruise_type:isNull(params.cruise_type),
            gradoconf:isNull(params.gradoConf)
        }),
        credentials: "include"
    })
    if (!response.ok) {
        throw new Error("No results match your filters")
    }
    return await response.json();   
}

export const cruiseDetailsQuery = (cruiseId: string) => {
    return queryOptions({
        queryKey: ["cruiseDetails", cruiseId],
        queryFn: () => fetchCruiseDetails(cruiseId),
    });
}

async function fetchCruiseDetails(cruiseId: string) {
    const response = await fetch(`http://localhost/api/v0/cruise/${cruiseId}`, {
        method: 'GET',
        credentials: 'include'
    })
    return await response.json()
}

export const availableCabinsQuery = (cruiseId: string) => {
    return queryOptions({
        queryKey: ["cabinsList", cruiseId],
        queryFn: () => fetchAvailableCabins(cruiseId),
    });
}

async function fetchAvailableCabins(cruiseId: string) {
    const response = await fetch(`http://localhost/api/v0/cruise/get_available_cabins/${cruiseId}`, {
        method: "GET",
        credentials: "include",
    })
    return await response.json()
}

export async function fetchFilteredCabins(cruiseId: string, params: searchCabinsSchemaType) {
    const response = await fetch(`http://localhost/api/v0/cruise/filtered_cabins/${cruiseId}`, {
        method: "POST",
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
            num_guests:params.adults+params.kids, 
            singola:params.singola,
            doppia:params.doppia,
            famigliare:params.famigliare,
            min_price:params.price_range ? params.price_range[0] : null,
            max_price:params.price_range ? params.price_range[1] : null
        }),
        credentials: "include"
    })    
    if (!response.ok) {
        throw new Error("No results match your filters")
    }
    return await response.json();   
}

export const statQuery = () => {
    return queryOptions({
        queryKey: ["cruiseStat"],
        queryFn: fetchStat,
    });
}

async function fetchStat(){ 
    const response = await fetch("http://localhost/api/v0/cruise/stat", {
        method: "GET",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
    });
    return await response.json();
 }

export const uploadCruiseMutationOptions = () =>
  mutationOptions({
    mutationKey: ['upload-cruise'],
    mutationFn: ({ file, cruise_id }: { file: File; cruise_id: string }) =>
      uploadCruise(file, cruise_id),
  });

async function uploadCruise(file: File, cruise_id: string) {
  const formData = new FormData();
  formData.append('file', file); 

  
  const response = await fetch(`http://localhost/api/v0/files/upload-cruise?cruise_id=${cruise_id}`, {
    method: 'POST',
    credentials: "include",
    body: formData,
  });

  if (!response.ok) {
    throw new Error('Upload failed');
  }

  return await response.json();
}







export const addDestinationMutationOptions = () =>
  mutationOptions({
    mutationKey: ['add-destination'],
    mutationFn: ({ cruise_id, data }: { cruise_id: string; data: any }) =>
      addDestination(cruise_id, data),
  });

async function addDestination(cruise_id : any, data : any) {
    const response = await fetch(`http://localhost/api/v0/cruise/add_destination/${cruise_id}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        
      },
      credentials: "include",
      body: JSON.stringify(data),
    });
  
    return await response.json();
  }