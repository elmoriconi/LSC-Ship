import { createFileRoute } from '@tanstack/react-router'
import { useAuth } from '@/integrations/auth/auth-provider'
import FilterDropdown from '@/components/filter-dropdown'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { LayoutGrid, LayoutList } from 'lucide-react'
import { DataTable } from '@/components/data-table'
import { useState } from 'react'
import { columns, type Reservations } from './-components/columns'
import { reservationQueryOptions } from '@/service/reservation-service'
import {  useSuspenseQuery } from '@tanstack/react-query'
import { ReservationCard } from '@/components/reservation-card'

export const Route = createFileRoute('/customers/')({
  loader: ({context}) => context.queryClient.ensureQueryData(reservationQueryOptions(context.auth.user)),
  component: RouteComponent,
  staticData: {
    bread: {
      title: "Reservations"
    } 
  }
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
      <div className="sm:flex justify-end items-center mb-6 gap-4 px-3">
        {/* Filter dropdown */}
        <div className="w-full sm:w-auto">
          <FilterDropdown 
            label="Status" 
            field="status" 
            options={["Active", "Passed", "Cancelled"]} 
            onFilter={handleFilter} 
          />
        </div>
        {/* Layout toggle */}
        <ToggleGroup 
          variant="outline" 
          type="single" 
          onValueChange={(value) => value && setLayout(value)}
          className="rounded-xl border border-gray-300 bg-white shadow-sm dark:bg-gray-800 dark:border-gray-700 flex"
        >
          <ToggleGroupItem value="grid" className="px-3 py-2 hover:bg-blue-50 dark:hover:bg-blue-900 transition-colors">
            <LayoutGrid />
          </ToggleGroupItem>
          <ToggleGroupItem value="list" className="px-3 py-2 hover:bg-blue-50 dark:hover:bg-blue-900 transition-colors">
            <LayoutList />
          </ToggleGroupItem>
        </ToggleGroup>
      </div>
      {/* Layout display */}
      {filteredReservations.length === 0 ? (
        <div className="w-full text-center py-20 text-gray-500 dark:text-gray-400 font-semibold text-lg">
          No results.
        </div>
      ) : layout === "grid" ? (
        <div className="w-full px-3">
          <div>
            <DataTable 
              columns={columns} 
              data={filteredReservations} 
              filters={filters} 
            />
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 bg-gradient-to-br from-slate-100 via-slate-200 to-slate-300 p-10 rounded-3xl shadow-inner transition-all duration-300 mx-3">
          {filteredReservations.map((reservation: Reservations) => (
            <ReservationCard 
              key={reservation.id} 
              reservation={reservation} 
            />
          ))} 
        </div>
      )}
    </>
  )
}

