import ActionsDropdown from "@/components/action-dropdown"
import { deleteShipMutationOptions } from "@/service/ship-admin"
import { useMutation } from "@tanstack/react-query"
import { Link } from "@tanstack/react-router"
import { type ColumnDef, type RowData } from "@tanstack/react-table"
import { useState } from "react"
import { queryClient } from '@/integrations/tanstack-query/root-provider'
import { DeactivateAlert } from "./DeactivateAlert"

declare module '@tanstack/react-table' {
  interface ColumnMeta<TData extends RowData, TValue> {
    filterVariant?: 'text' | 'range' | 'select';
  }
}

export type GeneralShip = {
  id: string;
  name_ship: string;
  gradoconf: 1 | 2 | 3 | 4 | 5;
  is_enabled: boolean;
}

export const columnsShip: ColumnDef<GeneralShip, any>[] = [
  {
    accessorKey: "name_ship",
    header: "Name",
    filterFn: "includesString",
  },
  {
    accessorKey: "gradoconf",
    header: "Comfort",
    meta: { filterVariant: "select" },
    cell: ({ row }) => {
      const grado = row.getValue<1 | 2 | 3 | 4 | 5>("gradoconf");
      return <div>{grado}</div>;
    },
  },
  {
    accessorKey: "is_enabled",
    header: "Status",
    meta: { filterVariant: "select" },
    cell: ({ row }) => {
      const enabled: boolean = row.getValue("is_enabled");
      return <div>{enabled ? "Active" : "Inactive"}</div>;
    },
  },
  {
    accessorKey: "actions",
    header: "Info",
    cell: ({ row }) => {
      const id = row.original.id;
      const name = row.getValue<string>("name_ship");
      const [showCancelAlert, setShowCancelAlert] = useState(false);
      const deleteMutation = useMutation(deleteShipMutationOptions());
      const status = !row.getValue<boolean>("is_enabled") ? "Inactive" : "Active"

      const onConfirmDelete = () => {
        deleteMutation.mutate(
          { ship_id: id },
          {onSuccess: () => {
            setShowCancelAlert(false);
            queryClient.invalidateQueries({ queryKey: ["ships"] });
            },
          }
        );
      }

      const actions = [
        { id: `${id}-see`,
          component: (
              <Link to="/admin/ships/$shipId" params={{ shipId: id }}
                className="hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50 text-sm font-medium">
                See Ship
              </Link>
          ),
        },
        { id: `${id}-update`,
          component: (
              <Link to="/admin/ships/update/$updateShipId" params={{ updateShipId: id }}
                className="hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50 text-sm font-medium">
                Update Ship
              </Link>
          ),
        },
      ]
      if (status === "Active") {
        actions.push({ id: `${id}-delete`,
          component: (
            <button type="button" 
              onClick={() => setShowCancelAlert(true)}
              className="text-red-600 hover:bg-accent w-full hover:text-accent-foreground dark:hover:bg-accent/50 text-sm font-medium">
              Delete Ship
            </button>
          ),
        })
      }

      return (
        <>
          <ActionsDropdown items={actions} />
          {showCancelAlert && (
            <DeactivateAlert
              message={`Are you sure you want to delete "${name}"?`}
              onCancel={() => setShowCancelAlert(false)}
              onConfirm={onConfirmDelete}
            />
          )}
        </>
      );
    },
  },
];
