import ActionsDropdown from "@/components/action-dropdown";
import { Link } from "@tanstack/react-router";
import { type ColumnDef, type RowData } from "@tanstack/react-table";
import { useState } from "react";
import { DeactivateAlert } from "./DeactivateAlert";

declare module '@tanstack/react-table' {
  interface ColumnMeta<TData extends RowData, TValue> {
    filterVariant?: 'text' | 'range' | 'select';
    handleDelete?: (id: string) => void; // delete centralizzato
  }
}

export type GeneralShip = {
  id: string;
  name_ship: string;
  gradoconf: 1 | 2 | 3 | 4 | 5;
  is_enabled: boolean;
};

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
    cell: ({ row }) => <div>{row.getValue<1 | 2 | 3 | 4 | 5>("gradoconf")}</div>,
  },
  {
    accessorKey: "is_enabled",
    header: "Status",
    meta: { filterVariant: "select" },
    cell: ({ row }) => <div>{row.getValue<boolean>("is_enabled") ? "Active" : "Inactive"}</div>,
  },
  {
    accessorKey: "actions",
    header: "Info",
    cell: ({ row, column }) => {
      const id = row.original.id;
      const name = row.getValue<string>("name_ship");
      const [showCancelAlert, setShowCancelAlert] = useState(false);

      // Recupera handleDelete dal meta della colonna
      const handleDelete = column.columnDef.meta?.handleDelete;

      const onConfirmDelete = () => {
        if (!handleDelete) {
          console.error("handleDelete non definito");
          return;
        }
        handleDelete(id);
        setShowCancelAlert(false);
      };

      const status = row.getValue<boolean>("is_enabled") ? "Active" : "Inactive";

      const actions = [
        {
          id: `${id}-see`,
          component: (
            <Link
              to="/admin/ships/$shipId"
              params={{ shipId: id }}
              className="hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50 text-sm font-medium"
            >
              See Ship
            </Link>
          ),
        },
        {
          id: `${id}-update`,
          component: (
            <Link
              to="/admin/ships/update/$updateShipId"
              params={{ updateShipId: id }}
              className="hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50 text-sm font-medium"
            >
              Update Ship
            </Link>
          ),
        },
      ];

      if (status === "Active") {
        actions.push({
          id: `${id}-delete`,
          component: (
            <button
              type="button"
              onClick={() => setShowCancelAlert(true)}
              className="text-red-600 hover:bg-accent w-full hover:text-accent-foreground dark:hover:bg-accent/50 text-sm font-medium"
            >
              Delete Ship
            </button>
          ),
        });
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
