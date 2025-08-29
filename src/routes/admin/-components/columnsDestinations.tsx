import ActionsDropdown from "@/components/action-dropdown"
import { Button } from "@/components/ui/button"
import { useMutation } from "@tanstack/react-query"
import { Link } from "@tanstack/react-router"
import { type ColumnDef, type RowData } from "@tanstack/react-table"
import { useState } from "react"
import { queryClient } from '@/integrations/tanstack-query/root-provider'
import { DeactivateAlert } from "./DeactivateAlert"
import { deleteDestinationMutationOptions } from "@/service/destination-admin"
import { SortingButton } from "@/components/sorting-button"


declare module '@tanstack/react-table' {
  //allows us to define custom properties for our columns
  interface ColumnMeta<TData extends RowData, TValue> {
    filterVariant?: 'text' | 'range' | 'select'
  }
}
export type GeneralDestination = {
    id : string
    name_destination: string
    status: "Active" | "Passed" | "Cancelled"
    continent : string
    is_enabled : boolean
}

  
export const columnsDestination: ColumnDef<GeneralDestination>[] = [
  
  {
    accessorKey: "id",
    header: "Id",
  },
  {
    accessorKey: "name_destination",
    header: "Name",
    filterFn: 'includesString',

  },

  {
    accessorKey: "continent",
    header: ({ column }) => {
          return (
            <SortingButton label="Continent" column={column} />
          )
        },
    filterFn: 'includesString',
  },



  {
    accessorKey: "actions",
    header: "Info",
    cell: ({ row }) => {
      const id = row.getValue<string>("id");
      const name = row.getValue<string>("name_destination");
      const [showCancelAlert, setShowCancelAlert] = useState(false);

      const deleteMutation = useMutation(deleteDestinationMutationOptions());

      const onConfirmDelete = () => {
        deleteMutation.mutate(
          { destination_id: id },
          {
            onSuccess: () => {
              setShowCancelAlert(false);
             
              queryClient.invalidateQueries({ queryKey: ["destinations"] });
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
        {id: `${id}-see`,component: (<Button variant="ghost"><Link to="/admin/destinations/$destinationId" params={{destinationId : id }}>See Destination</Link></Button>),},
        {id: `${id}-update`,component: (<Button variant="ghost"><Link to="/admin/destinations/update/$updateDestinationId"params={{ updateDestinationId: id }}>Update Destination</Link></Button>),},
        {id: `${id}-delete`,
          component: (
            <Button
              variant="ghost"
              onClick={() => {
                
                setShowCancelAlert(true);
              }}
            >
              Delete Destination
            </Button>
          ),
        },
      ]}
    />

    {showCancelAlert &&(
      <DeactivateAlert 
        message={`Sei sicuro di eliminare "${name}"?`}
        onCancel={onCancel}
        onConfirm={onConfirmDelete}
      />
    )}
    </>
  );

  },
}
]
