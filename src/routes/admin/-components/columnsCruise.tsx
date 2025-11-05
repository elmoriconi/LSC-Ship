import ActionsDropdown from "@/components/action-dropdown";
import { Button } from "@/components/ui/button";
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
// https://overview.tremor.so/workflow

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

      const onConfirmDelete = () => {
        deleteMutation.mutate({ cruise_id: id }, {
          onSuccess: () => {
            setShowCancelAlert(false);
            queryClient.invalidateQueries({ queryKey: ["cruises"] });
          },
        });
      };
      const onCancel = () => setShowCancelAlert(false);

      return (
        <>
          <ActionsDropdown
            items={[
              {
                id: `${id}-see`,
                component: (<Button variant="ghost"><Link to="/admin/cruises/$cruiseId" params={{ cruiseId: id }}>See Cruise</Link></Button>),
              },
              {
                id: `${id}-update`,
                component: (<Button variant="ghost"><Link to="/admin/cruises/update/$updateCruiseId" params={{ updateCruiseId: id }}>Update Cruise</Link></Button>),
              },
              {
                id: `${id}-delete`,
                component: (<Button variant="ghost" onClick={() => setShowCancelAlert(true)}>Delete Cruise</Button>),
              },
            ]}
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
