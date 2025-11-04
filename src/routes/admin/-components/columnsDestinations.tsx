import ActionsDropdown from "@/components/action-dropdown";
import { deleteDestinationMutationOptions } from "@/service/destination-admin";
import { useMutation } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { type ColumnDef, type RowData } from "@tanstack/react-table";
import { useState } from "react";
import { queryClient } from "@/integrations/tanstack-query/root-provider";
import { DeactivateAlert } from "./DeactivateAlert";

declare module '@tanstack/react-table' {
  interface ColumnMeta<TData extends RowData, TValue> {
    filterVariant?: 'text' | 'range' | 'select';
  }
}

export type GeneralDestination = {
  id: string;
  name_destination: string;
  status: "Active" | "Passed" | "Cancelled";
  continent: string;
  is_enabled: boolean;
};

export const columnsDestination: ColumnDef<GeneralDestination, any>[] = [
  {
    accessorKey: "name_destination",
    header: "Name",
    filterFn: "includesString",
  },
  {
    accessorKey: "continent",
    header: "Continent",
    filterFn: "includesString",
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
      const name = row.getValue<string>("name_destination");
      const [showCancelAlert, setShowCancelAlert] = useState(false);
      const deleteMutation = useMutation(deleteDestinationMutationOptions());
      const status = !row.getValue<boolean>("is_enabled") ? "Inactive" : "Active"

      const onConfirmDelete = () => {
        deleteMutation.mutate(
          { destination_id: id },
          {onSuccess: () => {
            setShowCancelAlert(false);
            queryClient.refetchQueries({ queryKey: ["destinations"] })}
          }
        );
      };

      const actions = [
        { id: `${id}-see`,
          component: (
              <Link
                to="/admin/destinations/$destinationId"
                params={{ destinationId: id }}
                className="hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50 text-sm font-medium"
              >
                See Destination
              </Link>
          ),
        },
        { id: `${id}-update`,
          component: (
              <Link
                to="/admin/destinations/update/$updateDestinationId"
                params={{ updateDestinationId: id }}
                className="hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50 text-sm font-medium"
              >
                Update Destination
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
              Delete Destination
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