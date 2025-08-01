import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { flexRender, getCoreRowModel, getFilteredRowModel, getPaginationRowModel, getSortedRowModel, useReactTable, type ColumnDef, type ColumnFiltersState, type SortingState } from "@tanstack/react-table"
import React from "react"
import { TablePagination } from "./table-pagination"
import ActionsDropdown from "./actions-dropdown"

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[]
  data: TData[],
  filters?: {[key: string]: string}
}

export function DataTable<TData, TValue>({
    columns, data, filters = {}
}: DataTableProps<TData, TValue>) {
    const [sorting, setSorting] = React.useState<SortingState>([])
    const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
        []
    )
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
    <> 
    <div className="overflow-x-auto">
      <div className="dataTable-top">
      <Table>
        <TableHeader>
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map((header) => {
                return (
                  <TableHead className="py-3 px-6 opacity-80 font-bold text-uppercase text-sm" key={header.id}>
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                  </TableHead>
                )
              })}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {table.getRowModel().rows?.length ? (
            table.getRowModel().rows.map((row) => (
              <TableRow
                key={row.id}
                data-state={row.getIsSelected() && "selected"}
              >
                {row.getVisibleCells().map((cell) => (
                  <TableCell className="py-3 px-6 leading-tight text-xs" key={cell.id}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={columns.length} className="h-24 text-center text-semibold">
                No results.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
      </div>
    </div>
    <div className="dataTable-bottom">
      <div className="dataTable-info">Showing {table.getRowModel().rows.length} of {table.getFilteredRowModel().rows.length} entries</div>
        <TablePagination table={table} 
          currentPage={table.getState().pagination.pageIndex + 1}
          totalPages={Math.ceil(table.getFilteredRowModel().rows.length / table.getState().pagination.pageSize)}
          onPageChange={handlePageChange}/>
    </div>
      <div className="flex items-center justify-end">
        
      </div>
    </>
  )
}