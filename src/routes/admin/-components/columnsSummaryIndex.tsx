import { type ColumnDef } from "@tanstack/react-table"
import { ArrowUpDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Link } from "@tanstack/react-router"
import ActionsDropdown from "@/components/action-dropdown"

export type Payment = {
  num_place: number
  customer_email: string
  cruise_name: string
  customer_id: string
  cruise_id: string
}

export const columns: ColumnDef<Payment>[] = [
  {
    accessorKey: "customer_email",
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
        Email
        <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
    cell: ({ row }) => (
      <div className="text-left font-medium">
        {row.getValue("customer_email")}
      </div>
    ),
  },
  {
    accessorKey: "num_place",
    header: () => <div className="text-right">Posti cabina</div>,
    cell: ({ row }) => (
      <div className="text-right font-medium">
        {row.getValue("num_place")}
      </div>
    ),
  },
  {
    accessorKey: "cruise_name",
    header: () => <div className="text-right">Cruise</div>,
    cell: ({ row }) => (
      <div className="text-right font-medium">
        {row.getValue("cruise_name")}
      </div>
    ),
  },
  {
    accessorKey: "actions",
    header: "Info",
    cell: ({ row }) => {
      const customerId = row.original.customer_id
      const cruiseId = row.original.cruise_id

      return (
        <ActionsDropdown
          items={[
            {id: `${customerId}-see-customer`,
              component: (
                <Button variant="ghost">
                  <Link to="/admin/users/customer/$customerId" params={{ customerId: customerId }}>
                    See Customer
                  </Link>
                </Button>
              ),
            },
            {id: `${customerId}-see-cruise`,
              component: (
                <Button variant="ghost">
                  <Link to="/admin/cruises/$cruiseId"params={{ cruiseId: cruiseId }}>
                    See Cruise
                  </Link>
                </Button>
              ),
            },
          ]}
        />
      )
    },
  },
]
