import ActionsDropdown from "@/components/action-dropdown"
import { Button } from "@/components/ui/button"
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
    header: "Name Ship",
    filterFn: "includesString",
  },
  {
    accessorKey: "gradoconf",
    header: "Grado Conf.",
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
      return <div>{enabled ? "Active" : "Cancelled"}</div>;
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

      const onConfirmDelete = () => {
        deleteMutation.mutate(
          { ship_id: id },
          {
            onSuccess: () => {
              setShowCancelAlert(false);
              queryClient.invalidateQueries({ queryKey: ["ships"] });
            },
          }
        );
      }

      const onCancel = () => setShowCancelAlert(false);

      return (
        <>
          <ActionsDropdown
            items={[
              {
                id: `${id}-see`,
                component: (
                  <Button variant="ghost">
                    <Link to="/admin/ships/$shipId" params={{ shipId: id }}>
                      See Ship
                    </Link>
                  </Button>
                ),
              },
              {
                id: `${id}-update`,
                component: (
                  <Button variant="ghost">
                    <Link to="/admin/ships/update/$updateShipId" params={{ updateShipId: id }}>
                      Update Ship
                    </Link>
                  </Button>
                ),
              },
              {
                id: `${id}-delete`,
                component: (
                  <Button variant="ghost" onClick={() => setShowCancelAlert(true)}>
                    Delete Ship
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
];
