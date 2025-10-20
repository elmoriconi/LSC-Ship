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
  type PaginationState,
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
import { MapIcon } from "lucide-react"

type DataTableProps<TData, TValue> = {
  columns: ColumnDef<TData, TValue>[]
  data: TData[]
  column_filter?: string
  message_filter: string
  sorting?: SortingState
  onSortingChange?: (updater: SortingState) => void
  onSearch?: (column: string, value: string) => void
  searchValue?: string
  defaultSearchValue?: string
  pageSize?: number
  showColumnDropdown?: boolean
}

export function ItineraryDataTable<TData, TValue>({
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
  showColumnDropdown = true
}: DataTableProps<TData, TValue>) {
  const [internalSorting, setInternalSorting] = useState<SortingState>(sorting || [])
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({})
  const [uncontrolledSearch, setUncontrolledSearch] = useState(defaultSearchValue)

  const searchValue = controlledSearchValue ?? uncontrolledSearch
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
      <div className="w-full py-10">
        {/* Header con titolo e ricerca */}
        <div className="flex justify-between items-center px-10 mb-3 ">
          <div className="flex items-center gap-8">
            <h1 className="text-4xl font-extrabold text-black drop-shadow-sm">
              Itinerary of the month
            </h1>
            <MapIcon className="w-12 h-12 drop-shadow-sm" />
          </div>

          <div className="flex items-center gap-3">
            <Input
              placeholder={message_filter}
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              className="w-72 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-400 shadow-sm"
            />
            {showColumnDropdown && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button className="border border-gray-300 rounded-lg shadow-sm hover:bg-gradient-to-r hover:from-blue-100 hover:to-blue-200 transition-all">
                    Columns
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="end"
                  className="rounded-lg shadow-lg border border-gray-200 dark:border-gray-800"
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
        </div>

        {/* Tabella pulita */}
        <div className="overflow-hidden rounded-md">
          <Table>
            <TableHeader className="bg-blue-300 dark:from-gray-800 dark:to-gray-900">
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <TableHead
                      key={header.id}
                      className="text-gray-800 dark:text-gray-200 font-semibold uppercase tracking-wide text-sm py-3 px-4 border-b border-gray-300"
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
              {table.getRowModel().rows.length ? (
                table.getRowModel().rows.map((row) => (
                  <TableRow key={row.id} className="hover:bg-sky-200 dark:hover:bg-gray-800 transition-colors">
                    {row.getVisibleCells().map((cell) => (
                      <TableCell
                        key={cell.id}
                        className="py-3 px-4 text-sm text-gray-700 dark:text-gray-300 border-none"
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
                    className="h-24 text-center text-gray-500 dark:text-gray-400 italic border-none"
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
      </div>
    </>
  )
}

