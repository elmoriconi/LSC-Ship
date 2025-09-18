import ActionsDropdown from "@/components/action-dropdown"
import { Button } from "@/components/ui/button"
import { deleteItineraryMutationOptions } from "@/service/itinerary-admin"
import { useMutation } from "@tanstack/react-query"
import { Link } from "@tanstack/react-router"
import { type ColumnDef, type RowData } from "@tanstack/react-table"
import { useState } from "react"
import { queryClient } from "@/integrations/tanstack-query/root-provider"
import { DeactivateAlert } from "./DeactivateAlert"

declare module '@tanstack/react-table' {
  interface ColumnMeta<TData extends RowData, TValue> {
    filterVariant?: 'text' | 'range' | 'select';
  }
}

export type GeneralItinerary = {
  id: string
  name_itinerary: string
  is_enabled: boolean
  created_at: string
  updated_at: string
}

export const columnsItinerary: ColumnDef<GeneralItinerary, any>[] = [
  {
    accessorKey: "name_itinerary",
    header: "Name Itinerary",
    filterFn: "includesString",
  },
  {
    accessorKey: "created_at",
    header: "Created At",
    cell: ({ row }) => {
        if (!row.getValue("created_at")) { return "" }
      const date = Date.parse(row.getValue("created_at"))
      return (
        <div>{new Intl.DateTimeFormat("it-IT", { dateStyle: "medium" }).format(date)}</div>
      )
    },
  },
  {
    accessorKey: "updated_at",
    header: "Updated At",
    cell: ({ row }) => {
      if (!row.getValue("updated_at")) { return "" }
      const date = Date.parse(row.getValue("updated_at"))
      return (
        <div>{new Intl.DateTimeFormat("it-IT", { dateStyle: "medium" }).format(date)}</div>
      )
    },
  },
  {
    accessorKey: "is_enabled",
    header: "Status",
    meta: { filterVariant: "select" },
    cell: ({ row }) => {
      const enabled: boolean = row.getValue("is_enabled")
      return <div>{enabled ? "Active" : "Cancelled"}</div>
    },
  },
  {
    accessorKey: "actions",
    header: "Info",
    cell: ({ row }) => {
      const id = row.original.id
      const name = row.getValue<string>("name_itinerary")
      const [showCancelAlert, setShowCancelAlert] = useState(false)
      const deleteMutation = useMutation(deleteItineraryMutationOptions())

      const onConfirmDelete = () => {
        deleteMutation.mutate(
          { itinerary_id: id },
          {
            onSuccess: () => {
              setShowCancelAlert(false)
              queryClient.invalidateQueries({ queryKey: ["itineraries"] })
            },
          }
        )
      }

      const onCancel = () => setShowCancelAlert(false)

      return (
        <>
          <ActionsDropdown
            items={[
              {
                id: `${id}-see`,
                component: (
                  <Button variant="ghost">
                    <Link to="/admin/itineraries/$itineraryId"params={{ itineraryId: id }}>
                      See Itinerary
                    </Link>
                  </Button>
                ),
              },
              {
                id: `${id}-update`,
                component: (
                  <Button variant="ghost">
                    <Link to="/admin/itineraries/update/$updateItineraryId"params={{ updateItineraryId: id }}>
                      Update Itinerary
                    </Link>
                  </Button>
                ),
              },
              {
                id: `${id}-delete`,
                component: (
                  <Button variant="ghost"onClick={() => setShowCancelAlert(true)}>
                    Delete Itinerary
                  </Button>
                ),
              },
            ]}
          />
          {showCancelAlert && (
            <DeactivateAlert
              message={`Sei sicuro di eliminare "${name}"?`}
              onCancel={onCancel}
              onConfirm={onConfirmDelete}/>
          )}
        </>
      )
    },
  },
]
