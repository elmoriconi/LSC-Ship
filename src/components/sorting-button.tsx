import { useState } from "react"
import { Button } from "./ui/button"
import type { Column } from "@tanstack/react-table"
import type { Reservations } from "@/routes/customers/-components/columns"

type SortingButtonProps = {
  label: string
  column: Column<Reservations>
};

export function SortingButton({ label, column }: SortingButtonProps) {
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
            {label}
        </Button>
    )
}