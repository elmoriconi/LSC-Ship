import {
  filterReservationSummaryMutationOptions,
  reservationSummaryQueryOptions,
} from "@/service/index-admin";
import { columnsSummaryReservations as defaultColumns } from "./columnsSummaryIndex";
import { DataTable } from "./DataTable";

import { useMutation, useQuery } from "@tanstack/react-query";
import { useRef, useState, useEffect } from "react";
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
  }>({});

  const didApplyInitialFilters = useRef(false);
  const searchDebounceTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  // 🔹 Applica filtri salvati al primo render
  useEffect(() => {
    const stored = getStoredFilters();
    if (stored && Object.keys(stored).length > 0) {
      setActiveFilters(stored);
    }
  }, []);

  // 🔹 Applica automaticamente filtri salvati
  useEffect(() => {
    if (Object.keys(activeFilters).length > 0 && !didApplyInitialFilters.current) {
      didApplyInitialFilters.current = true;
      filterMutation.mutate({ data: activeFilters });
    }
  }, [activeFilters]);

  const filterTableWrapper = (params: {
    column_search?: string;
    text?: string;
    column_sort?: string;
    order?: "asc" | "desc";
  }) => {
    const newFilters = { ...activeFilters, ...params };

    const filtersChanged =
      newFilters.column_search !== activeFilters.column_search ||
      newFilters.text !== activeFilters.text ||
      newFilters.column_sort !== activeFilters.column_sort ||
      newFilters.order !== activeFilters.order;

    if (!filtersChanged) return;

    setActiveFilters(newFilters);
    localStorage.setItem("reservationSummaryFilters", JSON.stringify(newFilters));

    if (params.text !== undefined) {
      if (searchDebounceTimeout.current) clearTimeout(searchDebounceTimeout.current);
      searchDebounceTimeout.current = setTimeout(() => {
        filterMutation.mutate({ data: newFilters });
      }, 500);
    } else {
      filterMutation.mutate({ data: newFilters });
    }
  };

  const { tableData, sorting, setSorting, updatedColumns } = sortedTable(
    columns,
    ["customer_email"], // colonne ordinabili
    filterTableWrapper,
    initialData
  );

  // Determina i dati correnti da mostrare
  let currentData: any[] = tableData;
  if (activeFilters.text && activeFilters.text.length > 0) {
    currentData = filterMutation.data && filterMutation.data.length > 0
      ? filterMutation.data
      : [];
  } else if (filterMutation.data && filterMutation.data.length > 0) {
    currentData = filterMutation.data;
  }

  if (isLoading) return <div>Caricamento...</div>;
  if (error) return <div>Errore nel caricamento dei dati</div>;

  return (
    <div className="container  w-[100px] px-4 py-10">
      <DataTable
        columns={updatedColumns}
        data={currentData}
        column_filter="customer_email"
        message_filter="Filter by email..."
        sorting={sorting}
        onSortingChange={setSorting}
        onSearch={(col, txt) => filterTableWrapper({ column_search: col, text: txt })}
        searchValue={activeFilters.text || ""}
        pageSize={5}
      />
    </div>
  );
}
