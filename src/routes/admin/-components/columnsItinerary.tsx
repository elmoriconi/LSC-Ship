import ActionsDropdown from "@/components/action-dropdown";
import { Link } from "@tanstack/react-router";
import { type ColumnDef, type Row } from "@tanstack/react-table";
import { useState } from "react";
import { DeactivateAlert } from "./DeactivateAlert";
import { parseStringToDate } from "@/lib/utils";

declare module '@tanstack/react-table' {
  interface ColumnMeta<TData, TValue> {
    filterVariant?: 'text' | 'range' | 'select';
    handleDelete?: (id: string) => void;
  }
}

export type GeneralItinerary = {
  id: string;
  name_itinerary: string;
  is_enabled: boolean;
  created_at: string;
  updated_at: string;
};

function ItineraryActionsCell({ row, column }: { row: Row<GeneralItinerary>; column: any }) {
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

  const isEnabled = row.getValue<boolean>("is_enabled");
  const status = isEnabled ? "Active" : "Inactive";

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
          message={`Are you sure you want to delete ${name}?`}
          onCancel={() => setShowCancelAlert(false)}
          onConfirm={onConfirmDelete}
        />
      )}
    </>
  );
}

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
      const value = row.getValue<string>("created_at");
      return value ? <div>{parseStringToDate(value, "medium")}</div> : null;
    },
  },
  {
    accessorKey: "updated_at",
    header: "Updated At",
    cell: ({ row }) => {
      const value = row.getValue<string>("updated_at");
      return value ? <div>{parseStringToDate(value, "medium")}</div> : null;
    },
  },
  {
    accessorKey: "is_enabled",
    header: "Status",
    meta: { filterVariant: "select" },
    cell: ({ row }) => {
      const enabled = row.getValue<boolean>("is_enabled");
      return <div>{enabled ? "Active" : "Inactive"}</div>;
    },
  },
  {
    accessorKey: "actions",
    header: "Info",
    cell: (props) => <ItineraryActionsCell {...props} />, 
  },
];
