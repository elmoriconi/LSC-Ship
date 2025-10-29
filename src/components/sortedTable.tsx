import { useState, useEffect } from "react";
import { type ColumnDef, type SortingState } from "@tanstack/react-table";
import {  ChevronDownIcon, ChevronUpIcon } from "lucide-react";

type FilterTableFn = (params: {
  column_search?: string;
  text?: string;
  column_sort?: string;
  order?: "asc" | "desc";
}) => void;

export function sortedTable<TData>(
  columns: ColumnDef<TData>[],
  sortableColumnIds: string[] = [],
  filterTable: FilterTableFn,
  initialData: TData[] = []
) {
  const [tableData, setTableData] = useState<TData[]>(initialData);
  const [sorting, setSorting] = useState<SortingState>([]);

  useEffect(() => {
    setTableData(initialData || []);
  }, [initialData]);

  useEffect(() => {
    if (sorting.length === 0) return;

    const [{ id, desc }] = sorting;
    if (!id) return;

    filterTable({
      column_sort: id,
      order: desc ? "desc" : "asc",
    });
  }, [sorting, filterTable]);

  

  const updatedColumns: ColumnDef<TData>[] = columns.map((col) => {
    if (!("accessorKey" in col) || !col.accessorKey) return col;
    const columnKey = String(col.accessorKey);
    const nameColumnKey = columnKey.replace(/_/g, " ");

    if (sortableColumnIds.includes(columnKey)) {
      return {
        ...col,
        id: columnKey,
        enableSorting: true,
        header: ({ column }) => {
          const sort = column.getIsSorted();
          return (

<div
  className="flex items-center gap-1 cursor-pointer select-none"
  onClick={() => column.toggleSorting()}
>
  {nameColumnKey}
  <span className="flex flex-col justify-center ml-1">
    {sort === "asc" ? (
      <ChevronUpIcon className="w-5 h-5 text-blue-600" strokeWidth={3} />
    ) : sort === "desc" ? (
      <ChevronDownIcon className="w-5 h-5 text-red-600" strokeWidth={3} />
    ) : (
      <>
        <ChevronUpIcon className="w-5 h-5 text-gray-400 opacity-50 -mb-1" strokeWidth={3} />
        <ChevronDownIcon className="w-5 h-5 text-gray-400 opacity-50 -mt-1" strokeWidth={3} />
      </>
    )}
  </span>
</div>



          );
        },
      } as ColumnDef<TData>;
    }
    return col;
  });

  return { tableData, sorting, setSorting, updatedColumns };
}
