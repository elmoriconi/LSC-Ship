import { cruisesQueryOptions} from '@/service/cruise-admin-service'
import { createFileRoute, Link } from '@tanstack/react-router'
import { queryClient } from '@/integrations/tanstack-query/root-provider'

export const Route = createFileRoute('/admin/cruises/')({
  loader: () => queryClient.ensureQueryData(cruisesQueryOptions()),
  component: RouteComponent,
  pendingComponent : () => <div>Loading...</div>,
})


import { useSuspenseQuery } from '@tanstack/react-query'
import { DataTable } from '../-components/DataTable'
import { columnsCruise } from '../-components/columnsCruise'

function RouteComponent() {
  const {data} = useSuspenseQuery(cruisesQueryOptions()) //dati della tabella

  return (
     <div className="flex flex-col h-full w-full dark:bg-gray-900">
      <header className="p-6">
        <h1 className="text-3xl font-bold text-center text-blue-600">Admin Cruises</h1>
      </header>

      <main className="flex-1 p-6 overflow-auto ">
        <div className="flex-1 w-full bg-white dark:bg-gray-950 rounded-2xl shadow-lg p-6">
             <DataTable columns={columnsCruise} data={data} column_filter = 'name_cruise' message_filter= 'Search by name'/>

                  </div>
                    <Link to="/admin/cruises/create">
                       <button className="mt-4 px-6 py-2 rounded-2xl bg-blue-600 text-white font-semibold shadow-md hover:bg-blue-700 transition-all">Crea nuova Crociera</button>
                    </Link>          
                  </main>
     </div>
  )
}

