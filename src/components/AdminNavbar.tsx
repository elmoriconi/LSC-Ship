import { useAuth } from "@/integrations/auth/auth-provider"

import { Outlet, useNavigate, useRouter, useLocation, Link } from "@tanstack/react-router"
import { GenericBreadcrumb } from "./generic-breadcrumbs"
import { toast } from "sonner"
import type { JSX } from "react"
import { SidebarTrigger } from "./ui/sidebar"
import { CartDrawer } from "@/routes/_guestLayout/cruises/-components/cart-drawer"
import { Card, CardContent } from "./ui/card"
import { useCart } from "@/integrations/cart/cart-provider"

export type ItemType = {
  label: string | JSX.Element
  href?: string
  isCurrent?: boolean
}

export function AdminNavbar({ text, type }: { text: string, type: string } ) {
  const router = useRouter()
  const location = useLocation()
  const isHomepage = location.pathname === "/"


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

const flatRoutes = router.flatRoutes  // array con tutte le rotte
const pathname = location.pathname
const pathSegments = pathname.split("/").filter(Boolean)

const matchedRoutes = flatRoutes.filter(r => {
    if (r.options?.staticData?.isLayout) return false
    const routeSegments = r.fullPath.split("/").filter(Boolean)
    // uisce se i segmenti iniziali coincidono
    return routeSegments.every((seg : any, i : any) => {
      if (!pathSegments[i]) return false
      return seg.startsWith("$") || seg === pathSegments[i]
    })
  })
  .map(route => { 
    let href = ""
    const routeSegments = route.fullPath.split("/").filter(Boolean)
    routeSegments.forEach((seg : any, i : any) => {
      href += "/" + (seg.startsWith("$") ? (pathSegments[i] ?? seg) : seg)
    })
    return {
      route,
      href,
      label: route.options?.staticData?.bread?.title ?? route.id ?? "Unknown Page"
    }
  })
  .filter((item, index, self) => {
    // rimuovi duplicati e ordina
    return self.findIndex(x => x.href === item.href) === index
  }).sort((a, b) => a.href.split("/").length - b.href.split("/").length) 

let listItems: ItemType[] = matchedRoutes.map((item, idx, arr) => {

    //filtri type  admin
    if (type === "admin") {
    if (item.href === "/admin") {
      return { label: "Homepage", href: item.href, isCurrent: idx === arr.length - 1 }
    }
    if (item.label.startsWith("/_")) return null
    if (/\/update$/.test(item.href)) return null
    if (/\/customer$/.test(item.href)) return null
    }

    
    // parte guest
    if (item.href === "") {
      if (!isHomepage) {
        return {
          label: (
            <img
              src="/logoProvvisorio.png"
              alt="Logo"
              className="w-20 h-20 border-0 from-blue-150 to-blue-300 rounded-full drop-shadow-md"
            />
          ),
          href: "/",
          isCurrent: idx === arr.length - 1,
        }
      } else {
        // se la rotta corrente è homepage
          return null
      }
    }
    if (item.label.startsWith("/_")) return null


    //filtri type customer
    if (type === "customer") {
      
     if (/\/reservations$/.test(item.href)) return null
     if (/\/cruises$/.test(item.href)) return null
    }



    return { label: item.label, href: item.href, isCurrent: idx === arr.length - 1 }
  }).filter(Boolean) as ItemType[]



return (
  <div className="flex flex-col min-h-screen w-full dark:bg-gray-950 transition-colors duration-500">
    <nav className="relative flex items-center justify-between px-6 py-4 bg-gradient-to-r from-white to-blue-400 shadow-lg transition-colors duration-500">
      
      {/* Sinistra: cart o sidebar + titolo */}
      <div className="flex items-center gap-4 z-20">
        <div className="flex flex-col gap-4">
          {type !== "admin" ? <CartDrawer /> : <SidebarTrigger />}
          <h6 className="text-sm font-bold text-gray-800 dark:text-white capitalize tracking-wide drop-shadow-sm">
            {text}
          </h6>
        </div>

        <div className="flex flex-col gap-1">
          <GenericBreadcrumb items={listItems} />
        </div>
      </div>

      {/* Centro: logo grande (solo homepage) */}
      {isHomepage && (
        <div className="absolute left-1/2 transform -translate-x-1/2 font-extrabold text-7xl z-10 flex items-center gap-3 -mb-17">
          <Card className="w-90 h-90 rounded-full items-center justify-center border-0 shadow-none bg-gradient-to-r from-blue-200 to-blue-300 -mt-35">
            <CardContent className="text-center -mt-3">
              <img
                src="/logoProvvisorio.png"
                alt="Logo"
                className="w-65 h-60 border-0 rounded-full drop-shadow-md mt-38"
              />
            </CardContent>
          </Card>
        </div>
      )}

      {/* Destra: login/logout */}
      <div className="z-20">
        {user ? (
          <button
            onClick={handleLogout}
            className="rounded-lg px-6 py-3 font-semibold text-white bg-gradient-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-400 focus:outline-none focus:ring-2 focus:ring-red-300 focus:ring-offset-2 shadow-md hover:shadow-lg transition-all duration-300"
          >
            Logout
          </button>
        ) : (
          <Link
            to="/login"
            className="rounded-lg px-6 py-3 font-semibold text-white bg-gradient-to-r from-blue-700 to-cyan-800 hover:from-blue-300 hover:text-black hover:to-cyan-400 shadow-md hover:shadow-lg transition-all duration-300"
          >
            Login
          </Link>
        )}
      </div>
    </nav>

    {/* Contenuto principale */}
    <main className="flex-1 p-0 overflow-auto bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950 transition-colors duration-500">
      <Outlet />
    </main>
  </div>
)
}

{/*
  ADD TO NAVBAR
  <div className="ml-auto flex items-center gap-10">
            <CartDrawer />
            <Separator orientation='vertical' className='bg-slate-800 w-0.5 h-10 -my-2'/>
            { !!user
              ? <UserDropdown />
              : <GuestDropdown />
            }
          </div>
  */}
