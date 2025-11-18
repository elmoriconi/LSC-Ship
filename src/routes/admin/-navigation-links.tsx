import type { LucideIcon } from "lucide-react"
import { Home,Mails , Backpack, Map, Ship, MapPinned, User} from "lucide-react"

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
    visibility: ["marketing"],
  },
  {
    title: "Cruises",
    icon: Backpack,
    url: "/admin/cruises/", 
    visibility: ["marketing"],
  },
  {
    title: "Destinations",
    icon: MapPinned,
    url: "/admin/destinations/", 
    visibility: ["marketing"]
  },
  {
    title: "Itineraries",
    icon: Map,
    url: "/admin/itineraries/", 
    visibility: ["marketing"]
  },
  {
    title: "Ships",
    icon: Ship,
    url: "/admin/ships/", 
    visibility: ["marketing"]
  },
  {
    title: "Users",
    icon: User,
    url: "/admin/users/", 
    visibility: ["marketing"]
  },

{
  title: "Reservations",
  icon: Mails,
  url: "/admin/reservations/", 
  visibility: ["marketing"]
}

  //   {
  //   title: "users",
  //   icon: User,
  //   children: [
  //     { title: "all", url: "/admin/users/", visibility: ["admin"], icon: User },
  //     { title: "create", url: "/marketing/users", visibility: ["admin"], icon: User },
     
  //   ],
  // },
 
  //controllo navitation link 
  //mark@prova.com prassword 12345678
 
 
]

    // {
    // title: "users",
    // icon: User,
    // children: [
    //   { title: "all", url: "/admin/users/", visibility: ["admin"], icon: User },
    //   { title: "create", url: "/marketing/users", visibility: ["admin"], icon: User },
    // ]}
 
  //controllo navigation link 
  //mark@prova.com prassword 12345678