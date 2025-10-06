import { createFileRoute, Link } from '@tanstack/react-router';
import { useMutation, useQuery } from '@tanstack/react-query';
import { DataTable } from '../-components/DataTable';
import { columnsItinerary } from '../-components/columnsItinerary';
import { sortedTable } from '@/components/sortedTable';
import { itinerariesQueryOptions, filterItineraryMutationOptions } from '@/service/itinerary-admin';
import { useEffect, useState } from 'react';

export const Route = createFileRoute('/admin/itineraries/')({
  loader: () => itinerariesQueryOptions(),
  component: RouteComponent,
      staticData: {
    bread: {
      title: "Itineraries dashboard",
    } },
  pendingComponent: () => <div>Loading...</div>,
});

function RouteComponent() {
  const { data: initialData = [] } = useQuery(itinerariesQueryOptions());
  const filterMutation = useMutation(filterItineraryMutationOptions());

  const getStoredFilters = () => {
    try {
      const stored = localStorage.getItem('itineraryFilters');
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

  const filterTable = (params: {
    column_search?: string;
    text?: string;
    column_sort?: string;
    order?: 'asc' | 'desc';
  }) => {
    const newFilters = { ...activeFilters, ...params };
    setActiveFilters(newFilters);
    localStorage.setItem('itineraryFilters', JSON.stringify(newFilters));
    filterMutation.mutate({ data: newFilters });
  };

  useEffect(() => {
    if (Object.keys(activeFilters).length > 0) {
      filterMutation.mutate({ data: activeFilters });
    }
  }, [initialData]);

  const { sorting, setSorting, updatedColumns } = sortedTable(
    columnsItinerary,
    ['created_at', 'is_enabled'],
    filterTable,
    initialData
  );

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
    <div className="flex flex-col h-full w-full dark:bg-gray-900">
      <header className="p-6">
        <h1 className="text-3xl font-bold text-center text-blue-600">Admin Itineraries</h1>
      </header>

      <main className="flex-1 p-6 overflow-auto">
        <div className="flex-1 w-full bg-white dark:bg-gray-950 rounded-2xl shadow-lg p-6">
          <DataTable
            columns={updatedColumns}
            data={currentData}
            column_filter="name_itinerary"
            message_filter="Search by name"
            sorting={sorting}
            onSortingChange={setSorting}
            onSearch={(col, txt) => filterTable({ column_search: col, text: txt })}
            searchValue={activeFilters.text || ""}  
          />
        </div>

        <Link to="/admin/itineraries/create">
          <button className="mt-4 px-6 py-2 rounded-2xl bg-blue-600 text-white font-semibold shadow-md hover:bg-blue-700 transition-all">
            Crea un nuovo itinerario
          </button>
        </Link>
      </main>
    </div>
  );
}
