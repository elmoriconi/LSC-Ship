import { queryClient } from '@/integrations/tanstack-query/root-provider'
import { itineraryDetailsQuery } from '@/service/itinerary-service'
import { useQuery } from '@tanstack/react-query'
import { createFileRoute, Link } from '@tanstack/react-router'
import { ItineraryDetailsCard } from './-component/itinerary-details-card'
import { GenericBreadcrumb } from '@/components/generic-breadcrumbs'
import { CartDrawer } from '../cruises/-components/cart-drawer'
import { useAuth } from '@/integrations/auth/auth-provider'
import { useCart } from '@/integrations/cart/cart-provider'
import { toast } from 'sonner'

export const Route = createFileRoute('/_guestLayout/itineraries/$itineraryId')({
  loader: ({params}) => queryClient.ensureQueryData(itineraryDetailsQuery(params.itineraryId)),
  component: RouteComponent,
  staticData: {
    bread: {
      title: "Itinerary details"
    }
  }
})

export type DetailItinerary = { 
  id: string
  name_itinerary: string
  is_enabled: boolean
  cruises: {
    id: string,
    name_cruise: string,
    type_cruise: string,
    date_start: string,
    date_end: string,
    img_url: string
  }[],
  destinations: {
    id: string,
    name_destination: string,
    continent: string,
    img_url: string,
    type_destination: "Divertente" | "Romantica"
  }[]
}

function RouteComponent() {
  const { itineraryId } = Route.useParams();
  const { data, isLoading, error } = useQuery(itineraryDetailsQuery(itineraryId));
  const { user, logout } = useAuth()
  const { clearCart } = useCart()
  const handleLogout = async () => {
    const response = await logout()
    if (response) {
      localStorage.removeItem("cart_itemKey")
      clearCart()
      
    } else {
      toast.error("Error while logging out")
    }
  }
  if (isLoading)
    return <div className="text-center py-10 text-lg animate-pulse">Caricamento...</div>;
  if (error)
    return (
      <div className="text-center py-10 text-red-500 font-semibold">
        Errore nel caricamento: {(error as Error).message}
      </div>
    );
  return (
    <div className="flex flex-col w-full min-h-screen dark:bg-slate-950">
      <nav className="flex items-center justify-between px-6 py-4 bg-gradient-to-r from-white to-blue-300 transition-colors duration-500">
                <div className="flex items-center justify-between w-full">
                  <div className="flex items-center gap-4">
                    <CartDrawer />
                    <div>
                      <GenericBreadcrumb items={[{ label: "Homepage", href: "/" }]} />
                      <h6 className="text-sm font-bold capitalize text-[#1b2a41] dark:text-white">Destination Details</h6>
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
      <div className='container-fluid py-4 w-full'>
        <div className='flex flex-wrap'>
          <div className='flex-none w-full items-center px-30 flex-1'>
            <ItineraryDetailsCard itinerary={data} />
          </div>
        </div>
      </div>
    </div>
  );
}


