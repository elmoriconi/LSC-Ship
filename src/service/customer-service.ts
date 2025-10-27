import type { updateCustomerSchemaType } from "@/routes/customers/customer_page/-components/customer-details"
import { mutationOptions, queryOptions } from "@tanstack/react-query"

export const loggedCustomerQuery = () => {
    return queryOptions({
        queryKey: ["customer-details"],
        queryFn: fetchLoggedCustomerDetails
    })
}

async function fetchLoggedCustomerDetails() {
    const response = await fetch('http://localhost/api/v0/customers/me', {
        method: 'GET',
        credentials: 'include'
    })
    return await response.json()
}

export const updateCustomerMutationOptions = () =>
    mutationOptions({
        mutationKey: ["update-customer"],
        mutationFn: (data: updateCustomerSchemaType) => updateCustomer(data)
    })

export async function updateCustomer(params: updateCustomerSchemaType) {
    const response = await fetch(`http://localhost/api/v0/customers`, {
        method: "PUT",
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
            name_customer:params.name_customer,
            surname:params.surname,
            date_birth:params.date_birth,
            address_customer:params.address_customer
        }),
        credentials: "include",
    })
    if (!response.ok) {
        throw new Error("Error while updating")
    }
    return await response.json()
}