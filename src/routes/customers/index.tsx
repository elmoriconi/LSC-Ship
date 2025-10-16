import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { GenericBreadcrumb } from '@/components/generic-breadcrumbs'
import { useAuth } from '@/integrations/auth/auth-provider'
import { toast } from 'sonner'
import FilterDropdown from '@/components/filter-dropdown'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { LayoutGrid, LayoutList } from 'lucide-react'
import { DataTable } from '@/components/data-table'
import { useState } from 'react'
import { columns, type Reservations } from './-components/columns'
import { reservationQueryOptions } from '@/service/reservation-service'
import { useMutation, useSuspenseQuery } from '@tanstack/react-query'
import { ReservationCard } from '@/components/reservation-card'
import { useCart } from '@/integrations/cart/cart-provider'
import { CartDrawer } from '../_guestLayout/cruises/-components/cart-drawer'

function CustomerHeader() {
  const { logout } = useAuth()
  const navigate = useNavigate()
  const {clearCart} = useCart()
  const { mutate } = useMutation({
    mutationFn: logout,
    onSuccess: () => {
      localStorage.removeItem('cart_itemKey')
      clearCart()
      navigate({ to: "/" })
    },
    onError: () => {
      toast.error("Error while logging out")
    }
  })

  const handleLogout = async () => {
    mutate()
  }

  return (
    <div className="flex flex-col w-full min-h-screen dark:bg-slate-950">
      <nav className="flex items-center justify-between px-6 py-4 bg-slate-50 dark:bg-slate-900">
        <div>
          <GenericBreadcrumb
            items={[
              { label: "Homepage", href: "/" },
              { label: "Customers", isCurrent: true },
            ]}
          />
          <h6 className="text-sm font-bold capitalize text-[#344767] dark:text-white">Reservations List</h6>
        </div>
        <div className="flex items-center gap-2">
          <CartDrawer />
          <button
            className="rounded-xl bg-gradient-to-tl from-red-600 to-red-400 py-2 px-4 font-bold text-slate-900"
            onClick={handleLogout}>
              Logout
          </button>
        </div>
      </nav>
      <main className="flex-1 p-6 overflow-auto">
        <RouteComponent />
      </main>
    </div>
  )
}

export const Route = createFileRoute('/customers/')({
  loader: ({context}) => context.queryClient.ensureQueryData(reservationQueryOptions(context.auth.user)),
  component: CustomerHeader
})

function filterData<T>(filters: Partial<Record<keyof T, string>>, data: T[]) {
  const filterEntries = Object.entries(filters)
  if (!Array.isArray(data))
    return []
  return data.filter((item) => {
    return filterEntries.every(([key, value]) => {
      return value ? item[key as keyof T] === value : true
    })
  })
}

function RouteComponent() {
  const [layout, setLayout] = useState("list")
  const [filters, setFilters] = useState<{ [key: string]: string }>({})
  const handleFilter = (field: string, value: string) => {
    setFilters((prev) => ({ ...prev, [field]: value }))
  } 
  const { user } = useAuth()
  const {data: reservations} = useSuspenseQuery(reservationQueryOptions(user))
  const filteredReservations = filterData<Reservations>(filters, reservations)

  return (
    <>
      <div className="sm:flex justify-end mr-3 items-center mb-4">
        <div className="w-full max-w-full px-3 flex-0">
          <FilterDropdown label="Status" field="status" options={["Active", "Passed", "Cancelled"]} onFilter={handleFilter} />
        </div>
        <ToggleGroup variant={'outline'} onValueChange={(value) => {
          if (value)
            setLayout(value)
        }} type="single">
          <ToggleGroupItem value="grid"><LayoutGrid /></ToggleGroupItem>
          <ToggleGroupItem value="list"><LayoutList /></ToggleGroupItem>
        </ToggleGroup>
      </div>
      {layout == "grid" ? 
      ( <div className="w-full max-w-full px-3 flex-0">
        <div className="relative flex flex-col min-w-0 break-words bg-white border-0 dark:bg-gray-950 dark:shadow-soft-dark-xl shadow-soft-xl rounded-2xl bg-clip-border">
          <DataTable columns={columns} data={reservations} filters={filters} />
        </div>
      </div>)
      :
      (<div className="grid grid-cols-1 sm:grid-cols-3 bg-slate-200 p-10 rounded-3xl gap-6">
        {filteredReservations.map((reservation: Reservations) => <ReservationCard key={reservation.id} reservation={reservation} /> )}
      </div> )
      } 
    </>
  )
}

