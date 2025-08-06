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
import { queryClient } from '@/integrations/tanstack-query/root-provider'
import { useSuspenseQuery } from '@tanstack/react-query'
import { ReservationCard } from '@/components/reservation-card'

function CustomerHeader() {

  const {logout} = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    const response = await logout()
    if (response) {
      navigate({
        to: "/"
      })
    } else {
      toast.error("Error while logout")
    }
  }
  
  return (
    <div className='absolute top-0 left-0 w-screen h-screen m-0 font-sans antialiased font-normal text-left leading-default text-base dark:bg-slate-950 bg-gray-100'>
      <aside id="sidenav-main" className='fixed inset-y-0 left-0 flex-wrap items-center justify-between block w-full p-0 my-4 overflow-y-auto transition-all duration-200 -translate-x-full bg-white border-0 shadow-none dark:bg-gray-950 ease-soft-in-out z-990 max-w-64 dark: xl:ml-4 rounded-2xl xl:translate-x-0 xl:bg-transparent'>
        <p className='text-xl'>Sidebar</p>
      </aside>
      <main className='relative h-full max-h-screen transition-all duration-200 ease-soft-in-out xl:ml-68 rounded-xl'>
        <nav className='relative flex flex-wrap items-center justify-between px-0 py-2 mx-6 mt-6 transition-all shadow-none duration-250 ease-soft-in rounded-2xl lg:flex-nowrap lg:justify-start'>
          <div className='flex items-center justify-between w-full px-4 py-1 mx-auto flex-wrap-inherit'>
            <nav>
              <GenericBreadcrumb
                items={[
                  { label: "Home", href: "/" },
                  { label: "Customers", isCurrent: true },
                ]}
              />
              <h6 className='mb-0 font-bold capitalize dark:text-white text-sm'>Reservations List</h6>
            </nav>
            <div className='flex items-center mt-2 grow sm:mt-0 sm:mr-6 md:mr-0 lg:flex lg:basis-auto justify-end'>
              <button className='rounded-xl bg-gradient-to-tl from-red-700 to-red-500 py-2 px-4 -mr-1 font-bold text-slate-900' onClick={handleLogout} type='button'>Logout</button> 
            </div>
          </div>
        </nav>
        <div className='w-full p-6 mx-auto'>      
            <div className="overflow-x-auto">
              <RouteComponent />
            </div>
        </div>
      </main>
    </div>
  )
}

export const Route = createFileRoute('/customers/')({
  loader: () => queryClient.ensureQueryData(reservationQueryOptions()),
  component: CustomerHeader
})

function filterData<T>(filters: Partial<Record<keyof T, string>>, data: T[]) {
  const filterEntries = Object.entries(filters)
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

  const {data: reservations} = useSuspenseQuery(reservationQueryOptions())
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
      (<div className="grid grid-cols-1 sm:grid-cols-2 bg-slate-200 p-10 rounded-3xl gap-6">
        {filteredReservations.map((reservation: Reservations) => <ReservationCard key={reservation.id} reservation={reservation} /> )}
      </div> )
      } 
      </>
  )
}

