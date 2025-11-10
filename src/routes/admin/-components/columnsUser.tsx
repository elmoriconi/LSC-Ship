import ActionsDropdown from "@/components/action-dropdown";
import { type ColumnDef, type RowData } from "@tanstack/react-table";
import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { DeactivateAlert } from "./DeactivateAlert";

declare module '@tanstack/react-table' {
  interface ColumnMeta<TData extends RowData, TValue> {
    filterVariant?: 'text' | 'range' | 'select';
    handleDelete?: (id: string) => void; // delete centralizzato
  }
}

export type GeneralUser = {
  id: string;
  email: string;
  password?: string;
  type_user: "admin" | "marketing" | "customer";
  is_enabled: boolean;
};

export const columnsUser: ColumnDef<GeneralUser, any>[] = [
  {
    accessorKey: "email",
    header: "Email",
    filterFn: "includesString",
  },
  {
    accessorKey: "type_user",
    header: "Type",
  },
  {
    accessorKey: "is_enabled",
    header: "Status",
    cell: ({ row }) => {
      const enabledRaw = row.getValue("is_enabled");
      const enabled = Boolean(enabledRaw === true || enabledRaw === "true" || enabledRaw === 1);
      return <div>{enabled ? "Active" : "Inactive"}</div>;
    },
  },
  {
    accessorKey: "actions",
    header: "Info",
    cell: ({ row, column }) => {
      const id = row.original.id;
      const name = row.getValue<string>("email");
      const type = row.getValue<string>("type_user");
      const [showCancelAlert, setShowCancelAlert] = useState(false);
      const status = row.getValue<boolean>("is_enabled") ? "Active" : "Inactive";

      // Recupera handleDelete dal meta della colonna
      const handleDelete = column.columnDef.meta?.handleDelete;

      const onConfirmDelete = () => {
        if (!handleDelete) return;
        handleDelete(id);
        setShowCancelAlert(false);
      };

      const actions = [];

      if (type === "customer") {
        actions.push({
          id: `${id}-see`,
          component: (
            <Link to="/admin/users/customer/$customerId" params={{ customerId: id }}
              className="hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50 text-sm font-medium">
              See Customer
            </Link>
          ),
        });
        if (status === "Active") {
          actions.push({
            id: `${id}-delete`,
            component: (
              <button type="button" onClick={() => setShowCancelAlert(true)}
                className="text-red-600 hover:bg-accent w-full hover:text-accent-foreground dark:hover:bg-accent/50 text-sm font-medium">
                Delete Customer
              </button>
            ),
          });
        }
      } else {
        actions.push({
          id: `${id}-see`,
          component: (
            <Link to="/admin/users/$userId" params={{ userId: id }}
              className="hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50 text-sm font-medium">
              See User
            </Link>
          ),
        });
        actions.push({
          id: `${id}-update`,
          component: (
            <Link to="/admin/users/update/$updateUserId" params={{ updateUserId: id }}
              className="hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50 text-sm font-medium">
              Update User
            </Link>
          ),
        });
        if (status === "Active") {
          actions.push({
            id: `${id}-delete`,
            component: (
              <button type="button" onClick={() => setShowCancelAlert(true)}
                className="text-red-600 hover:bg-accent w-full hover:text-accent-foreground dark:hover:bg-accent/50 text-sm font-medium">
                Delete User
              </button>
            ),
          });
        }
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
