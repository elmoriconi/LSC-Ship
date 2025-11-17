import { mutationOptions, queryOptions } from "@tanstack/react-query";

export const customersQueryOptions = () => {
  return queryOptions({
    queryKey: ["customers"],
    queryFn: fetchCustomers,
  });
}

async function fetchCustomers() { 
  const response = await fetch("http://localhost/api/v0/customers", {
    method: 'GET',
    credentials: "include",
  })
  return await response.json();
}

export const customerDetailQuery = (customer_id: string) => {
  return queryOptions({
    queryKey: ['customer', customer_id],
    queryFn: () => fetchCustomer(customer_id),
  });
}

async function fetchCustomer(customer_id : string) {
  const response = await fetch(`http://localhost/api/v0/customers/${customer_id}`, {
    method: 'GET',
    credentials: "include",
  })
  return await response.json();
} 


export const deleteCustomerMutationOptions = () =>
  mutationOptions({
    mutationKey: ['delete-customer'],
    mutationFn: ({ customer_id }: { customer_id: string }) => deleteCustomer(customer_id)
  });

export async function deleteCustomer(customer_id: string) {
  const response = await fetch(`http://localhost/api/v0/customers/${customer_id}`, {
    method: 'DELETE',
    headers: {'Content-Type': 'application/json'},
    credentials: "include",
    body: JSON.stringify(customer_id),
  });
  return await response.json();
}

