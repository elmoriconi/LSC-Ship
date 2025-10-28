import { queryClient } from '@/integrations/tanstack-query/root-provider'
import { loggedCustomerQuery } from '@/service/customer-service'
import { useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { CustomerDetails } from './-components/customer-details'

export const Route = createFileRoute('/customers/customer_page/')({
    loader: () => queryClient.ensureQueryData(loggedCustomerQuery()),
    component: RouteComponent,
    staticData: {
    bread: {
      title: "My Profile"
    } 
  }
})

function RouteComponent() {
    const { data: customer } = useSuspenseQuery(loggedCustomerQuery())
    return (
        <div className="flex justify-center min-h-screen bg-slate-50 dark:bg-slate-950">
            <main className="container px-4 py-6">
                <div className="flex flex-wrap justify-center">
                    <div className="w-fit px-4">
                        <CustomerDetails customer={customer}/>
                    </div>
                </div>
            </main>
        </div>
    )
}
