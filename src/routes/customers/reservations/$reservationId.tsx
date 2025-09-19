import { queryClient } from '@/integrations/tanstack-query/root-provider'
import { reservationDetailsQuery } from '@/service/reservation-service'
import { useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { ReservationDetailsCard } from './-components/reservation-details-card'
import { GenericBreadcrumb } from '@/components/generic-breadcrumbs'
import { useAuth } from '@/integrations/auth/auth-provider'
import { toast } from 'sonner'
import { CartDrawer } from '@/routes/_guestLayout/cruises/-components/cart-drawer'
import { useCart } from '@/integrations/cart/cart-provider'

export const Route = createFileRoute('/customers/reservations/$reservationId')({
  loader: ({params}) => queryClient.ensureQueryData(reservationDetailsQuery(params.reservationId)),
  component: RouteComponent,
})

function RouteComponent() {
  const { reservationId } = Route.useParams()
  const { data: reservation } = useSuspenseQuery(reservationDetailsQuery(reservationId))
  const { logout } = useAuth()
  const navigate = useNavigate()
  const {clearCart} = useCart()
  const handleLogout = async () => {
    const response = await logout()
    if (response) {
      localStorage.removeItem('cart_itemKey')
      clearCart()
      navigate({ to: "/" })
    } else {
      toast.error("Error while logging out")
    }
  }
  return (
    <>
      <div className="flex flex-col w-full min-h-screen dark:bg-slate-950">
        <nav className="flex items-center justify-between px-6 py-4  bg-slate-50 dark:bg-slate-900">
          <div>
            <GenericBreadcrumb items={[
                      { label: "Homepage", href: "/" },
                      { label: "Customers", href: "/customers" },
                    ]}/>
            <h6 className="text-sm font-bold capitalize text-[#344767] dark:text-white">Reservation Details</h6>
          </div>
          <div className="flex items-center gap-2">
            <CartDrawer />
            <button
              className="rounded-xl bg-gradient-to-tl from-red-700 to-red-500 py-2 px-4 font-bold text-slate-900"
              onClick={handleLogout}>
              Logout
            </button>
          </div>
        </nav>
        <div className='container-fluid py-4 w-full'>
          <div className='flex flex-wrap -mt-0'>
            <div className='flex-none w-full  p-6 flex-1'>
              <ReservationDetailsCard reservation={reservation}/>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
