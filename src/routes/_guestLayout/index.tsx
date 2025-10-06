import { CruiseCard } from '@/components/cruise-card'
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

  // === LOGICA DATI ===
  const { data: cruises } = useSuspenseQuery(cruisesQuery())
  const [filteredCruises, setFilteredCruises] = useState<Cruise[]>([])

  const activeCruises = filterActiveCruises(
    filteredCruises.length ? filteredCruises : cruises
  )

  const { mutate: searchCruises } = useMutation({
    mutationFn: (params: searchCruiseSchemaType) => fetchFilteredCruises({ params }),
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
      toast.error(error.message, { position: "top-center" })
    },
  })

  const handleSearchCruises = (params: searchCruiseSchemaType) => {
    searchCruises(params)
  }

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

        {/* CENTER */}
        <div className="absolute left-1/2 transform -translate-x-1/2 font-extrabold text-7xl text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-indigo-600 flex items-center gap-3">
          WaveTrip
          <img src="/cruise-icon.svg" className="w-10 h-10 drop-shadow-md" />
        </div>

        {/* RIGHT SIDE */}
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

      {/* SEARCHBAR subito sotto la navbar */}
      <div className="w-full">
        <HomepageSearchbar onSearchCruises={(params) => handleSearchCruises(params)}  />
      </div>

      {/* CONTENUTO */}
      <main className="flex-1 p-6 overflow-auto bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950 transition-colors duration-500">
        <Homepage activeCruises={activeCruises} />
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


type HomepageProps = {
  activeCruises: Cruise[]
}

function Homepage({ activeCruises }: HomepageProps){
  // const {data: cruises} = useSuspenseQuery(cruisesQuery())
  // const [filteredCruises, setFilteredCruises] = useState<Cruise[]>([])
  // const activeCruises = filterActiveCruises(filteredCruises.length ? filteredCruises : cruises)
  // const { mutate: searchCruises } = useMutation({
  //     mutationFn: (params: searchCruiseSchemaType) => fetchFilteredCruises({params}),
  //     onMutate: async () => {
  //       const previousCruises = activeCruises
  //       return { previousCruises }
  //     },
  //     onSuccess: (data) => {
  //       setFilteredCruises(data)
  //     },
  //     onError: (error, _params, context) => {
  //       if (context?.previousCruises) {
  //         setFilteredCruises(context.previousCruises)
  //       }
  //       toast.error(error.message, {position: "top-center"})
  //     }
  // })
  // const handleSearchCruises = (params: searchCruiseSchemaType) => {
  //   searchCruises(params)
  // }    
  return (
<>
{/* <div className="pb-10 flex justify-center items-center">
  <div className="font-extrabold text-5xl h-16 text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-indigo-600 inline-flex items-center gap-3 drop-shadow-md">
    Find your next cruise
    <img src="/cruise-icon.svg" className="w-12 h-12 drop-shadow-md" />
  </div>
</div>

<div className="flex justify-center items-center mt-6">
  <HomepageSearchbar onSearchCruises={(params) => handleSearchCruises(params)} />
</div> */}

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-10 p-10 bg-gradient-to-br from-slate-100 via-slate-200 to-slate-300 rounded-3xl shadow-inner">
      {activeCruises.map((cruise: Cruise) => (
        <div
          key={cruise.id}
          className="w-full h-[400px] flex flex-col justify-between transition-all duration-300 overflow-hidden hover:scale-105"
        >
          <div className="flex-1 flex flex-col">
            <CruiseCard cruise={cruise} />
          </div>
        </div>
      ))}
    </div>
</>

  )
}
