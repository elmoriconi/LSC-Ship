import { createFileRoute, Link } from '@tanstack/react-router';
import { useMutation, useQuery } from '@tanstack/react-query';
import { DataTable } from '../-components/DataTable';
import { columnsDestination } from '../-components/columnsDestinations';
import { sortedTable } from '@/components/sortedTable';
import { destinationsQueryOptions, filterDestinationMutationOptions } from '@/service/destination-admin';
import { useRef, useState } from 'react';

export const Route = createFileRoute('/admin/destinations/')({
  loader: () => destinationsQueryOptions(),
  component: RouteComponent,
  staticData: {
    bread: {
      title: "Destinations dashboard",
    }
  },
  pendingComponent: () => <div>Loading...</div>,
});

function RouteComponent() {
  const { data: initialData = [] } = useQuery(destinationsQueryOptions());
  const filterMutation = useMutation(filterDestinationMutationOptions());

  // Legge filtri da localStorage
  const getStoredFilters = () => {
    try {
      const stored = localStorage.getItem('destinationFilters');
      return stored ? JSON.parse(stored) : {};
    } catch {
      return {};
    }
  };

  const [activeFilters, setActiveFilters] = useState<{
    column_search?: string;
    text?: string;
    column_sort?: string;
    order?: 'asc' | 'desc';
  }>(getStoredFilters());

  const didApplyInitialFilters = useRef(false); // blocca chiamate multiple
  const searchDebounceTimeout = useRef<ReturnType<typeof setTimeout> | null>(null); // debounce ricerca

  const filterTableWrapper = (params: {
    column_search?: string;
    text?: string;
    column_sort?: string;
    order?: 'asc' | 'desc';
  }) => {
    // Chiamata iniziale una sola volta
    if (!didApplyInitialFilters.current) {
      didApplyInitialFilters.current = true;
      const newFilters = { ...activeFilters, ...params };
      setActiveFilters(newFilters);
      localStorage.setItem('destinationFilters', JSON.stringify(newFilters));
      filterMutation.mutate({ data: newFilters });
      return;
    }

    const newFilters = { ...activeFilters, ...params };

    // Evita chiamata se filtri identici
    const filtersChanged =
      newFilters.column_search !== activeFilters.column_search ||
      newFilters.text !== activeFilters.text ||
      newFilters.column_sort !== activeFilters.column_sort ||
      newFilters.order !== activeFilters.order;

    if (!filtersChanged) return;

    setActiveFilters(newFilters);
    localStorage.setItem('destinationFilters', JSON.stringify(newFilters));

    // Debounce per la ricerca
    if (params.text !== undefined) {
      if (searchDebounceTimeout.current) clearTimeout(searchDebounceTimeout.current);

      searchDebounceTimeout.current = setTimeout(() => {
        filterMutation.mutate({ data: newFilters });
      }, 500); // debounce 500ms
    } else {
      filterMutation.mutate({ data: newFilters });
    }
  };

  const { sorting, setSorting, updatedColumns } = sortedTable(
    columnsDestination,
    ['continent', 'is_enabled'],
    filterTableWrapper, // wrapper con debounce
    initialData
  );

  // Gestione dati tabella
  let currentData: any[] = initialData;
  if (activeFilters.text && activeFilters.text.length > 0) {
    currentData = filterMutation.data && filterMutation.data.length > 0
      ? filterMutation.data
      : [];
  } else if (filterMutation.data && filterMutation.data.length > 0) {
    currentData = filterMutation.data;
  }

  return (
    <div className="flex flex-col h-full w-full">
      <header className="p-6">
        <h1 className="text-3xl font-bold text-center text-blue-600">Admin Destinations</h1>
      </header>

      <main className="flex-1 p-6 overflow-auto">
        <div className="flex-1 w-full bg-white rounded-2xl shadow-lg p-6">
          <DataTable
            columns={updatedColumns}
            data={currentData}
            column_filter="name_destination"
            message_filter="Search by name"
            sorting={sorting}
            onSortingChange={setSorting}
            onSearch={(col, txt) => filterTableWrapper({ column_search: col, text: txt })}
            searchValue={activeFilters.text || ""}
          />
        </div>

        <Link to="/admin/destinations/create">
          <button className="mt-4 px-6 py-2 rounded-2xl bg-blue-600 text-white font-semibold shadow-md hover:bg-blue-700 transition-all">
            Crea nuova Destinazione
          </button>
        </Link>
      </main>
    </div>
  );
}
