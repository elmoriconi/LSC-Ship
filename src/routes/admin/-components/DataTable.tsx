import {
  type ColumnDef,
  type OnChangeFn,
  type SortingState,
  type VisibilityState,
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { useState } from "react"

type DataTableProps<TData, TValue> = {
  columns: ColumnDef<TData, TValue>[]
  data: TData[]
  column_filter?: string 
  message_filter?: string
  sorting?: SortingState
  onSortingChange?: (updater: SortingState) => void
  onSearch?: (column: string, value: string) => void
  searchValue?: string
  defaultSearchValue?: string
  pageSize?: number
  showColumnDropdown?: boolean 
}
import { type PaginationState } from "@tanstack/react-table";

export function DataTable<TData, TValue>({
  columns,
  data,
  column_filter,
  message_filter,
  sorting,
  onSortingChange,
  onSearch,
  searchValue: controlledSearchValue,
  defaultSearchValue = "",
  pageSize = 10,
  showColumnDropdown = true // di default è visibile
}: DataTableProps<TData, TValue>) {
  const [internalSorting, setInternalSorting] = useState<SortingState>(sorting || [])
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({})
  const [uncontrolledSearch, setUncontrolledSearch] = useState(defaultSearchValue)

  const searchValue = controlledSearchValue !== undefined ? controlledSearchValue : uncontrolledSearch
  const setSearchValue = (value: string) => {
    if (controlledSearchValue === undefined) setUncontrolledSearch(value)
    if (onSearch && column_filter) onSearch(column_filter, value)
  }

  const actualSorting = sorting ?? internalSorting
  const actualOnSortingChange: OnChangeFn<SortingState> = (updater) => {
    if (onSortingChange) {
      if (typeof updater === "function") onSortingChange(updater(actualSorting))
      else onSortingChange(updater)
    } else setInternalSorting(updater)
  }

  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize,
  })

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    onSortingChange: actualOnSortingChange,
    onColumnVisibilityChange: setColumnVisibility,
    state: { sorting: actualSorting, columnVisibility, pagination },
    onPaginationChange: setPagination,
  })

  return (
    <>
      {/* Barra filtri */}
      <div className="flex items-center py-4 gap-3">
        <Input
          placeholder={message_filter}
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          className="max-w-sm rounded-md border border-blue-300 focus:ring-2 focus:ring-blue-400 shadow-sm"
        />

        {showColumnDropdown && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                className="ml-auto border border-gray-300 hover:bg-gradient-to-r hover:from-blue-100 hover:to-blue-200 transition-all shadow-sm"
              >
                Columns
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              className="rounded-md shadow-lg border border-gray-200 dark:border-gray-800"
            >
              {table
                .getAllColumns()
                .filter((column) => column.getCanHide())
                .map((column) => (
                  <DropdownMenuCheckboxItem
                    key={column.id}
                    className="capitalize hover:bg-blue-50 dark:hover:bg-gray-800 transition-colors"
                    checked={column.getIsVisible()}
                    onCheckedChange={(value) => column.toggleVisibility(!!value)}
                  >
                    {column.id}
                  </DropdownMenuCheckboxItem>
                ))}
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>

      {/* Tabella */}
      <div className="overflow-hidden rounded-md border border-gray-200 dark:border-gray-800 shadow-md">
        <Table>
          <TableHeader className="bg-gradient-to-r from-blue-100 to-blue-200 dark:from-gray-800 dark:to-gray-900">
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead
                    key={header.id}
                    className="text-gray-800 dark:text-gray-200 font-bold uppercase tracking-wide text-sm"
                  >
                    {header.isPlaceholder
                      ? null
                      : flexRender(header.column.columnDef.header, header.getContext())}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                  className="hover:bg-blue-50 dark:hover:bg-gray-800 transition-colors"
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell
                      key={cell.id}
                      className="py-3 px-4 text-sm text-gray-700 dark:text-gray-300"
                    >
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center text-gray-500 dark:text-gray-400 italic"
                >
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-end space-x-2 py-4">
        <Button
          variant="outline"
          size="sm"
          onClick={() => table.previousPage()}
          disabled={!table.getCanPreviousPage()}
          className="border border-gray-300 hover:bg-gradient-to-r hover:from-blue-200 hover:to-blue-300 transition-all"
        >
          Previous
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => table.nextPage()}
          disabled={!table.getCanNextPage()}
          className="border border-gray-300 hover:bg-gradient-to-r hover:from-blue-200 hover:to-blue-300 transition-all"
        >
          Next
        </Button>
      </div>
    </>
  )
}
