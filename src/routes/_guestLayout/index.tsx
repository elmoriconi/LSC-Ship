import { CruiseCard } from '@/components/cruise-card'
import { useAuth } from '@/integrations/auth/auth-provider'
import { cruisesQuery } from '@/service/cruise-service'
import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { CartDrawer } from './cruises/-components/cart-drawer'
import { CruiseSearchbar } from './-homepage/searchbar-cruise'
import StatsCards from './-homepage/StatCards'
import {  MapPinnedIcon } from 'lucide-react'
import CruiseReviews from './-homepage/-components/fakeCruiseReviews'
import MapDestinations from './-homepage/MapDestinations'
import { PlaceSearchbar, type Place } from './-homepage/search-place'
import { PlaceCard } from '@/components/place-card'
import { HeroSection } from './-homepage/herosection'
import { Card, CardContent } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import GuestDropdown from '@/components/guest-dropdown'
import UserDropdown from '@/components/user-dropdown'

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
  const { user } = useAuth()
  return (
    <div className="flex flex-col min-h-screen w-full dark:bg-gray-950 transition-colors duration-500">
      <nav className="flex items-center px-9 py-6 bg-gradient-to-r from-sky-50 to-blue-300 dark:from-slate-900 dark:via-gray-950 dark:to-slate-900 shadow-lg transition-colors duration-500">
        <div className="absolute left-1/2 transform -translate-x-1/2 font-extrabold text-7xl z-10 flex items-center gap-3 -mb-17">
          <Card className="w-90 h-90 rounded-full items-center justify-center border-0 shadow-none bg-gradient-to-r from-sky-100 to-blue-200 -mt-35">
            <CardContent className="text-center -mt-3">
              <img src="/logoProvvisorio1.png" alt="Logo" className="h-75 w-75 drop-shadow-md mt-36 pr-2" />
            </CardContent>
          </Card>
        </div>
        <div className="ml-auto flex items-center gap-10">
          <CartDrawer />
          <Separator orientation='vertical' className='bg-slate-800 w-0.5 h-10 -my-2'/>
          { !!user
            ? <UserDropdown />
            : <GuestDropdown />
          }
        </div>
      </nav>
        <main className="flex-1 overflow-auto bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950 transition-colors duration-500">
          <div className="flex justify-center items-center w-full z-0"> 
            <HeroSection
              className='flex-1'
              backgroundImage="https://images.pexels.com/photos/1285625/pexels-photo-1285625.jpeg"
              title="Families"
              description="Discover all discounts for families travelling with kids."
              buttonText="Our Offers"
              onButtonClick={() => console.log("Button clicked!")}/>
            <HeroSection
              className='flex-2'
              backgroundImage="https://images.pexels.com/photos/2131623/pexels-photo-2131623.jpeg"
              title="Under 30 & Over 65"
              description="Discover all discounts for people under 30 or over 65 years old."
              buttonText="Our Offers"
              onButtonClick={() => console.log("Button clicked!")}/>
            <HeroSection
              className='flex-1'
              backgroundImage="https://img.daisyui.com/images/stock/photo-1507358522600-9f71e620c44e.webp"
              title="Off Season"
              description="Discover popular destinations at amazing prices."
              buttonText="Our Offers"
              onButtonClick={() => console.log("Button clicked!")}/>
          </div>
          <Homepage />
        </main>
    </div>
  )
}

export const Route = createFileRoute('/_guestLayout/')({
  loader: ({context}) => {context.queryClient.ensureQueryData(cruisesQuery())},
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
  // navbar
  // promozioni 
  // cruise
  // mappa(sx) --> mappa modifica mettendo parte di filtri
  // place
  // commenti (sx) e stat (dx)
  return (
    <>
      <div className="flex justify-start items-center px-8 mt-10">
        <div className="font-extrabold text-5xl text-[#1b2a41] inline-flex items-center gap-3 drop-shadow-sm">
          Find your next cruise
          <img src="/cruise-icon.svg" className="w-12 h-12 drop-shadow-sm" />
        </div>
      </div>
      <div className="flex justify-start items-center mt-7 px-10">
        <CruiseSearchbar onDataUpdate={handleDataUpdate} />
      </div>
      <div className="flex gap-8 overflow-x-auto no-scrollbar px-10 py-6 bg-gradient-to-br from-slate-100 via-slate-200 to-slate-300 rounded-3xl shadow-inner mt-6 mx-8">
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
      <div className="w-full h-full mt-10">
        <MapDestinations /> 
      </div>       
      <div className="flex justify-start items-center px-8 mt-10">
        <div className="font-extrabold text-5xl text-[#1b2a41] inline-flex items-center gap-3 drop-shadow-sm">
          Places to discover
          <MapPinnedIcon className="w-12 h-12 drop-shadow-sm" />
        </div>
      </div>
      <div className="flex justify-start items-center mt-7 px-10">
        <PlaceSearchbar onDataPlaceUpdate={handleDataPlaceUpdate} />
      </div>
      <div className="flex gap-3 overflow-x-auto no-scrollbar px-10 py-6 bg-gradient-to-br from-slate-100 via-slate-200 to-slate-300 rounded-3xl shadow-inner mt-6 mx-8">
        {activePlaces.map((desti) => (
          <div
            key={desti.id}
            className="flex-none w-fit h-fit flex flex-col justify-between transition-all duration-300 overflow-hidden hover:scale-105"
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
