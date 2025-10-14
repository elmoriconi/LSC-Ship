import { CruiseCard } from '@/components/cruise-card'
import { GenericBreadcrumb } from '@/components/generic-breadcrumbs'
import { useAuth } from '@/integrations/auth/auth-provider'
import { cruisesQuery, fetchFilteredCruises } from '@/service/cruise-service'
import { useMutation, useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute, Link, useNavigate } from '@tanstack/react-router'
import { toast } from 'sonner'
import { HomepageSearchbar } from './homepage/homepage-searchbar'
import { useState } from 'react'
import { type searchCruiseSchemaType } from './homepage/-components/search-form'
import { CartDrawer } from './cruises/-components/cart-drawer'
import { useCart } from '@/integrations/cart/cart-provider'

export type Cruise = {
  id: string
  name_cruise: string
  date_start: string
  date_end: string
  type_cruise: string
  img_url: string
  is_enabled: boolean
  itinerary_id: string
  name_itinerary: string
  ship: {
    name_ship: string
    gradoconf: "1" | "2" | "3" | "4" | "5"
  }
  lowest_price: number,
  highesty_price: number
}

function PageLayout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const {clearCart} = useCart()
  const handleLogout = async () => {
    const response = await logout()
    if (response) {
      localStorage.removeItem('cart_itemKey')
      clearCart()
      navigate({
        to: "/"
      })
    } else {
      toast.error("Error while logging out")
    }
  }
  return (
    <div className="flex flex-col w-full min-h-screen dark:bg-slate-950">
      <nav className="flex items-center justify-between px-7 py-4 bg-slate-50 dark:bg-slate-900 ">
        <div>
          <GenericBreadcrumb items={[{ label: "Home", isCurrent: true }]} />
          <h6 className="text-sm font-bold capitalize text-[#344767] dark:text-white">Active Cruises</h6>
        </div>
        <div className="flex items-center gap-2">
          <CartDrawer />
          { !!user ? <button className='rounded-xl bg-gradient-to-tl from-red-600 to-red-400 py-2 px-4 -mr-1 font-bold' onClick={handleLogout} type='button'>Logout</button> : <Link to="/login" className='rounded-xl bg-gradient-to-tl from-blue-600 to-cyan-400 py-2 px-4 -mr-1 font-bold text-slate-900'>Login</Link> }           
        </div>
      </nav>
      <main className="flex-1 p-6 overflow-auto">
        <Homepage />
      </main>
    </div>
  )
}

export const Route = createFileRoute('/_guestLayout/')({
  loader: ({context}) => context.queryClient.ensureQueryData(cruisesQuery()),
  component: PageLayout,
})

function isActive(start: string) {
  const formattedDateStart = new Date(start)
  const now = new Date(); 
  return now < formattedDateStart
}

function filterActiveCruises(cruises: Cruise[]) {
  if (!Array.isArray(cruises))
    return []
  return cruises.filter((cruise) => isActive(cruise.date_start) && cruise.is_enabled == true)
}

function Homepage() {
  const {data: cruises} = useSuspenseQuery(cruisesQuery())
  const [filteredCruises, setFilteredCruises] = useState<Cruise[]>([])
  const activeCruises = filterActiveCruises(filteredCruises.length ? filteredCruises : cruises)
  const { mutate: searchCruises } = useMutation({
      mutationFn: (params: searchCruiseSchemaType) => fetchFilteredCruises({params}),
      onMutate: async () => {
        const previousCruises = activeCruises
        return { previousCruises }
      },
      onSuccess: (data) => {
        setFilteredCruises(data)
      },
      onError: (error, _params, context) => {
        if (context?.previousCruises) {
          setFilteredCruises(context.previousCruises)
        }
        toast.error(error.message, {position: "top-center"})
      }
  })
  const handleSearchCruises = (params: searchCruiseSchemaType) => {
    console.log(params)
    searchCruises(params)
  }    
  return (
    <>
      <div className="pb-6 flex justify-center items-center">
        <div className="font-bold text-[#344767] text-5xl inline-flex justify-center">
          Find your next cruise <img src="/cruise-icon.svg" />
        </div>
      </div>
      <div className='pb-6 flex justify-center items-center'>    
        <HomepageSearchbar onSearchCruises={(params) => handleSearchCruises(params)}/>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 bg-slate-200 p-10 rounded-3xl gap-6">
        {activeCruises.map((cruise: Cruise) => <CruiseCard key={cruise.id} cruise={cruise} />)}
      </div>
    </>
  )
}
