import { type ColumnDef } from "@tanstack/react-table"
import { Link } from "@tanstack/react-router"
import ActionsDropdown from "@/components/action-dropdown"

export type Payment = {
  num_places: number
  customer_email: string
  cruise_name: string
  customer_id: string
  cruise_id: string
}

export const columnsSummaryReservations: ColumnDef<Payment, any>[] = [
  {
    accessorKey: "customer_email",
    header: "Email",
  },
  {
    accessorKey: "num_places",
    header: "Places",
  },
  {
    accessorKey: "cruise_name",
    header: "Cruise",
  },
  {
    accessorKey: "actions",
    header: "Info",
    cell: ({ row }) => {
      const customerId = row.original.customer_id;
      const cruiseId = row.original.cruise_id;
      return (
        <ActionsDropdown
          items={[
            { id: `${customerId}-see-customer`,
              component: (
                <Link
                  to="/admin/users/customer/$customerId"
                  params={{ customerId }}
                  className="hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50 text-sm font-medium"
                >
                  See Customer
                </Link>
              ),
            },
            { id: `${customerId}-see-cruise`,
              component: (
                <Link
                  to="/admin/cruises/$cruiseId"
                  params={{ cruiseId }} 
                  className="hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50 text-sm font-medium"
                >
                  See Cruise
                </Link>
              ),
            },
          ]}
        />
      );
    },
  },
];