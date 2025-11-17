import ActionsDropdown from "@/components/action-dropdown";
import { Link } from "@tanstack/react-router";
import { type ColumnDef, type Row, type RowData } from "@tanstack/react-table";
import { useState } from "react";
import { DeactivateAlert } from "./DeactivateAlert";
import { parseStringToDate } from "@/lib/utils";

declare module '@tanstack/react-table' {
  interface ColumnMeta<TData extends RowData, TValue> {
    filterVariant?: 'text' | 'range' | 'select';
    handleDelete?: (id: string) => void; 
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

//  cella "actions"
function CruiseActionsCell({ row, column }: { row: Row<GeneralCruise>; column: any }) {
  const id = row.original.id;
  const name = row.getValue<string>("name_cruise");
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
  const dateEnd = new Date(Date.parse(row.getValue("date_end")));
  const now = new Date();

  let status: "Cancelled" | "Active" | "Passed";
  if (!isEnabled) status = "Cancelled";
  else if (now < dateEnd) status = "Active";
  else status = "Passed";

  const actions = [
    {
      id: `${id}-see`,
      component: (
        <Link
          to="/admin/cruises/$cruiseId"
          params={{ cruiseId: id }}
          className="hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50 text-sm font-medium"
        >
          See Cruise
        </Link>
      ),
    },
    {
      id: `${id}-update`,
      component: (
        <Link
          to="/admin/cruises/update/$updateCruiseId"
          params={{ updateCruiseId: id }}
          className="hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50 text-sm font-medium"
        >
          Update Cruise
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
          message={`Are you sure you want to delete ${name}?`}
          onCancel={() => setShowCancelAlert(false)}
          onConfirm={onConfirmDelete}
        />
      )}
    </>
  );
}

// --- Definizione delle colonne
export const columnsCruise: ColumnDef<GeneralCruise, any>[] = [
  {
    accessorKey: "name_cruise",
    header: "Name",
    filterFn: 'includesString'
  },
  {
    accessorKey: "date_start",
    header: "Date Start",
    cell: ({ row }) => <div>{parseStringToDate(row.getValue("date_start"), "medium")}</div>,
  },
  {
    accessorKey: "date_end",
    header: "Date End",
    cell: ({ row }) => <div>{parseStringToDate(row.getValue("date_end"), "medium")}</div>,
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
    cell: (props) => <CruiseActionsCell {...props} />, 
  },
];
