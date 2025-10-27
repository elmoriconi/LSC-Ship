
// import ActionsDropdown from "@/components/actions-dropdown";
// import { CancellationAlert } from "@/components/cancellation-alert";
// import { Button } from "@/components/ui/button";
// import { parseStringToDate } from "@/lib/utils";
// import { Link } from "@tanstack/react-router";
// import { type ColumnDef } from "@tanstack/react-table";
// import { ArrowUpIcon, ArrowDownIcon } from "lucide-react";

// export type Reservations = {
//   id: string;
//   cruise: {
//     name_cruise: string;
//     date_start: string;
//     date_end: string;
//     img_url: string;
//   };
//   status: "Active" | "Passed" | "Cancelled";
//   price: number;
// };

// export interface ColumnsConfig {
  
//   onSortChange?: (field: string, direction: "asc" | "desc") => void;
//   currentSort?: { field: string; direction: "asc" | "desc" };
// }

// export const getColumns = (config?: ColumnsConfig): ColumnDef<Reservations>[] => [
//   {
//     accessorKey: "cruise.name_cruise",
//     header: "Cruise name",
//     cell: ({ getValue }) => getValue(),
//   },
//   {
//     accessorKey: "cruise.date_start",
//     header: () => {
//       const field = "date_start";
//       const isActive = config?.currentSort?.field === field;
//       const direction = config?.currentSort?.direction;
//       const toggle = direction === "asc" ? "desc" : "asc";

//       return (
//         <div
//           className="flex items-center gap-1 cursor-pointer select-none"
//           onClick={() => config?.onSortChange?.(field, toggle)}
//         >
//           Starts on
//           <span className="flex flex-col leading-none text-xs">
//             <ArrowUpIcon className={`w-5 h-3 ${isActive && direction === "asc" ? "text-blue-600" : "text-gray-400"}`} strokeWidth={3} />
//             <ArrowDownIcon className={`w-5 h-3 ${isActive && direction === "desc" ? "text-red-600" : "text-gray-400"}`} strokeWidth={3} />
//           </span>
//         </div>
//       );
//     },
//     cell: ({ getValue }) => <div>{parseStringToDate(getValue() as string, "medium")}</div>,
//   },
//   {
//     accessorKey: "cruise.date_end",
//     header: () => {
//       const field = "date_end";
//       const isActive = config?.currentSort?.field === field;
//       const direction = config?.currentSort?.direction;
//       const toggle = direction === "asc" ? "desc" : "asc";

//       return (
//         <div
//           className="flex items-center gap-1 cursor-pointer select-none"
//           onClick={() => config?.onSortChange?.(field, toggle)}
//         >
//           Ends on
//           <span className="flex flex-col leading-none text-xs">
//             <ArrowUpIcon className={`w-5 h-3 ${isActive && direction === "asc" ? "text-blue-600" : "text-gray-400"}`} strokeWidth={3} />
//             <ArrowDownIcon className={`w-5 h-3 ${isActive && direction === "desc" ? "text-red-600" : "text-gray-400"}`} strokeWidth={3} />
//           </span>
//         </div>
//       );
//     },
//     cell: ({ getValue }) => <div>{parseStringToDate(getValue() as string, "medium")}</div>,
//   },
//   {
//     accessorKey: "price",
//     header: () => {
//       const field = "price";
//       const isActive = config?.currentSort?.field === field;
//       const direction = config?.currentSort?.direction;
//       const toggle = direction === "asc" ? "desc" : "asc";

//       return (
//         <div
//           className="flex items-center gap-1 cursor-pointer select-none"
//           onClick={() => config?.onSortChange?.(field, toggle)}
//         >
//           Price
//           <span className="flex flex-col leading-none text-xs">
//             <ArrowUpIcon className={`w-5 h-3 ${isActive && direction === "asc" ? "text-blue-600" : "text-gray-400"}`} strokeWidth={3} />
//             <ArrowDownIcon className={`w-5 h-3 ${isActive && direction === "desc" ? "text-red-600" : "text-gray-400"}`} strokeWidth={3} />
//           </span>
//         </div>
//       );
//     },
//     cell: ({ row }) => {
//       const price = parseFloat(row.getValue("price"));
//       return <div>{new Intl.NumberFormat("it-IT", { style: "currency", currency: "EUR" }).format(price)}</div>;
//     },
//   },
//   {
//     accessorKey: "status",
//     header: "Status",
//     cell: ({ row }) => {
//       if (row.getValue("status") === "Cancelled") return <div>Cancelled</div>;
//       const date_start = row.original.cruise.date_start;
//       return <div>{new Date() < new Date(date_start) ? "Active" : "Passed"}</div>;
//     },
//   },
//   {
//     accessorKey: "id",
//     header: "",
//     cell: ({ row }) => (
//       <ActionsDropdown
//         items={[
//           {
//             id: row.getValue<string>("id"),
//             component: (
//               <Button variant="ghost">
//                 <Link
//                   className="hover:text-blue-600"
//                   to="/customers/reservations/$reservationId"
//                   params={{ reservationId: row.getValue<string>("id") }}
//                 >
//                   See Reservation ➜
//                 </Link>
//               </Button>
//             ),
//           },
//           {
//             id: row.getValue<string>("id"),
//             component: <CancellationAlert id={row.getValue<string>("id")} />,
//           },
//         ]}
//       />
//     ),
//   },
// ];



import ActionsDropdown from "@/components/actions-dropdown";
import { CancellationAlert } from "@/components/cancellation-alert";
import { Button } from "@/components/ui/button";
import { parseStringToDate } from "@/lib/utils";
import { Link } from "@tanstack/react-router";
import { type ColumnDef, type RowData } from "@tanstack/react-table";

declare module '@tanstack/react-table' {
  interface ColumnMeta<TData extends RowData, TValue> {
    filterVariant?: 'text' | 'range' | 'select';
  }
}

export type Reservations = {
  id: string;
  cruise: {
    name_cruise: string;
    date_start: string;
    date_end: string;
    img_url: string;
  };
  status: "Active" | "Passed" | "Cancelled";
  price: number;
};

export const columns: ColumnDef<Reservations>[] = [
  {
    accessorKey: "cruise.name_cruise",
    header: "Cruise name",
    cell: ({ getValue: getCruiseNameValue }) => getCruiseNameValue(),
  },
  {
    accessorKey: "cruise.date_start",
    header: "Starts on",
    cell: ({ getValue: getStartDateValue }) => {
      const formatted = parseStringToDate(getStartDateValue() as string, "medium");
      return <div>{formatted}</div>;
    },
  },
  {
    accessorKey: "cruise.date_end",
    header: "Ends on",
    cell: ({ getValue: getEndDateValue }) => {
      const formatted = parseStringToDate(getEndDateValue() as string, "medium");
      return <div>{formatted}</div>;
    },
  },
  {
    accessorKey: "price",
    header: "Price",
    cell: ({ row }) => {
      const price = parseFloat(row.getValue("price"));
      const formatted = new Intl.NumberFormat("it-IT", {
        style: "currency",
        currency: "EUR",
      }).format(price);
      return <div>{formatted}</div>;
    },
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      if (row.getValue("status") === "Cancelled") return <div>Cancelled</div>;
      const date_start = row.original.cruise.date_start;
      const formattedDateStart = new Date(date_start);
      const now = new Date();
      return <div>{now < formattedDateStart ? "Active" : "Passed"}</div>;
    },
    meta: { filterVariant: 'select' },
  },
  {
    accessorKey: "id",
    header: "Actions",
    cell: ({ row }) => (
      <ActionsDropdown
        items={[
          {
            id: row.getValue<string>("id"),
            component: (
              <Button variant="ghost">
                <Link
                  className="hover:text-blue-600"
                  to="/customers/reservations/$reservationId"
                  params={{ reservationId: row.getValue<string>("id") }}
                >
                  See Reservation ➜
                </Link>
              </Button>
            ),
          },
          {
            id: row.getValue<string>("id"),
            component: <CancellationAlert id={row.getValue<string>("id")} />,
          },
        ]}
      />
    ),
  },
];

