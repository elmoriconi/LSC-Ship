// http://localhost:3000/


import type { LucideIcon } from "lucide-react"
import { Home, Inbox, Backpack, Map, Ship, MapPinned} from "lucide-react"

export type UserRole = "admin" | "marketing" | "customer"

export type SidebarItem = {
  title: string
  url?: string
  icon: LucideIcon
  visibility?: UserRole[]
  children?: SidebarItem[]
}
export const items: SidebarItem[] = [
  {
    title: "Home",
    url: "/admin",
    icon: Home,
  },

   {
    title: "cruise",
    icon: Backpack,
    url: "/admin/cruises/", 
    visibility: ["marketing"],
    },

  {
    title: "destinations",
    icon: MapPinned,
    url: "/admin/destinations/", 
    visibility: ["marketing"]


  },

   {
    title: "itinerary",
    icon: Map,
    url: "/admin/itineraries/", 
    visibility: ["admin"]
  },
  {
    title: "ship",
    icon: Ship,
    url: "/admin/ships/", 
    visibility: ["admin"]

  },

//   {
//     title: "cruise",
//     icon: Inbox,
//     children: [
//        { title: "all", url: "/admin/cruises/", visibility: ["admin"], icon: Inbox },
//       { title: "create", url: "/admin/cruises/create", visibility: ["admin"], icon: Inbox },
     
//     ],
//   },
 
 
]
