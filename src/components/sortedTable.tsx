import { useState, useEffect } from "react";
import { type ColumnDef, type SortingState } from "@tanstack/react-table";
import { ArrowDownIcon, ArrowUpIcon } from "lucide-react";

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
  }, [sorting]);

  const updatedColumns: ColumnDef<TData>[] = columns.map((col) => {
    if (!("accessorKey" in col) || !col.accessorKey) return col;
    const columnKey = String(col.accessorKey);

    if (sortableColumnIds.includes(columnKey)) {
      return {
        ...col,
        id: columnKey,
        enableSorting: true,
        header: ({ column }) => {
          const sort = column.getIsSorted();
          return (

            <div className="flex items-center gap-1 cursor-pointer select-none" onClick={() => column.toggleSorting()} >
              {columnKey}
              <span className="flex flex-col leading-none text-xs">
                <ArrowUpIcon className={`w-5 h-3 ${sort === 'asc' ? 'text-blue-600' : 'text-gray-400'}`}  strokeWidth={3}/>
                <ArrowDownIcon className={`w-5  h-3 ${sort === 'desc' ? 'text-red-600' : 'text-gray-400'}`}  strokeWidth={3}/>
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
