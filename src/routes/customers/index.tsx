import { useState, useEffect } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { useAuth } from '@/integrations/auth/auth-provider'
import FilterDropdown from '@/components/filter-dropdown'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { LayoutGrid, LayoutList } from 'lucide-react'
import { DataTable } from '@/components/data-table'
import { columns, type Reservations } from './-components/columns'
import { useMutation, useSuspenseQuery } from '@tanstack/react-query'
import { ReservationCard } from '@/components/reservation-card'
import { filterReservationMutationOptions, reservationQueryOptions } from '@/service/reservation-service'

export const Route = createFileRoute('/customers/')({
  loader: ({ context }) => context.queryClient.ensureQueryData(reservationQueryOptions(context.auth.user)),
  component: RouteComponent,
  staticData: {
    bread: {
      title: "Reservations"
    } 
  }
})

export type ReservationFilters = {
  column_sort?: 'date_start' | 'date_end' | 'price' | null
  order?: 'asc' | 'desc'
}


function RouteComponent() {
  const [layout, setLayout] = useState<'list' | 'grid'>('list')
  const [statusFilter, setStatusFilter] = useState<string>('') // Solo frontend
  const [sortBy, setSortBy] = useState<'date_start' | 'date_end' | 'price' | null>(null)
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc')
  const [reservations, setReservations] = useState<Reservations[]>([])
  const { user } = useAuth()
  const { data: initialReservations } = useSuspenseQuery(reservationQueryOptions(user))
  useEffect(() => {
    if (initialReservations) setReservations(initialReservations)
    }, [initialReservations])
  const mutation = useMutation(filterReservationMutationOptions())
  // chiamata backend quando cambia sorting
  useEffect(() => {
    const payload: ReservationFilters = {
      column_sort: sortBy || undefined,
      order: sortOrder,
    }
    if (!sortBy) return
    mutation.mutate(
      { data: payload },
      {
        onSuccess: data => setReservations(data),
        onError: error => console.error('Errore fetching reservations:', error),
      }
    )
  }, [sortBy, sortOrder])
  //gestione filtro status
  const filteredReservations = statusFilter
  ? reservations.filter(r => r.status === statusFilter)
  : reservations
  
  function Layout(layout: string) {
    if (layout === "grid") {
      return (
        <div className="w-full px-8">
            <DataTable
              columns={columns} 
              data={filteredReservations}
            />
          </div>
      )
    } else {
      return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 bg-gradient-to-br from-slate-100 via-slate-200 to-slate-300 p-10 rounded-2xl shadow-inner transition-all duration-300 mx-8 mb-10">
          {filteredReservations?.map(reservation => (
            <ReservationCard key={reservation.id} reservation={reservation} />
          ))}
        </div>
      )
    }
  }
  return (
    <>
    
      {/* Filtri backend e layout toggle */}
      <div className="sm:flex flex-wrap justify-end items-center gap-4 p-8">
        <div className="w-full sm:w-auto bg-white shadow-sm rounded-xl">
          <FilterDropdown
            label="Status"
            field="status"
            options={['Active', 'Passed', 'Cancelled']}
            onFilter={(_field, value) => setStatusFilter(value)}
          />
        </div>
        <div className="w-full sm:w-auto bg-white shadow-sm rounded-xl">
          <FilterDropdown
            label="Sort by"
            field="sort"
            options={['Start Date', 'End Date', 'Price']}
            onFilter={(_field, value) => {
              if (value === 'Start Date') value = 'date_start'
              if (value === 'End Date') value = 'date_end'
              if (value === 'Price') value = 'price'
              if (!value) return
              setSortBy(value as 'date_start' | 'date_end' | 'price')
              // setSortOrder(sortOrder)
            }}
          />
        </div>
        <div className="w-full sm:w-auto bg-white shadow-sm rounded-xl">
          <FilterDropdown
            label="Order"
            field="order"
            options={['Lowest first', 'Highest first']}
            onFilter={(_field, value) => {
              if (value === 'Lowest first') value = 'asc'
              if (value === 'Highest first') value = 'desc'
              if (!value) return
              setSortOrder(value as 'asc' | 'desc')
            }}
          />
        </div>

        {/* Toggle layout */}
        <ToggleGroup
          variant="outline"
          type="single"
          onValueChange={value => value && setLayout(value as 'list' | 'grid')}
          className="rounded-xl border border-gray-300 bg-white shadow-sm dark:bg-gray-800 dark:border-gray-700 flex"
        >
          <ToggleGroupItem value="grid" className="px-3 py-2 cursor-pointer hover:bg-blue-50 dark:hover:bg-blue-900 transition-colors">
            <LayoutGrid />
          </ToggleGroupItem>
          <ToggleGroupItem value="list" className="px-3 py-2 cursor-pointer hover:bg-blue-50 dark:hover:bg-blue-900 transition-colors">
            <LayoutList />
          </ToggleGroupItem>
        </ToggleGroup>
      </div>
      {filteredReservations.length === 0 ? (
        <div className="w-full text-center py-20 text-gray-500 dark:text-gray-400 font-semibold text-lg">
          No results.
        </div>
      ) : Layout(layout)}
    </>
  )
}