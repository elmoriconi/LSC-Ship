import { useAuth } from "@/integrations/auth/auth-provider"
import { useMutation } from "@tanstack/react-query"
import { Outlet, useNavigate, useRouter, useLocation } from "@tanstack/react-router"
import { GenericBreadcrumb } from "./generic-breadcrumbs"
import { toast } from "sonner"
import type { JSX } from "react"
import { SidebarTrigger } from "./ui/sidebar"
import { CartDrawer } from "@/routes/_guestLayout/cruises/-components/cart-drawer"

export type ItemType = {
  label: string | JSX.Element
  href?: string
  isCurrent?: boolean
}

export async function AdminNavbar({ text, type }: { text: string, type: string } ) {
  const { logout } = useAuth()
  const navigate = useNavigate()
  const router = useRouter()
  const location = useLocation()

  const { mutate } = useMutation({
    mutationFn: logout,
    onSuccess: () => {
      navigate({ to: "/" })
    },
    onError: () => {
      toast.error("Error while logging out")
    },
  })

  const handleLogout = () => {
    mutate()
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
    if (item.href === "/admin") {
      return { label: "Homepage", href: item.href, isCurrent: idx === arr.length - 1 }
    }
    //filtri type  admin
    if (type !== "customer") {
      if (item.href === "/admin") {
        return { label: "Homepage", href: item.href, isCurrent: idx === arr.length - 1 }
      }
      if (item.label.startsWith("/_")) return null
      if (/\/update$/.test(item.href)) return null
      if (/\/customer$/.test(item.href)) return null
    }
    // type customer
    if (item.label.startsWith("/_")){
      return { label: "Homepage", href: "/", isCurrent: idx === arr.length - 1 }
    }
    if (item.label.startsWith("/_")) return null
    if (/\/reservations$/.test(item.href)) return null
    if (/\/cruises$/.test(item.href)) return null
    return { label: item.label, href: item.href, isCurrent: idx === arr.length - 1 }
  }).filter(Boolean) as ItemType[]

  return (
    <div className="flex flex-col min-h-screen w-full dark:bg-gray-950 transition-colors duration-500">
      <nav className="flex items-center justify-between px-6 py-4 bg-gradient-to-r from-white to-blue-300 shadow-lg transition-colors duration-500">
        <div className="flex items-center gap-4">
          {type === "customer" ? (
            <CartDrawer />
          ) : (
            <SidebarTrigger />
          )}
          <div className="flex flex-col gap-1">
            <GenericBreadcrumb items={listItems} />
            <h6 className="text-sm font-bold text-gray-800 dark:text-white capitalize tracking-wide drop-shadow-sm">
              {text}
            </h6>
          </div>
        </div>
        <button onClick={handleLogout} className="rounded-lg px-6 py-3 font-semibold text-white  bg-gradient-to-r from-red-600 to-red-500  hover:from-red-500 homer: o-red-400 focus:outline-none focus:ring-2 focus:ring-red-300 focus:ring-offset-2 shadow-md hover:shadow-lg transition-all duration-300">
          Logout
        </button> 
      </nav>
      <main className="flex-1 p-6 overflow-auto bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950 transition-colors duration-500">
        <Outlet />
      </main>
    </div>
  )
}