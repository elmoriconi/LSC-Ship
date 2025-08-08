// http://localhost:3000/


import type { UserType } from "@/integrations/auth/auth-provider"
import { Home, Inbox, Backpack, Map, Ship, MapPinned} from "lucide-react"


import type { LucideIcon } from "lucide-react"

export type SidebarItem = {
  title: string
  url?: string
  icon: LucideIcon
  visibility?: UserType[]
  children?: SidebarItem[]
}

export const items: SidebarItem[] = [
  {
    title: "Home",
    url: "/customers/",
    icon: Home,
  },

   {
    title: "cruise",
    icon: Backpack,
    url: "/customers/cruises/", 
    visibility: ["customer"],
    },

  {
    title: "destinations",
    icon: MapPinned,
    url: "/customers/destinations/", 
    visibility: ["customer"]


  },

   {
    title: "itinerary",
    icon: Map,
    url: "/customers/itineraries/", 
    visibility: ["customer"]
  },
  {
    title: "ship",
    icon: Ship,
    url: "/customers/ships/", 
    visibility: ["customer"]

  },

//   {
//     title: "cruise",
//     icon: Inbox,
//     children: [
//        { title: "all", url: "/customers/cruises/", visibility: ["customers"], icon: Inbox },
//       { title: "create", url: "/customers/cruises/create", visibility: ["customers"], icon: Inbox },
     
//     ],
//   },
 
 
]
