import { Button } from "./ui/button"
import type { Column } from "@tanstack/react-table"

type SortingButtonProps = {
  label: string
  column: Column<any>
};

export function SortingButton({ label, column }: SortingButtonProps) {
  const sorting = column.getIsSorted() as false | "asc" | "desc"

  return (
    <Button
      className={`
        font-bold 
        flex items-center gap-1
        transition-colors duration-200
        hover:text-gray-600
      `}
      variant="ghost"
      onClick={() => {
        if (sorting === "asc") {
          column.toggleSorting(true)   // passa a desc
        } else if (sorting === "desc") {
          column.clearSorting()        // rimuove ordinamento
        } else {
          column.toggleSorting(false)  // passa a asc
        }
      }}
    >
      {label}
      <span className="flex flex-col leading-none text-xs">
        <span
          className={`
            ${sorting === "asc" ? "text-blue-600" : "text-gray-400"}
            transition-colors duration-200
          `}
        >
          ▲
        </span>
        <span
          className={`
            ${sorting === "desc" ? "text-red-600" : "text-gray-400"}
            transition-colors duration-200
          `}
        >
          ▼
        </span>
      </span>
    </Button>
  )
}
