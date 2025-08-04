import { createFileRoute, useNavigate } from '@tanstack/react-router'
import CustomerDashboard from './-components/customer-dashboard'
import { GenericBreadcrumb } from '@/components/generic-breadcrumbs'
import { useAuth } from '@/integrations/auth/auth-provider'
import { toast } from 'sonner'
export const Route = createFileRoute('/customers/')({
  component: RouteComponent,
})
function CustomerHeader() {
  const { logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    const response = await logout()
    if (response) {
      navigate({ to: "/" })
    } else {
      toast.error("Error while logout")
    }
  }

  return (
    <div className="flex flex-col w-full min-h-screen dark:bg-slate-950">
      {/* navbar in alto */}
      <nav className="flex items-center justify-between px-6 py-4 shadow bg-white dark:bg-slate-900">
        <div>
          <GenericBreadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Customers", isCurrent: true },
            ]}
          />
          <h6 className="text-sm font-bold capitalize dark:text-white">Reservations List</h6>
        </div>
        <button
          className="rounded-xl bg-gradient-to-tl from-red-700 to-red-500 py-2 px-4 font-bold text-slate-900"
          onClick={handleLogout}
        >
          Logout
        </button>
      </nav>

      {/*Contenuto della pagina */}
      <main className="flex-1 p-6 overflow-auto">
        <CustomerDashboard />
      </main>
    </div>
  )
}




function RouteComponent() {
  return (
    <CustomerHeader />
  )
}

