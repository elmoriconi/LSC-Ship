import { createFileRoute } from '@tanstack/react-router'
import CustomerDashboard from './-components/customer-dashboard'

export const Route = createFileRoute('/customers/')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div className="overflow-x-auto">
      <CustomerDashboard />
    </div>
  )
}