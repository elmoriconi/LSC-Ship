import ActionsDropdown from "@/components/action-dropdown";
import { Link } from "@tanstack/react-router";
import { type ColumnDef, type RowData } from "@tanstack/react-table";
import { useState } from "react";
import { DeactivateAlert } from "./DeactivateAlert";

declare module '@tanstack/react-table' {
  interface ColumnMeta<TData extends RowData, TValue> {
    filterVariant?: 'text' | 'range' | 'select';
    handleDelete?: (id: string) => void; 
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
cell: ({ row, column }) => {
  const id = row.original.id;
  const name = row.getValue<string>("name_cruise");
  const [showCancelAlert, setShowCancelAlert] = useState(false);

  // recupera la funzione dal meta della colonna
  const handleDelete = column.columnDef.meta?.handleDelete;

  const onConfirmDelete = () => {
    if (!handleDelete) {
      console.error("handleDelete non è definito");
      return;
    }
    handleDelete(id); // chiama la mutation centrale
    setShowCancelAlert(false);
  };

  const isEnabled = row.getValue<boolean>("is_enabled");
  const dateEnd = new Date(Date.parse(row.getValue("date_end")));
  const now = new Date();
  const status = !isEnabled ? "Cancelled" : now < dateEnd ? "Active" : "Passed";

  const actions = [
    {
      id: `${id}-see`,
      component: (
        <Link to="/admin/cruises/$cruiseId" params={{ cruiseId: id }} className="hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50 text-sm font-medium">
          See Cruise
        </Link>
      ),
    },
    {
      id: `${id}-update`,
      component: (
        <Link to="/admin/cruises/update/$updateCruiseId" params={{ updateCruiseId: id }} className="hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50 text-sm font-medium">
          Update Cruise
        </Link>
      ),
    },
  ];

  if (status === "Active") {
    actions.push({
      id: `${id}-delete`,
      component: (
        <button type="button" onClick={() => setShowCancelAlert(true)} className="text-red-600 hover:bg-accent w-full hover:text-accent-foreground dark:hover:bg-accent/50 text-sm font-medium">
          Delete Cruise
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
}

}

];