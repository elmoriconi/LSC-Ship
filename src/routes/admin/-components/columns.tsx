import { type ColumnDef } from "@tanstack/react-table"
import { ArrowUpDown } from "lucide-react"
import { MoreHorizontal } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export const columns: ColumnDef<Payment>[] = [
    {
    accessorKey: "reservation_id",
    header: () => <div className="text-right">id</div>,
    cell: ({ row }) => {

      return <div className="text-right font-medium">{row.getValue("reservation_id")}</div>
    },
    },
      {
    accessorKey: "customer_email",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Email
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      )
    },
    cell: ({ row }) => (
        <div className="text-left font-medium">
            {row.getValue("customer_email")}
        </div>
        ),

        },

       {
    accessorKey: "num_place",
    header: () => <div className="text-right">Number place</div>,
    cell: ({ row }) => {

      return <div className="text-right font-medium">{row.getValue("num_place")}</div>
    },
    },
    {
    accessorKey: "cruise_name",
    header: () => <div className="text-right">Cruise</div>,
    cell: ({ row }) => {

      return <div className="text-right font-medium">{row.getValue("cruise_name")}</div>
    
    },

},


  
    
  {
    id: "actions",
    cell: ({ row }) => {
      const payment = row.original

      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <span className="sr-only">Open menu</span>
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <DropdownMenuItem
              onClick={() => navigator.clipboard.writeText(payment.reservation_id)}
            >
              Copy payment ID
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>View customer</DropdownMenuItem>
            <DropdownMenuItem>View payment details</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      )
    },
  },
  

]




export type Payment = {
  reservation_id: string
  num_place: number
  customer_email: string
  cruise_name : string
}

