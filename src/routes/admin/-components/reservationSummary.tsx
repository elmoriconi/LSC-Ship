import {
  filterReservationSummaryMutationOptions,
  reservationSummaryQueryOptions,
} from "@/service/index-admin";
import { columnsSummaryReservations as defaultColumns } from "./columnsSummaryIndex";
import { DataTable } from "./DataTable";

import { useMutation, useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { sortedTable } from "@/components/sortedTable";

type Props = {
  columns?: typeof defaultColumns;
};

export default function ReservationSummary({ columns = defaultColumns }: Props) {
  const { data: initialData = [], isLoading, error } = useQuery(
    reservationSummaryQueryOptions()
  );
  const filterMutation = useMutation(filterReservationSummaryMutationOptions());

  const getStoredFilters = () => {
    try {
      const stored = localStorage.getItem("reservationSummaryFilters");
      return stored ? JSON.parse(stored) : {};
    } catch {
      return {};
    }
  };

  const [activeFilters, setActiveFilters] = useState<{
    column_search?: string;
    text?: string;
    column_sort?: string;
    order?: "asc" | "desc";
  }>(getStoredFilters());

  const filterTable = (params: {
    column_search?: string;
    text?: string;
    column_sort?: string;
    order?: "asc" | "desc";
  }) => {
    const newFilters = { ...activeFilters, ...params };
    setActiveFilters(newFilters);
    localStorage.setItem("reservationSummaryFilters", JSON.stringify(newFilters));
    filterMutation.mutate({ data: newFilters });
  };

  
  useEffect(() => {
    if (Object.keys(activeFilters).length > 0) {
      filterMutation.mutate({ data: activeFilters });
    }
  }, []);

  
  const {tableData, sorting, setSorting, updatedColumns } = sortedTable(
    columns,
    ["customer_email"], 
    filterTable,
    initialData
  );

   let currentData: any[] = tableData;
  if (activeFilters.text && activeFilters.text.length > 0) {
    if (filterMutation.data && filterMutation.data.length > 0) {
      currentData = filterMutation.data;
    } else {
      currentData = [];
    }
  } else if (filterMutation.data && filterMutation.data.length > 0) {
    currentData = filterMutation.data;
  }

  if (isLoading) return <div>Caricamento...</div>;
  if (error) return <div>Errore nel caricamento dei dati</div>;

  return (
    <div className="container mx-auto py-10">
      <DataTable
        columns={updatedColumns}
        data={currentData}
        column_filter="customer_email"
        message_filter="Filter by email..."
        sorting={sorting}
        onSortingChange={setSorting}
        onSearch={(col, txt) => filterTable({ column_search: col, text: txt })}
        searchValue={activeFilters.text || ""}
        
      />
    </div>
  );
}
