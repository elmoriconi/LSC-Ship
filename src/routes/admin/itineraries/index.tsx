
import { queryClient } from '@/integrations/tanstack-query/root-provider'
import { itinerariesQueryOptions } from '@/service/itinerary-admin'
import { useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute, Link } from '@tanstack/react-router'
import { columnsItinerary } from '../-components/columnsItinerary'
import { DataTable } from '../-components/DataTable'
export const Route = createFileRoute('/admin/itineraries/')({
  loader: () => queryClient.ensureQueryData(itinerariesQueryOptions()),
  component: RouteComponent,
  pendingComponent : () => <div>Loading...</div>,
})




function RouteComponent() {
  const {data} = useSuspenseQuery(itinerariesQueryOptions()) //dati della tabella
  return (
     <div className="flex flex-col h-full w-full dark:bg-gray-900">
      <header className="p-6">
        <h1 className="text-3xl font-bold text-center text-blue-600">Admin Itineraries</h1>
      </header>

      <main className="flex-1 p-6 overflow-auto ">
        <div className="flex-1 w-full bg-white dark:bg-gray-950 rounded-2xl shadow-lg p-6">
             <DataTable columns={columnsItinerary} data={data} column_filter = 'name_itinerary' message_filter= 'Search by name'/>

                  </div>
                    <Link to="/admin/itineraries/create">
          <button className="mt-4 px-6 py-2 rounded-2xl bg-blue-600 text-white font-semibold shadow-md hover:bg-blue-700 transition-all">
           Crea un nuovo itinerario</button>
                    </Link>          
                  </main>
     </div>
  )
}

