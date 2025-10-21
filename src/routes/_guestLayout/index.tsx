import { CruiseCard } from '@/components/cruise-card'
import { useAuth } from '@/integrations/auth/auth-provider'
import { cruisesQuery } from '@/service/cruise-service'
import { createFileRoute, Link, useNavigate } from '@tanstack/react-router'
import { toast } from 'sonner'
import { useState } from 'react'
import { CartDrawer } from './cruises/-components/cart-drawer'
import { useCart } from '@/integrations/cart/cart-provider'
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
  itinerary_name: string
  ship: {
    name_ship: string
    gradoconf: "1" | "2" | "3" | "4" | "5"
  }
  lowest_price: number,
  highest_price: number
}


//prima versone 
// function PageLayout() {
//   const { user, logout } = useAuth()
//   const navigate = useNavigate()
//   const {clearCart} = useCart()
//   const handleLogout = async () => {
//     const response = await logout()
//     if (response) {
//       localStorage.removeItem('cart_itemKey')
//       clearCart()
//       navigate({
//         to: "/"
//       })
//     } else {
//       toast.error("Error while logging out")
//     }
//   }
// return (
//   <div className="flex flex-col min-h-screen w-full dark:bg-gray-950 transition-colors duration-500">
//     <nav className="flex flex-col items-center px-6 py-6 bg-gradient-to-r from-blue-300 via-blue-100 via-blue-100 to-blue-300  dark:from-slate-900 dark:via-gray-950 dark:via-gray-950 dark:via-gray-950 dark:to-slate-900shadow-lg transition-colors duration-500">
//       <div className="flex items-center gap-4 justify-center w-full">
//         <CartDrawer />
//         {user ? (
//           <>
//             {/* customer */}
//             {user.type_user === "customer" && (
//               <Link 
//                 to="/customers" 
//                 className="rounded-lg px-6 py-3 font-semibold text-white bg-gradient-to-r from-blue-500 to-blue-400 hover:from-blue-400 hover:to-blue-300 shadow-md hover:shadow-lg transition-all duration-300">
//                 Area Clienti
//               </Link>
//             )}

//             {/* admin e marketing */}
//             {(user.type_user === "admin" || user.type_user === "marketing") && (
//               <>
//                 <Link 
//                   to="/admin" 
//                   className="rounded-lg px-6 py-3 font-semibold text-white bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-400 shadow-md hover:shadow-lg transition-all duration-300">
//                   Area Admin
//                 </Link>

//                 <Link 
//                   to="/customers" 
//                   className="rounded-lg px-6 py-3 font-semibold text-white bg-gradient-to-r from-blue-500 to-blue-400 hover:from-blue-400 hover:to-blue-300 shadow-md hover:shadow-lg transition-all duration-300">
//                   Area Clienti
//                 </Link>
//               </>
//             )}

//             {/* logout */}
//             <button
//               onClick={handleLogout}
//               type="button"
//               className="rounded-lg px-6 py-3 font-semibold text-white  bg-gradient-to-r from-red-600 to-red-500  hover:from-red-500 homer: o-red-400 focus:outline-none focus:ring-2 focus:ring-red-300 focus:ring-offset-2 shadow-md hover:shadow-lg transition-all duration-300">
//                 Logout
//             </button>
//           </>
//         ) : (
//           // login
//           <Link
//             to="/login"
//             className="rounded-lg px-6 py-3 font-semibold text-white bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 shadow-md hover:shadow-lg transition-all duration-300">
//             Login
//           </Link>
//         )}
//       </div>
//     </nav>
//     <main className="flex-1 p-6 overflow-auto  bg-gradient-to-b from-gray-50 to-gray-100  dark:from-gray-900 dark:to-gray-950  transition-colors duration-500">
//       <Homepage />
//     </main>
//   </div>
// )



// }


function PageLayout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const { clearCart } = useCart()

  
  const handleLogout = async () => {
    const response = await logout()
    if (response) {
      localStorage.removeItem("cart_itemKey")
      clearCart()
      navigate({ to: "/" })
    } else {
      toast.error("Error while logging out")
    }
  }
  

  return (
    <div className="flex flex-col min-h-screen w-full dark:bg-gray-950 transition-colors duration-500">
      <nav className="flex items-center px-6 py-6 bg-gradient-to-r from-white to-blue-300 dark:from-slate-900 dark:via-gray-950 dark:to-slate-900 shadow-lg transition-colors duration-500">
        <div className="flex items-center gap-4">
          {user && user.type_user === "customer" && (
            <Link
              to="/customers"
              className="rounded-lg px-6 py-3 font-semibold text-white bg-gradient-to-r from-blue-500 to-blue-400 hover:from-blue-400 hover:to-blue-300 shadow-md hover:shadow-lg transition-all duration-300"
            >
              Area Clienti
            </Link>
          )}
          {user && (user.type_user === "admin" || user.type_user === "marketing") && (
            <>
              <Link
                to="/admin"
                className="rounded-lg px-6 py-3 font-semibold text-white bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-400 shadow-md hover:shadow-lg transition-all duration-300"
              >
                Area Admin
              </Link>
              <Link
                to="/customers"
                className="rounded-lg px-6 py-3 font-semibold text-white bg-gradient-to-r from-blue-500 to-blue-400 hover:from-blue-400 hover:to-blue-300 shadow-md hover:shadow-lg transition-all duration-300"
              >
                Area Clienti
              </Link>
            </>
          )}
          <CartDrawer />
        </div>
        <div className="absolute left-1/2 transform -translate-x-1/2 font-extrabold text-7xl text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-indigo-600 flex items-center gap-3">
          WaveTrip
          <img src="/cruise-icon.svg" className="w-10 h-10 drop-shadow-md" />
        </div>
        <div className="ml-auto flex items-center gap-4">
          {user ? (
            <button
              onClick={handleLogout}
              type="button"
              className="rounded-lg px-6 py-3 font-semibold text-white bg-gradient-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-400 focus:outline-none focus:ring-2 focus:ring-red-300 focus:ring-offset-2 shadow-md hover:shadow-lg transition-all duration-300"
            >
              Logout
            </button>
          ) : (
            <Link
              to="/login"
              className="rounded-lg px-6 py-3 font-semibold text-white bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 shadow-md hover:shadow-lg transition-all duration-300"
            >
              Login
            </Link>
          )}
        </div>
      </nav>
    
      <main className="flex-1 p-6 overflow-auto bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950 transition-colors duration-500">
        <Homepage  />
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
  // 1 navbar
  
  // promozioni con : per offerte (devono essere mette sopra a searchcruise) <div

// partecruise

// parte mappa(a sinistra) con affianco tabella itinerario  --> mappa modifica mettendo parte di filtri (ora nel carosello destination x i dati sulla mappa e collegamento backend)
// parte place (ora è il carosello destination)

// fine della home commenti (destra) e stat (sinistra)

  return (
    <>


      <div className="flex justify-center items-center mt-7 px-10">
        <HeroSection
            backgroundImage="https://img.daisyui.com/images/stock/photo-1507358522600-9f71e620c44e.webp"
            title="Welcome to Our Site"
            description="Discover amazing content and connect with the community."
            buttonText="Join Now"
            onButtonClick={() => console.log("Button clicked!")}
            items={activeCruises} // lista di destinazioni o crociere
           path="cruises" />
        <HeroSection
            backgroundImage="https://img.daisyui.com/images/stock/photo-1507358522600-9f71e620c44e.webp"
            title="Welcome to Our Site"
            description="Discover amazing content and connect with the community."
            buttonText="Join Now"
            onButtonClick={() => console.log("Button clicked!")}/>
        <HeroSection
            backgroundImage="https://img.daisyui.com/images/stock/photo-1507358522600-9f71e620c44e.webp"
            title="Welcome to Our Site"
            description="Discover amazing content and connect with the community."
            buttonText="Join Now"
            onButtonClick={() => console.log("Button clicked!")}/>
        

      </div>
      <div className="flex justify-start items-center px-10 mt-10">
        <div className="font-extrabold text-5xl text-black inline-flex items-center gap-3 drop-shadow-sm">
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
        <div className="font-extrabold text-5xl text-black inline-flex items-center gap-3 drop-shadow-sm">
          Destination of the month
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

  <div className="flex gap-6 px-10 mt-10">
    {/* COLONNA SINISTRA */}
    <div className="flex-1 flex flex-col gap-6">
      <CruiseReviews />
    </div>
    {/* COLONNA DESTRA */}
    <div className="flex flex-col w-[35%] h-full mt-30 gap-6">
      <div className="flex-1 p-4 rounded-2xl">
        <StatsCards />
      </div> 
    </div>
  </div>


    </>
  )
}
