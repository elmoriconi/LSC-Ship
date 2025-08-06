import { cruisesQueryOptions, deleteCruiseMutationOptions } from '@/service/cruise-admin-service'
import { createFileRoute, Link } from '@tanstack/react-router'
import { queryClient } from '@/integrations/tanstack-query/root-provider'

export const Route = createFileRoute('/admin/cruises/')({
  loader: () => queryClient.ensureQueryData(cruisesQueryOptions()),
  component: RouteComponent,
  pendingComponent : () => <div>Loading...</div>,
})


import { Query, useMutation, useSuspenseQuery } from '@tanstack/react-query'
import { DataTable } from '../-components/DataTable'
import { columnsCruise } from '../-components/columnsCruise'
import { useState } from 'react'

import { DeactivateAlert } from '../-components/DeactivateAlert'

function RouteComponent() {
  const {data} = useSuspenseQuery(cruisesQueryOptions()) //dati della tabella

  //per delete
  const [showCancelAlert, setShowCancelAlert] = useState(false)
  const [cruiseToDelete, setCruiseToDelete] = useState<{cruise_id: string} | null>(null)
  const deleteMutation = useMutation(deleteCruiseMutationOptions())

  // funzione chiamata quando clicco "Delete cruise"
  function onDeleteClick(cruise_id: string) {
    setCruiseToDelete({ cruise_id })
    setShowCancelAlert(true)
  }

  function onCancel() {
    setShowCancelAlert(false)
    setCruiseToDelete(null)
  }

  function onConfirmDelete() {
    if (!cruiseToDelete) return

    deleteMutation.mutate(cruiseToDelete, {
      onSuccess: () => {
        setShowCancelAlert(false)
        setCruiseToDelete(null)
        queryClient.invalidateQueries({queryKey:['cruises', cruiseToDelete]}) // ricarica la lista
        // 
      },
    })
  }








  return (
    <div>
      <h1>Admin Cruises</h1>
      <main className="flex-1 p-6 overflow-auto">
        <div className="w-full max-w-full px-3 flex-0">
          
                  <div className="relative flex flex-col min-w-0 break-words bg-white border-0 dark:bg-gray-950 dark:shadow-soft-dark-xl shadow-soft-xl rounded-2xl bg-clip-border">
                    <DataTable columns={columnsCruise(onDeleteClick)} data={data} column_filter = 'name_cruise' message_filter= 'Search by name'/>
                     {showCancelAlert && cruiseToDelete && (
        <DeactivateAlert
          message={`Sei sicuro di eliminare "${cruiseToDelete.cruise_id}"?`}
          onCancel={onCancel}
          onConfirm={onConfirmDelete}
        />
      )}
                  </div>
                    <Link to="/admin/cruises/create">
                      <button>Crea nuova Crociera</button>
                    </Link>
                   </div>
      </main>
     
    </div>
  )
}

