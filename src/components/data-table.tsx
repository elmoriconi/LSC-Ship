import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { flexRender, getCoreRowModel, getFilteredRowModel, getPaginationRowModel, getSortedRowModel, useReactTable, type ColumnDef, type ColumnFiltersState, type SortingState } from "@tanstack/react-table"
import React from "react"
import { TablePagination } from "./table-pagination"

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[]
  data: TData[],
  filters?: {[key: string]: string}
}

export function DataTable<TData, TValue>({
  columns, data, filters = {}
}: DataTableProps<TData, TValue>) {
  // const filterMutation = useMutation(filterReservationsMutationOptions())
  // const [activeFilters, setActiveFilters] = useState<{
  //   column_search?: string;
  //   text?: string;
  //   column_sort?: string;
  //   order?: "asc" | "desc";
  // }>();
  const [sorting, setSorting] = React.useState<SortingState>([])
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([])
  const handlePageChange = (page: number) => {
    table.setPageIndex(page - 1)
  }
  const table = useReactTable({
    data,
    columns, 
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    state: {
      sorting,
      columnFilters,
    },
  })
  React.useEffect(() => {
    Object.entries(filters).forEach((filter) => {
      console.log("Filter passed to table: ", filter[0], filter[1])
      table.getColumn(filter[0])?.setFilterValue(filter[1])
    })
  }, [filters])
  return (
    <div className="overflow-x-auto rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-950 transition-all duration-300">
      <Table className="min-w-full table-auto">
        <TableHeader className="bg-blue-300 dark:from-gray-900 dark:to-gray-800">
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <TableHead
                  key={header.id}
                  className="py-3 px-6 text-left text-sm font-bold uppercase tracking-wider text-gray-700 dark:text-gray-200 bg-opacity-90 hover:bg-blue-100 dark:hover:bg-gray-800 transition-colors duration-200"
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
              <TableRow
                key={row.id}
                className="even:bg-gray-50  odd:bg-white dark:even:bg-gray-900 dark:odd:bg-gray-950 hover:bg-blue-100 dark:hover:bg-gray-800 transition-colors duration-200"
              >
                {row.getVisibleCells().map((cell) => (
                  <TableCell
                    key={cell.id}
                    className="py-3 px-6 text-sm text-gray-700 dark:text-gray-200 whitespace-nowrap"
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
                className="h-24 text-center text-gray-500 dark:text-gray-400 font-semibold"
              >
                No results.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
      {/* Pagination wrapper integrata */}
      <div className="dataTable-bottom mt-0 py-2 flex flex-col sm:flex-row items-center justify-between gap-3 p-4 bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 rounded-b-2xl shadow-inner">
        {/* Info entries */}
        <div className="dataTable-info text-sm font-medium text-gray-600 dark:text-gray-400">
          Showing <span className="font-bold text-blue-600 dark:text-blue-400">{table.getRowModel().rows.length}</span> 
          <span> </span>of <span className="font-bold text-blue-600 dark:text-blue-400">{table.getFilteredRowModel().rows.length}</span> entries
        </div>
        {/* Pagination */}
        <TablePagination
          table={table}
          currentPage={table.getState().pagination.pageIndex + 1}
          totalPages={Math.ceil(table.getFilteredRowModel().rows.length / table.getState().pagination.pageSize)}
          onPageChange={handlePageChange}
        />
      </div>
    </div>
  );
}