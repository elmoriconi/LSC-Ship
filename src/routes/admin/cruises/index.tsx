import { cruisesQueryOptions, filterCruiseMutationOptions } from '@/service/cruise-admin-service';
import { createFileRoute, Link } from '@tanstack/react-router';
import { DataTable } from "../-components/DataTable";

import { useMutation, useQuery } from '@tanstack/react-query';
import { columnsCruise } from '../-components/columnsCruise';
import { sortedTable } from '@/components/sortedTable';
import {  useRef, useState } from 'react';

export const Route = createFileRoute('/admin/cruises/')({
  loader: () => cruisesQueryOptions(),
  component: RouteComponent,
  pendingComponent: () => <div>Loading...</div>,
  staticData: {
    bread: {
      title: "Cruises Dashboard"
    }
  }
});


function RouteComponent() {
  const { data: initialData = [] } = useQuery(cruisesQueryOptions());
const filterMutation = useMutation(filterCruiseMutationOptions());


  // Legge filtri da localtorage
  const getStoredFilters = () => {
    try {
      const stored = localStorage.getItem("cruiseFilters");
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

const didApplyInitialFilters = useRef(false); // blocca chiamate multiple
const searchDebounceTimeout = useRef<ReturnType<typeof setTimeout> | null>(null); //evita troppe chiamate per ricerca

const filterTableWrapper = (params: {
  column_search?: string;
  text?: string;
  column_sort?: string;
  order?: "asc" | "desc";
}) => {
  // Blocca la chiamata iniziale se non è ancora stata eseguita
  if (!didApplyInitialFilters.current) {
    didApplyInitialFilters.current = true;

    const newFilters = { ...activeFilters, ...params };
    setActiveFilters(newFilters);
    localStorage.setItem("cruiseFilters", JSON.stringify(newFilters));
    console.log("daje roma (iniziale)", newFilters);
    filterMutation.mutate({ data: newFilters });
    return;
  }

  // Dopo la chiamata iniziale, chiama normalmente filterTable
  const newFilters = { ...activeFilters, ...params };

  // Evita chiamata se filtri identici
  const filtersChanged = newFilters.column_search !== activeFilters.column_search ||
    newFilters.text !== activeFilters.text ||
    newFilters.column_sort !== activeFilters.column_sort ||
    newFilters.order !== activeFilters.order;

  if (!filtersChanged) return;

  setActiveFilters(newFilters);
  localStorage.setItem("cruiseFilters", JSON.stringify(newFilters));


  if (params.text !== undefined) {
    if (searchDebounceTimeout.current) clearTimeout(searchDebounceTimeout.current);

    searchDebounceTimeout.current = setTimeout(() => {
      filterMutation.mutate({ data: newFilters });
    }, 500); // debounce 300ms
  } else {

  filterMutation.mutate({ data: newFilters });
  }
};


const { sorting, setSorting, updatedColumns } = sortedTable(
  columnsCruise,
  ["date_start", "is_enabled"],
  filterTableWrapper, // per evitare tante chiamate
  initialData
);

  //gestione dati della tabella
  let currentData: any[] = initialData

  if (activeFilters.text && activeFilters.text.length > 0) {

    if (filterMutation.data && filterMutation.data.length > 0) {
      currentData = filterMutation.data
    } else {
      currentData = [] 
    }
  } else if (filterMutation.data && filterMutation.data.length > 0) {
    currentData = filterMutation.data
  }
  return (
    <div className="flex flex-col h-full w-full ">
      <header className="p-6">
        <h1 className="text-3xl font-bold text-center text-blue-600">Admin Cruises</h1>
      </header>
      <main className="flex-1 p-6 overflow-auto">
        <div className="flex-1 w-full bg-white  rounded-2xl shadow-lg p-6">
          <DataTable
            columns={updatedColumns}
            data={currentData}
            column_filter="name_cruise"
            message_filter="Search by name"
            sorting={sorting}
            onSortingChange={setSorting}
            onSearch={(col, txt) => filterTableWrapper({ column_search: col, text: txt })}
            searchValue={activeFilters.text || ""}   //serve per mantenere la ricerca visibile se ti sposti su altre pagine
          />
        </div>
                <Link to="/admin/cruises/create">
                  <button className="mt-4 px-6 py-2 rounded-2xl bg-blue-600 text-white font-semibold shadow-md hover:bg-blue-700 transition-all">
                    Crea nuova Crociera
                  </button>
                </Link>
      </main>
    </div>
  );
}

