import ActionsDropdown from "@/components/actions-dropdown"
import { CancellationAlert } from "@/components/cancellation-alert"
import { SortingButton } from "@/components/sorting-button"
import { Button } from "@/components/ui/button"
import { Link } from "@tanstack/react-router"
import { type ColumnDef, type RowData } from "@tanstack/react-table"

declare module '@tanstack/react-table' {
  //allows us to define custom properties for our columns
  interface ColumnMeta<TData extends RowData, TValue> {
    filterVariant?: 'text' | 'range' | 'select'
  }
}
export type Reservations = {
  id: string
  cruise_name: string
  itinerary: string
  date_start: Date
  date_end: Date
  status: "Active" | "Passed" | "Cancelled"
  price: number
}

export const columns: ColumnDef<Reservations>[] = [
  {
    accessorKey: "cruise_name",
    header: "Cruise name",
  },
  {
    accessorKey: "itinerary",
    header: "Itinerary",
  },
  {
    accessorKey: "date_start",
    header: ({ column }) => {
      return (
        <SortingButton label="Starts on" column={column} />
      )
    },
    cell: ({ row }) => {
      const date_start = Date.parse(row.getValue("date_start"))
      const formatted = new Intl.DateTimeFormat("it-IT", {
        dateStyle: "medium",
      }).format(date_start)

      return <div>{formatted}</div>
    },
  },
  {
    accessorKey: "date_end",
    header: "Ends on",
    cell: ({ row }) => {
      const date_end = Date.parse(row.getValue("date_end"))
      const formatted = new Intl.DateTimeFormat("it-IT", {
        dateStyle: "medium",
      }).format(date_end)

      return <div>{formatted}</div>
    },
  },
  {
    accessorKey: "status",
    header: ({ column }) => {
      return (
        <SortingButton label="Status" column={column} />
      )
    },
    meta: {
      filterVariant: 'select',
    },
  },
  {
    accessorKey: "price",
    header: "Price",
    cell: ({ row }) => {
      const price = parseFloat(row.getValue("price"))
      const formatted = new Intl.NumberFormat("it-IT", {
        style: "currency",
        currency: "EUR",
      }).format(price)

      return <div>{formatted}</div>
    },
  },
  {
    accessorKey: "id",
    header: "",
    cell: ({ row }) => {
      return (
          <ActionsDropdown items={[
            {id: row.getValue<string>("id"), component: <Button variant={"ghost"}><Link to="/customers/reservations/$reservationId" params={{reservationId: row.getValue<string>("id")}}>See Reservation</Link></Button>},
            {id: row.getValue<string>("id"), component: <CancellationAlert />},
          ]} />
      )
    }
  }
]