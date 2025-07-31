import { Button } from "@/components/ui/button"
import { type ColumnDef, type RowData } from "@tanstack/react-table"
import { useState } from "react"

declare module '@tanstack/react-table' {
  //allows us to define custom properties for our columns
  interface ColumnMeta<TData extends RowData, TValue> {
    filterVariant?: 'text' | 'range' | 'select'
  }
}
export type Reservations = {
    name: string
    itinerary: string
    date_start: Date
    date_end: Date
    status: "Active" | "Passed" | "Cancelled"
    price: number
}

export const columns: ColumnDef<Reservations>[] = [
  {
    accessorKey: "name",
    header: "Name",
  },
  {
    accessorKey: "itinerary",
    header: "Itinerary",
  },
  {
    accessorKey: "date_start",
    header: ({ column }) => {
      const [sorting, setSorting] = useState<"asc" | "desc" | "">("")
      return (
        <Button
        className={`font-bold dataTable-sorter ${sorting}`}
          variant="ghost"
          onClick={() => {
            setSorting(column.getIsSorted() === "asc" ? "desc" : "asc")
            column.toggleSorting(column.getIsSorted() === "asc")
          }}
        >
          Starts on
        </Button>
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
      const [sorting, setSorting] = useState<"asc" | "desc" | "">("")
      return (
        <Button
          className={`font-bold dataTable-sorter ${sorting}`}
          variant="ghost"
          onClick={() => {
            setSorting(column.getIsSorted() === "asc" ? "desc" : "asc")
            column.toggleSorting(column.getIsSorted() === "asc")
            }
          }
        >
            Status
        </Button>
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
]