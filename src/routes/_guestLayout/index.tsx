import { CruiseCard } from '@/components/cruise-card'
import { cruisesQuery } from '@/service/cruise-service'
import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { CruiseSearchbar } from './-homepage/searchbar-cruise'
import StatsCards from './-homepage/StatCards'
import {  MapPinnedIcon } from 'lucide-react'
import CruiseReviews from './-homepage/-components/fakeCruiseReviews'
import MapDestinations from './-homepage/MapDestinations'
import { PlaceSearchbar, type Place } from './-homepage/search-place'
import { PlaceCard } from '@/components/place-card'
import { HeroSection } from './-homepage/herosection'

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
  highest_price: number
}

function PageLayout() {
  // const { user, logout } = useAuth()
  // const navigate = useNavigate()
  // const { clearCart } = useCart()
  // const handleLogout = async () => {
  //   const response = await logout()
  //   if (response) {
  //     localStorage.removeItem("cart_itemKey")
  //     clearCart()
  //     navigate({ to: "/" })
  //   } else {
  //     toast.error("Error while logging out")
  //   }
  // }
  return (
    <div className="flex flex-col min-h-screen w-full dark:bg-gray-950 transition-colors duration-500 ">

        <main className="flex-1 overflow-auto bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950 transition-colors duration-500 ">
          <Homepage />
        </main>
    </div>
  )
}

export const Route = createFileRoute('/_guestLayout/')({
  loader: ({context}) => {
    context.queryClient.ensureQueryData(cruisesQuery()) },
  component: PageLayout,
})

function Homepage() {
  const [activeCruises, setActiveCruises] = useState<Cruise[]>([])
  const [activePlaces, setActivePlaces] = useState<Place[]>([])
  const handleDataUpdate = (cruises: Cruise[]) => {
    const filtered = cruises.filter(c => new Date(c.date_start) > new Date() && c.is_enabled)
    setActiveCruises(filtered)
  }
  
  const handleDataPlaceUpdate = (place: Place[]) => {
    const filtered = place.filter(c =>  c.is_enabled)
    setActivePlaces(filtered)
  }
  return (
    <>
              <div className="flex justify-center items-center w-full z-0"> 
            <HeroSection
              className='flex-1'
              backgroundImage="https://images.pexels.com/photos/1285625/pexels-photo-1285625.jpeg"
              title="Families"
              description="Discover all discounts for families travelling with kids."
              buttonText="Our Offers"
              items={activeCruises} // lista di destinazioni o crociere
              path="cruises" />
            <HeroSection
              className='flex-2'
              backgroundImage="https://images.pexels.com/photos/2131623/pexels-photo-2131623.jpeg"
              title="Under 30 & Over 65"
              description="Discover all discounts for people under 30 or over 65 years old."
              buttonText="Our Offers"
              items={activeCruises} // lista di destinazioni o crociere
              path="cruises" />
            <HeroSection
              className='flex-1'
              backgroundImage="https://images.unsplash.com/photo-1719423324139-04edfa77ea0d?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8Y3J1aXNlc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=500"
              title="Off Season"
              description="Discover popular destinations at amazing prices."
              buttonText="Our Offers"
              items={activeCruises} // lista di destinazioni o crociere
              path="cruises" />
          </div>
      <div className="flex justify-start items-center px-10 mt-10">
        <div className="font-extrabold text-5xl text-[#1b2a41] inline-flex items-center gap-3 drop-shadow-sm">
          Find your next cruise
          <img src="/cruise-icon.svg" className="w-12 h-12 drop-shadow-sm" />
        </div>
      </div>
      <div className="flex justify-start items-center mt-7 px-10">
        <CruiseSearchbar onDataUpdate={handleDataUpdate} />
      </div>
      <div className="flex gap-8 overflow-x-auto no-scrollbar px-10 py-6 bg-gradient-to-br from-slate-100 via-slate-200 to-slate-300 rounded-3xl shadow-inner mt-6">
        {activeCruises.map(cruise => (
          <div
            key={cruise.id}
            className="flex-none w-[450px] flex flex-col justify-between transition-all duration-300 overflow-hidden hover:scale-105">
            <div className="flex-1 flex flex-col ">
              <CruiseCard cruise={cruise} />
            </div>
          </div>
        ))}
      </div>
      <div className="  w-full h-full  mt-10">
        <MapDestinations /> 
      </div>       
      <div className="flex justify-start items-center px-10 mt-10">
        <div className="font-extrabold text-5xl text-[#1b2a41] inline-flex items-center gap-3 drop-shadow-sm">
          Places to discover
          <MapPinnedIcon className="w-12 h-12 drop-shadow-sm" />
        </div>
      </div>
      <div className="flex justify-start items-center mt-7 px-10">
        <PlaceSearchbar onDataPlaceUpdate={handleDataPlaceUpdate} />
      </div>
      <div className="flex gap-8 overflow-x-auto no-scrollbar gap-10 px-10 py-6  bg-gradient-to-br from-slate-100 via-slate-200 to-slate-300 rounded-3xl shadow-inner mt-6">
        {activePlaces.map((desti) => (
          console.log(desti),
          <div
            key={desti.id}
            className="flex-none w-[500px] h-[400px] py-9 flex flex-col justify-between transition-all duration-300 overflow-hidden hover:scale-105"
          >
            <div className="flex-1 flex flex-col">
              <PlaceCard place={desti} />
            </div>
          </div>
        ))}
      </div>
      <div className="flex gap-3 px-10 mt-10 mb-10">
        {/* COLONNA SINISTRA */}
        <div className="flex-1 flex flex-col gap-6">
          <CruiseReviews />
        </div>
        {/* COLONNA DESTRA */}
        <div className="flex flex-col w-[35%] h-full mt-30">
          <div className="flex-1 rounded-2xl">
            <StatsCards />
          </div> 
        </div>
      </div>
    </>
  )
}
