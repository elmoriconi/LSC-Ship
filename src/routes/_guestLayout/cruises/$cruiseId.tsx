import { GenericBreadcrumb } from '@/components/generic-breadcrumbs'
import { useAuth } from '@/integrations/auth/auth-provider'
import { queryClient } from '@/integrations/tanstack-query/root-provider'
import { availableCabinsQuery, cruiseDetailsQuery } from '@/service/cruise-service'
import { useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute, Link } from '@tanstack/react-router'
import { toast } from 'sonner'
import { CruiseDetailsCard } from './-components/cruise-details-card'
import { CartDrawer } from './-components/cart-drawer'
import { useCart } from '@/integrations/cart/cart-provider'

export const Route = createFileRoute('/_guestLayout/cruises/$cruiseId')({
  loader: async ({params}) => {
    await Promise.all([
      queryClient.ensureQueryData(cruiseDetailsQuery(params.cruiseId)),
      queryClient.ensureQueryData(availableCabinsQuery(params.cruiseId))
    ])
  },
  component: RouteComponent,
})

function RouteComponent() {
  const { cruiseId } = Route.useParams()
  const { data: cruise } = useSuspenseQuery(cruiseDetailsQuery(cruiseId))
  const { user, logout } = useAuth()
  const {clearCart} = useCart()
  const handleLogout = async () => {
    const response = await logout()
    if (response) {
      localStorage.removeItem('cart_itemKey')
      clearCart()
      console.log("Successfully logged out")
    } else {
      toast.error("Error while logging out")
    }
  }
  return( 
    <>
      <div className="flex flex-col w-full min-h-screen dark:bg-slate-950">
        <nav className="flex items-center justify-between px-6 py-4 bg-slate-50 dark:bg-slate-900">
          <div>
            <GenericBreadcrumb items={[{ label: "Homepage", href: "/" }]} />
            <h6 className="text-sm font-bold capitalize text-[#344767] dark:text-white">Cruise Details</h6>
          </div>
          <div className="flex items-center gap-2">
            <CartDrawer />
            { !!user ? <button className='rounded-xl bg-gradient-to-tl from-red-600 to-red-400 py-2 px-4 -mr-1 font-bold' onClick={handleLogout} type='button'>Logout</button> : <Link to="/login" className='rounded-xl bg-gradient-to-tl from-blue-600 to-cyan-400 py-2 px-4 -mr-1 font-bold text-slate-900'>Login</Link> }           
          </div>
        </nav>
        <div className='container-fluid py-4 w-full'>
          <div className='flex flex-wrap -mt-0'>
            <div className='flex-none w-full  p-6 flex-1'>
              <CruiseDetailsCard cruise={cruise} />
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
