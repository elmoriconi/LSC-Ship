import ActionsDropdown from "@/components/action-dropdown";
import { deleteCruiseMutationOptions } from "@/service/cruise-admin-service";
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

export type GeneralCruise = {
  id: string;
  name_cruise: string;
  status: "Active" | "Passed" | "Cancelled";
  is_enabled: boolean;
  date_start: string;
  date_end: string;
};

export const columnsCruise: ColumnDef<GeneralCruise, any>[] = [
  {
    accessorKey: "name_cruise",
    header: "Name",
    filterFn: 'includesString'
  },
  {
    accessorKey: "date_start",
    header: "Date Start",
    cell: ({ row }) => {
      const date_start = Date.parse(row.getValue("date_start"));
      return <div>{new Intl.DateTimeFormat("it-IT", { dateStyle: "medium" }).format(date_start)}</div>;
    },
  },
  {
    accessorKey: "date_end",
    header: "Date End",
    cell: ({ row }) => {
      const date_end = Date.parse(row.getValue("date_end"));
      return <div>{new Intl.DateTimeFormat("it-IT", { dateStyle: "medium" }).format(date_end)}</div>;
    },
  },
  {
    accessorKey: "is_enabled",
    header: "Status",
    meta: { filterVariant: 'select' },
    cell: ({ row }) => {
      const cruiseSt: boolean = row.getValue("is_enabled");
      if (!cruiseSt) return <div>Cancelled</div>;
      const dateEnd = new Date(Date.parse(row.getValue("date_end")));
      const now = new Date();
      return <div>{now < dateEnd ? "Active" : "Passed"}</div>;
    },
  },

  {
    accessorKey: "actions",
    header: "Info",
    cell: ({ row }) => {
      const id = row.original.id;
      const name = row.getValue<string>("name_cruise");
      const [showCancelAlert, setShowCancelAlert] = useState(false);
      const deleteMutation = useMutation(deleteCruiseMutationOptions());
      const isEnabled = row.getValue<boolean>("is_enabled");
      const dateEnd = new Date(Date.parse(row.getValue("date_end")));
      const now = new Date();
      const status = !isEnabled ? "Cancelled" : now < dateEnd ? "Active" : "Passed";
      
      const onConfirmDelete = () => {
        deleteMutation.mutate({ cruise_id: id }, {
          onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["cruises"], refetchType: "active"  });
            setShowCancelAlert(false);
          },
        });
      };
      const onCancel = () => setShowCancelAlert(false);
      const actions = [
        { id: `${id}-see`,
          component: (
            <Link to="/admin/cruises/$cruiseId" params={{ cruiseId: id }}
              className="hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50 text-sm font-medium">
                See Cruise
            </Link>
          ),
        },
        { id: `${id}-update`,
          component: (
            <Link to="/admin/cruises/update/$updateCruiseId" params={{ updateCruiseId: id }}
              className="hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50 text-sm font-medium">
                Update Cruise
            </Link>
          ),
        },
      ]
      if (status === "Active") {
        actions.push({id: `${id}-delete`,
          component: (
            <button type="button" onClick={() => setShowCancelAlert(true)}
              className="text-red-600 hover:bg-accent w-full hover:text-accent-foreground dark:hover:bg-accent/50 text-sm font-medium">
                Delete Cruise
            </button>
          ),
        })
      }
        
      return (
        <>
          <ActionsDropdown items={actions}
          />
          {showCancelAlert && (
            <DeactivateAlert
              message={`Are you sure you want to delete "${name}"?`}
              onCancel={onCancel}
              onConfirm={onConfirmDelete}
            />
          )}
        </>
      );
    },
  },
];