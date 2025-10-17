
import { mutationOptions, queryOptions } from "@tanstack/react-query";


export const usersQueryOptions = () => {
    return queryOptions({
        queryKey: ["users"],
        queryFn: fetchUsers,
    });
}

async function fetchUsers() {
    
    const response = await fetch("http://localhost/api/v0/users", {
        method: 'GET',
        credentials: "include",
    })
    return await response.json();

}


export const userDetailQuery = (id: string) => {
  return queryOptions({
    queryKey: ['user', id],
    queryFn: () => fetchUser(id),
  });
}

async function fetchUser(id : string) {
    const response = await fetch(`http://localhost/api/v0/users/${id}`, {
        method: 'GET',
        credentials: "include",
        })
        return await response.json();
        } 



export const updateUserMutationOptions = () =>
  mutationOptions({
    mutationKey: ['update-user'],
    mutationFn: ({ user_id, data }: { user_id: string; data: any }) => updateUser(user_id, data),
    
  });

export async function updateUser(user_id: string, updatedData: any) {
  const response = await fetch(`http://localhost/api/v0/users/${user_id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      
    },
    credentials: "include",
    body: JSON.stringify(updatedData),
  });

  return await response.json();
}

export const deleteUserMutationOptions = () =>
  mutationOptions({
    mutationKey: ['delete-user'],
    mutationFn: ({ user_id }: {  user_id: any }) => deleteUser(user_id),

    
  });

export async function deleteUser(user_id : any) {
  const response = await fetch(`http://localhost/api/v0/users/${user_id}`, {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json',
      
    },
    credentials: "include",
    body: JSON.stringify(user_id),
  });

  return await response.json();
}

export const createUserMutationOptions = () =>
  mutationOptions({
    mutationKey: ['create-user'],
    mutationFn: ({ data }: {  data: any }) => createUser(data),

    
  });

export async function createUser(data : any) {
  const response = await fetch('http://localhost/api/v0/users', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      
    },
    credentials: "include",
    body: JSON.stringify(data),
  });

  return await response.json();
}




export const filterUserMutationOptions = () =>
  mutationOptions({
    mutationKey: ['filter-user'],
    mutationFn: ({ data }: { data: any }) => filterUser(data),
    // onSuccess: (data, variables) => {
    //   // salva i dati filtrati in cache, così da poter fare refetch/invalidate
    //   console.log("REFETCH FILTRI SERVICEEE")
    //   queryClient.setQueryData(
    //     ['userFilters', JSON.stringify(variables.data)],
    //     data
    //   );
    // },
  });


export async function filterUser(data : any) {
  const response = await fetch('http://localhost/api/v0/users/filter', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      
    },
    credentials: "include",
    body: JSON.stringify(data),
  });

  return await response.json();
}