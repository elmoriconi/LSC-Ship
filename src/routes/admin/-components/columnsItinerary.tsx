import ActionsDropdown from "@/components/action-dropdown"
import { Button } from "@/components/ui/button"
import { useMutation } from "@tanstack/react-query"
import { Link } from "@tanstack/react-router"
import { type ColumnDef, type RowData } from "@tanstack/react-table"
import { useState } from "react"
import { queryClient } from '@/integrations/tanstack-query/root-provider'
import { DeactivateAlert } from "./DeactivateAlert"
import { deleteItineraryMutationOptions } from "@/service/itinerary-admin"


declare module '@tanstack/react-table' {
  //allows us to define custom properties for our columns
  interface ColumnMeta<TData extends RowData, TValue> {
    filterVariant?: 'text' | 'range' | 'select'
  }
}

export type GeneralItinerary = {
  id: string
  name_itinerary: string
  is_enabled: boolean
}

export const columnsItinerary: ColumnDef<GeneralItinerary>[] = [
  {
    accessorKey: "id",
    header: "Id",
  },
  {
    accessorKey: "name_itinerary",
    header: "name_itinerary",
    filterFn: 'includesString',
  },
  {
    accessorKey: "actions",
    header: "Info",
    cell: ({ row }) => {
      const id = row.getValue<string>("id");
      const name = row.getValue<string>("name_itinerary");
      const [showCancelAlert, setShowCancelAlert] = useState(false);

      const deleteMutation = useMutation(deleteItineraryMutationOptions());

      const onConfirmDelete = () => {
        deleteMutation.mutate(
          { itinerary_id: id },
          {
            onSuccess: () => {
              setShowCancelAlert(false);
              queryClient.invalidateQueries({ queryKey: ["itineraries"] });
            },
          }
        );
      };

      const onCancel = () => {
        setShowCancelAlert(false);
      };

      return (
        <>
          <ActionsDropdown
            items={[
              {
                id: `${id}-see`,
                component: (
                  <Button variant="ghost">
                    <Link
                      to="/admin/itineraries/$itineraryId"
                      params={{ itineraryId: id }}
                    >
                      See Itinerary
                    </Link>
                  </Button>
                ),
              },
              {
                id: `${id}-update`,
                component: (
                  <Button variant="ghost">
                    <Link
                      to="/admin/itineraries/update/$updateItineraryId"
                      params={{ updateItineraryId: id }}
                    >
                      Update Itinerary
                    </Link>
                  </Button>
                ),
              },
              {
                id: `${id}-delete`,
                component: (
                  <Button
                    variant="ghost"
                    onClick={() => {
                      setShowCancelAlert(true);
                    }}
                  >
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
              onConfirm={onConfirmDelete}
            />
          )}
        </>
      );
    },
  },
]
