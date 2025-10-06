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
  staticData: {
    bread: {
      title: "Cruise details"
    }
  }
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
          <nav className="flex items-center justify-between px-6 py-4 bg-gradient-to-r from-white to-blue-300 transition-colors duration-500">
          <div className="flex items-center justify-between w-full">
            <div className="flex items-center gap-4">
              <CartDrawer />
              <div>
                <GenericBreadcrumb items={[{ label: "Homepage", href: "/" }]} />
                <h6 className="text-sm font-bold capitalize text-[#344767] dark:text-white">Cruise Details</h6>
              </div>
            </div>
            <div >
              {user ? 
              <button onClick={handleLogout} className="rounded-lg px-6 py-3 font-semibold text-white  bg-gradient-to-r from-red-600 to-red-500  hover:from-red-500 homer: o-red-400 focus:outline-none focus:ring-2 focus:ring-red-300 focus:ring-offset-2 shadow-md hover:shadow-lg transition-all duration-300">
                  Logout
              </button>
              :
              <Link 
              to="/login" 
              className="rounded-lg px-6 py-3 text-white font-semibold bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-400 hover:to-blue-500 shadow-md hover:shadow-lg transition-all duration-300">
                  Login
              </Link>
              }
            </div>
        </div>
      </nav>
      <div className="container mx-auto py-6 w-full">
        <div className="flex flex-wrap -mt-2">
          <div className="flex-1 w-full p-6">
            <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300">
              <CruiseDetailsCard cruise={cruise} />
            </div>
          </div>
        </div>
      </div>
    </div>

  </>
  )
}
