import { useAuth } from "@/integrations/auth/auth-provider"
import { Outlet, useRouter, useLocation } from "@tanstack/react-router"
import { GenericBreadcrumb } from "./generic-breadcrumbs"
import { useEffect, type JSX } from "react"
import { SidebarTrigger } from "./ui/sidebar"
import { CartDrawer } from "@/routes/_guestLayout/cruises/-components/cart-drawer"
import { Card, CardContent } from "./ui/card"
import { Separator } from "./ui/separator"
import UserDropdown from "./user-dropdown"
import GuestDropdown from "./guest-dropdown"

export type ItemType = {
  label: string | JSX.Element
  href?: string
  isCurrent?: boolean
}

export function AdminNavbar({ text, type }: { text: string, type: string } ) {
  const router = useRouter()
  const location = useLocation()
  const isHomepage = location.pathname === "/"

  useEffect(() => {
    if ("scrollRestoration" in history) {
      history.scrollRestoration = "manual"
    }
    // Force scroll to top on mount & route change
    window.scrollTo({ top: 0, behavior: "instant" })
  }, [location.pathname])

  const { user } = useAuth()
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
    if (
      item.label.startsWith("/_") ||
      item.href.endsWith("/update") ||
      item.href.endsWith("/customer")
    ) return null}
    
    // parte guest
    if (item.href === "") {
      if (!isHomepage) {
        return {
          label: (
            <img
              src="/logoProvvisorio.png"
              alt="Logo"
              className="w-24 h-23 border-0 from-blue-150 to-blue-300 rounded-full drop-shadow-md"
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
     if (item.href.endsWith("/reservations")|| item.href.endsWith("/cruises") ) return null
    }
    return { label: item.label, href: item.href, isCurrent: idx === arr.length - 1 }
  }).filter(Boolean) as ItemType[]

    let navPadding: string;

    if (type === "admin") {
      navPadding = "p-4";
    } else if (isHomepage) {
      navPadding = "py-5";
    } else {
      navPadding = "py-1";
    }


  return (
    <div className="flex flex-col min-h-screen w-full dark:bg-gray-950 transition-colors duration-500">
<nav className={`relative flex items-center justify-between px-4 ${navPadding} bg-gradient-to-r from-blue-100 to-blue-400 shadow-lg transition-colors duration-500`}>  {/* Sinistra: cart o sidebar + titolo */}
        <div className="flex items-center gap-4 z-20">
          <div className="flex flex-col gap-4">
            {type === "admin" ? <SidebarTrigger /> : null}
          </div>
          <div className="flex flex-col gap-1">
            <GenericBreadcrumb items={listItems} />
          </div>
        </div>
        {/* Centro: logo grande (solo homepage) */}
        {isHomepage ? (
          <div className="absolute left-1/2 transform -translate-x-1/2 font-extrabold text-7xl z-10 flex items-center gap-3 -mb-17">
            <Card className="w-90 h-90 rounded-full items-center justify-center border-0 shadow-none bg-gradient-to-r from-blue-200 to-blue-300 -mt-35">
              <CardContent className="text-center -mt-3">
                <img
                  src="/logoProvvisorio.png"
                  alt="Logo"
                  className="w-65 h-60 border-0 rounded-full drop-shadow-md mt-41"
                />
              </CardContent>
            </Card>
          </div>
        ) : (
          <div className="absolute left-1/2 transform -translate-x-1/2 z-10 flex items-center gap-3">
            <h6 className="text-2xl font-bold text-[#1b2a41] dark:text-white capitalize tracking-wide drop-shadow-sm">
              {text}
            </h6>
          </div>
        )}
        {/* Destra: login/logout */}
        <div className="z-20">
          <div className="ml-auto flex items-center gap-10 px-4 cursor-pointer">
            { user?.type_user !== "admin" 
              ? <>
                <CartDrawer />
                <Separator orientation='vertical' className='bg-slate-800 w-0.5 h-10 -my-2'/>
              </> : null
            }
            { !!user
              ? <UserDropdown />
              : <GuestDropdown />
            }
          </div>
        </div>
      </nav>
      {/* Contenuto principale */}
      <main className="flex-1 p-0 bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950 transition-colors duration-500">
        <Outlet />
      </main>
    </div>
  )
}