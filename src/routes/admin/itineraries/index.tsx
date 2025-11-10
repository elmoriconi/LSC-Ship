import { createFileRoute, Link } from '@tanstack/react-router';
import { useMutation, useQuery } from '@tanstack/react-query';
import { DataTable } from '../-components/DataTable';
import { columnsItinerary } from '../-components/columnsItinerary';
import { sortedTable } from '@/components/sortedTable';
import {
  itinerariesQueryOptions,
  filterItineraryMutationOptions,
  deleteItineraryMutationOptions,
} from '@/service/itinerary-admin';
import { useEffect, useRef, useState } from 'react';
import { queryClient } from '@/integrations/tanstack-query/root-provider';

export const Route = createFileRoute('/admin/itineraries/')({
  loader: () => queryClient.ensureQueryData(itinerariesQueryOptions()),
  component: RouteComponent,
  pendingComponent: () => <div>Loading...</div>,
  staticData: {
    bread: {
      title: 'Itineraries Dashboard',
    },
  },
});

function RouteComponent() {
  const { data: initialData = [] } = useQuery(itinerariesQueryOptions());
  const filterMutation = useMutation(filterItineraryMutationOptions());
  const deleteMutation = useMutation(deleteItineraryMutationOptions());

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
  }>({});

  const didApplyInitialFilters = useRef(false);
  const searchDebounceTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const stored = getStoredFilters();
    if (stored && Object.keys(stored).length > 0) {
      setActiveFilters(stored);
    }
  }, []);

  useEffect(() => {
    if (Object.keys(activeFilters).length > 0 && !didApplyInitialFilters.current) {
      didApplyInitialFilters.current = true;
      filterMutation.mutate({ data: activeFilters });
    }
  }, [activeFilters]);

  // gestione delete centralizzata
  const handleDelete = (id: string) => {
    deleteMutation.mutate(
      { itinerary_id: id },
      {
        onSuccess: () => {
          queryClient.invalidateQueries(itinerariesQueryOptions());
          filterMutation.mutate({ data: activeFilters });
        },
      }
    );
  };

  const columnsWithDelete = columnsItinerary.map(col => {
    if ('accessorKey' in col && col.accessorKey === "actions") {
      return { ...col, meta: { handleDelete } };
    }
    return col;
  });

  const filterTableWrapper = (params: {
    column_search?: string;
    text?: string;
    column_sort?: string;
    order?: 'asc' | 'desc';
  }) => {
    const newFilters = { ...activeFilters, ...params };

    const filtersChanged =
      newFilters.column_search !== activeFilters.column_search ||
      newFilters.text !== activeFilters.text ||
      newFilters.column_sort !== activeFilters.column_sort ||
      newFilters.order !== activeFilters.order;

    if (!filtersChanged) return;

    setActiveFilters(newFilters);
    localStorage.setItem('itineraryFilters', JSON.stringify(newFilters));

    if (params.text !== undefined) {
      if (searchDebounceTimeout.current) clearTimeout(searchDebounceTimeout.current);
      searchDebounceTimeout.current = setTimeout(() => {
        filterMutation.mutate({ data: newFilters });
      }, 500);
    } else {
      filterMutation.mutate({ data: newFilters });
    }
  };

  const { sorting, setSorting, updatedColumns } = sortedTable(
    columnsWithDelete,
    ['created_at', 'is_enabled'],
    filterTableWrapper,
    initialData
  );

  let currentData: any[] = initialData;
  if (activeFilters.text && activeFilters.text.length > 0) {
    currentData = filterMutation.data && filterMutation.data.length > 0 ? filterMutation.data : [];
     }else {
    currentData = filterMutation.data && filterMutation.data.length > 0 ? filterMutation.data : initialData;
  }

  return (
    <div className="flex flex-col h-full w-full dark:bg-gray-900">
      <header className="p-6">
        <h1 className="text-3xl font-bold text-center text-blue-600">
          Itineraries Data
        </h1>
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
            onSearch={(col, txt) => filterTableWrapper({ column_search: col, text: txt })}
            searchValue={activeFilters.text || ''}
          />
        </div>

        <Link to="/admin/itineraries/create">
          <button className="mt-4 px-6 py-2 cursor-pointer rounded-2xl bg-blue-600 text-white font-semibold shadow-md hover:bg-blue-700 transition-all">
            Add Itinerary
          </button>
        </Link>
      </main>
    </div>
  );
}
