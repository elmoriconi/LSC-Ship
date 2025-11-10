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

export type GeneralItinerary = {
  id: string;
  name_itinerary: string;
  is_enabled: boolean;
  created_at: string;
  updated_at: string;
};

export const columnsItinerary: ColumnDef<GeneralItinerary, any>[] = [
  {
    accessorKey: "name_itinerary",
    header: "Name",
    filterFn: "includesString",
  },
  {
    accessorKey: "created_at",
    header: "Created At",
    cell: ({ row }) => {
      if (!row.getValue("created_at")) return "";
      const date = Date.parse(row.getValue("created_at"));
      return <div>{new Intl.DateTimeFormat("it-IT", { dateStyle: "medium" }).format(date)}</div>;
    },
  },
  {
    accessorKey: "updated_at",
    header: "Updated At",
    cell: ({ row }) => {
      if (!row.getValue("updated_at")) return "";
      const date = Date.parse(row.getValue("updated_at"));
      return <div>{new Intl.DateTimeFormat("it-IT", { dateStyle: "medium" }).format(date)}</div>;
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
    cell: ({ row, column }) => {
      const id = row.original.id;
      const name = row.getValue<string>("name_itinerary");
      const [showCancelAlert, setShowCancelAlert] = useState(false);
      const handleDelete = column.columnDef.meta?.handleDelete;

      const onConfirmDelete = () => {
        if (!handleDelete) {
          console.error("handleDelete non è definito");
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
              to="/admin/itineraries/$itineraryId"
              params={{ itineraryId: id }}
              className="hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50 text-sm font-medium"
            >
              See Itinerary
            </Link>
          ),
        },
        {
          id: `${id}-update`,
          component: (
            <Link
              to="/admin/itineraries/update/$updateItineraryId"
              params={{ updateItineraryId: id }}
              className="hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50 text-sm font-medium"
            >
              Update Itinerary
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
              Delete Itinerary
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
