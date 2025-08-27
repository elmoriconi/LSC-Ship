import ActionsDropdown from "@/components/actions-dropdown"
import { CancellationAlert } from "@/components/cancellation-alert"
import { SortingButton } from "@/components/sorting-button"
import { Button } from "@/components/ui/button"
import { parseStringToDate } from "@/lib/utils"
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
  cruise: {
    name_cruise: string
    date_start: string
    date_end: string
    img_url: string
  }
  status: "Active" | "Passed" | "Cancelled"
  price: number
}

export const columns: ColumnDef<Reservations>[] = [
  {
    accessorKey: "cruise.name_cruise",
    header: "Cruise name",
    cell: ({ getValue: getCruiseNameValue }) => {
      return getCruiseNameValue()
    }
  },
  {
    accessorKey: "cruise.date_start",
    header: ({ column }) => {
      return (
        <SortingButton label="Starts on" column={column} />
      )
    },
    cell: ({ getValue: getStartDateValue }) => {
      const formatted = parseStringToDate(getStartDateValue() as string, "medium")
      return <div>{formatted}</div>
    },
  },
  {
    accessorKey: "cruise.date_end",
    header: "Ends on",
    cell: ({ getValue: getEndDateValue }) => {
      const formatted = parseStringToDate(getEndDateValue() as string, "medium")
      return <div>{formatted}</div>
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
    accessorKey: "status",
    header: ({ column }) => {
      return (
        <SortingButton label="Status" column={column} />
      )
    },
    cell: ({ row }) => {
      if (row.getValue("status") == "Cancelled") {
        return <div>Cancelled</div>
      } else {
        const date_start = row.original.cruise.date_start
        const formattedDateStart = new Date(date_start)
        const now = new Date(); 
        if (now < formattedDateStart) {
          return <div>Active</div>
        }
        else {
          return <div>Passed</div>
        }
      }
      
    },
    meta: {
      filterVariant: 'select',
    },
  },
  {
    accessorKey: "id",
    header: "",
    cell: ({ row }) => {
      return (
        <ActionsDropdown items={[
          {id: row.getValue<string>("id"), component: <Button variant={"ghost"}><Link className="hover:text-blue-600" to="/customers/reservations/$reservationId" params={{reservationId: row.getValue<string>("id")}}>See Reservation ➜</Link></Button>},
          {id: row.getValue<string>("id"), component: <CancellationAlert id={row.getValue<string>("id")} /> },
        ]} />
      )
    }
  }
]