import ActionsDropdown from "@/components/action-dropdown"
import { SortingButton } from "@/components/sorting-button"
import { Button } from "@/components/ui/button"
import { deleteCruiseMutationOptions } from "@/service/cruise-admin-service"
import { useMutation } from "@tanstack/react-query"
import { Link } from "@tanstack/react-router"
import { type ColumnDef, type RowData } from "@tanstack/react-table"
import { useState } from "react"
import { queryClient } from '@/integrations/tanstack-query/root-provider'
import { DeactivateAlert } from "./DeactivateAlert"


declare module '@tanstack/react-table' {
  //allows us to define custom properties for our columns
  interface ColumnMeta<TData extends RowData, TValue> {
    filterVariant?: 'text' | 'range' | 'select'
  }
}
export type GeneralCruise = {
    id : string
    name_cruise: string
    status: "Active" | "Passed" | "Cancelled"
    price: number
    is_enabled : boolean
}

  
export const columnsCruise: ColumnDef<GeneralCruise>[] = [
  
  {
    accessorKey: "id",
    header: "Id",
  },
  {
    accessorKey: "name_cruise",
    header: "Name",
    filterFn: 'includesString',
    

  },

  {
    accessorKey: "date_start",
    header: ({ column }) => {
      return (
        <SortingButton label="Date start" column={column} />
      )
    },
    cell: ({ row }) => {
      const date_start = Date.parse(row.getValue("date_start"))
      const formatted = new Intl.DateTimeFormat("it-IT", {
        dateStyle: "medium",
      }).format(date_start)
 
      return <div>{formatted}</div>
    },
  },
  {
    accessorKey: "date_end",
    header: "Ends on",
    cell: ({ row }) => {
      const date_end = Date.parse(row.getValue("date_end"))
      const formatted = new Intl.DateTimeFormat("it-IT", {
        dateStyle: "medium",
      }).format(date_end)
  
      return <div>{formatted}</div>
    },
  },
{
    accessorKey: "is_enabled",
    header: ({ column }) => {
      return (
        <SortingButton label="Status" column={column} />
      )
    },
    cell: ({ row }) => {
      const cruiseSt : boolean= row.getValue("is_enabled")
      
      if (cruiseSt!== true  ) {
        return <div>Cancelled</div>
      } else {
        const date_start =  Date.parse(row.getValue("date_end"))
        const formattedDateStart = new Date(date_start)
        const now = new Date(); 
        if (now < formattedDateStart) {
          return <div>Active</div>
        }
        else {
          return <div>Passed</div>
        }
      }
      
    },
    meta: {
      filterVariant: 'select',
      
    },
  },
  {
    accessorKey: "price",
    header: "Price",
    cell: ({ row }) => {
      const price = parseFloat(row.getValue("price"))
      const formatted = new Intl.NumberFormat("it-IT", {
        style: "currency",
        currency: "EUR",
      }).format(price)
 
      return <div>{formatted}</div>
    },
  },

  {
    accessorKey: "actions",
    header: "Info",
    cell: ({ row }) => {
      const id = row.getValue<string>("id");
      const name = row.getValue<string>("name_cruise");
      const [showCancelAlert, setShowCancelAlert] = useState(false);

      const deleteMutation = useMutation(deleteCruiseMutationOptions());

      const onConfirmDelete = () => {
        deleteMutation.mutate(
          { cruise_id: id },
          {
            onSuccess: () => {
              setShowCancelAlert(false);
             
              queryClient.invalidateQueries({ queryKey: ["cruises"] });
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
        {id: `${id}-see`,component: (<Button variant="ghost"><Link to="/admin/cruises/$cruiseId" params={{ cruiseId: id }}>See Cruise</Link></Button>),},
        {id: `${id}-update`,component: (<Button variant="ghost"><Link to="/admin/cruises/update/$updateCruiseId"params={{ updateCruiseId: id }}>Update Cruise</Link></Button>),},
        {id: `${id}-delete`,
          component: (
            <Button
              variant="ghost"
              onClick={() => {
                
                setShowCancelAlert(true);
              }}
            >
              Delete Cruise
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
