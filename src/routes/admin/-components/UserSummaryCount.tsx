import {Card, CardContent, CardFooter, CardHeader, CardTitle} from "@/components/ui/card"
import { User, Lock, ShoppingCart, Users } from "lucide-react"

type CountUsers = {
  count: number
  count_active: number
  count_inactive: number
  admin_total: number
  admin_active: number
  admin_inactive: number
  marketing_total: number
  marketing_active: number
  marketing_inactive: number
  customer_total: number
  customer_active: number
  customer_inactive: number
}

type Props = {
  data: CountUsers | undefined
  isLoading: boolean
  error: unknown
}

export function CardUserCount({ data, isLoading, error }: Props) {
  if (isLoading) return <div>Loading...</div>
  if (error) return <div>Error loading data</div>
  if (!data) return <div>No available data</div>
  const cards = [
    {
      title: "TOTAL USERS",
      icon: <Users size={28} strokeWidth={2} />,
      total: data.count,
      active: data.count_active,
      inactive: data.count_inactive,
    },
    {
      title: "ADMIN",
      icon: <Lock size={28} strokeWidth={2} />,
      total: data.admin_total,
      active: data.admin_active,
      inactive: data.admin_inactive,
    },
    {
      title: "MARKETING",
      icon: <ShoppingCart size={28} strokeWidth={2} />,
      total: data.marketing_total,
      active: data.marketing_active,
      inactive: data.marketing_inactive,
    },
    {
      title: "CLIENTS",
      icon: <User size={28} strokeWidth={2} />,
      total: data.customer_total,
      active: data.customer_active,
      inactive: data.customer_inactive,
    },
  ]
  return (
    <div className="p-6">
    <h1 className="text-3xl font-bold mb-8 text-blue-800 text-center">USERS OVERVIEW</h1>
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 p-6">
      {cards.map((c) => (
        <Card
          key={c.title}
          className="w-full relative overflow-hidden rounded-2xl shadow-lg backdrop-blur-lg 
          bg-gradient-to-br from-blue-800/90 to-cyan-400/90 text-white 
          transition-transform duration-300 ease-in-out hover:scale-[1.03] hover:shadow-2xl"
        >
          <CardHeader>
            <CardTitle>
              <div className="flex items-center gap-3 text-white drop-shadow-md">
                <h1 className="text-lg font-bold tracking-wide">{c.title}</h1>
                {c.icon}
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-6 text-center">
              <div className="hover:scale-105 transition-transform">
                <p className="text-sm uppercase opacity-80">Total</p>
                <h1 className="text-3xl font-extrabold">{c.total}</h1>
              </div>
              <div className="hover:scale-105 transition-transform">
                <p className="text-sm uppercase opacity-80">Active</p>
                <h1 className="text-3xl font-extrabold text-green-400">
                  {c.active}
                </h1>
              </div>
              <div className="hover:scale-105 transition-transform">
                <p className="text-sm uppercase opacity-80">Inactive</p>
                <h1 className="text-3xl font-extrabold text-red-300">
                  {c.inactive}
                </h1>
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex-col gap-2"></CardFooter>
        </Card>
      ))}
    </div>
  </div>
  )
}