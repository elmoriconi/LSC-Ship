import { createFileRoute, Link } from '@tanstack/react-router';
import { useMutation, useQuery } from '@tanstack/react-query';
import { DataTable } from '../-components/DataTable';
import { columnsUser } from '../-components/columnsUser';
import { usersQueryOptions, filterUserMutationOptions, deleteUserMutationOptions } from '@/service/user-admin';
import { useEffect, useRef, useState } from 'react';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select';
import { queryClient } from '@/integrations/tanstack-query/root-provider';

export const Route = createFileRoute('/admin/users/')({
  loader: () => usersQueryOptions(),
  component: RouteComponent,
  pendingComponent: () => <div>Loading...</div>,
  staticData: { bread: { title: "Users Dashboard" } },
});

function RouteComponent() {
  const { data: initialData = [] } = useQuery(usersQueryOptions());
  const filterMutation = useMutation(filterUserMutationOptions());
  const deleteMutation = useMutation(deleteUserMutationOptions());

  const getStoredFilters = () => {
    try {
      const stored = localStorage.getItem("userFilters");
      return stored ? JSON.parse(stored) : {};
    } catch {
      return {};
    }
  };

  const [activeFilters, setActiveFilters] = useState<{ column_search?: string; text?: string; type_user?: string }>({});
  const didApplyInitialFilters = useRef(false);
  const searchDebounceTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const stored = getStoredFilters();
    if (stored && Object.keys(stored).length > 0) {
      setActiveFilters(stored);
      if (stored.text) filterMutation.mutate({ data: stored });
    }
  }, []);

  useEffect(() => {
    if (Object.keys(activeFilters).length > 0 && !didApplyInitialFilters.current) {
      didApplyInitialFilters.current = true;
      filterMutation.mutate({ data: activeFilters });
    }
  }, [activeFilters]);

  // Delete centralizzato
  const handleDelete = (id: string) => {
    deleteMutation.mutate({ user_id: id }, {
      onSuccess: () => {
        queryClient.invalidateQueries(usersQueryOptions());
        filterMutation.mutate({ data: activeFilters });
      }
    });
  };

  const columnsWithDelete = columnsUser.map(col => {
    if ('accessorKey' in col && col.accessorKey === "actions") {
      return { ...col, meta: { handleDelete } };
    }
    return col;
  });
  const filterTableWrapper = (params: { column_search?: string; text?: string; type_user?: string }) => {
    const newFilters = { ...activeFilters, ...params };
    if (newFilters.type_user === "all") delete newFilters.type_user;

    const filtersChanged =
      newFilters.column_search !== activeFilters.column_search ||
      newFilters.text !== activeFilters.text ||
      newFilters.type_user !== activeFilters.type_user;

    if (!filtersChanged) return;

    setActiveFilters(newFilters);
    localStorage.setItem("userFilters", JSON.stringify(newFilters));

    if (params.text !== undefined) {
      if (searchDebounceTimeout.current) clearTimeout(searchDebounceTimeout.current);
      searchDebounceTimeout.current = setTimeout(() => {
        filterMutation.mutate({ data: newFilters });
      }, 500);
    } else {
      filterMutation.mutate({ data: newFilters });
    }
  };
  // let currentData: any[] = initialData;
  // if (activeFilters.text && activeFilters.text.length > 0) {
  //   currentData = filterMutation.data && filterMutation.data.length > 0 ? filterMutation.data : [];
  //    }else {
  //   currentData = filterMutation.data && filterMutation.data.length > 0 ? filterMutation.data : initialData;
  // }

  let currentData = initialData;
  if (activeFilters.text && activeFilters.text.length > 0) {
    currentData = filterMutation.data?.length ? filterMutation.data : [];
  } else if (activeFilters.type_user && activeFilters.type_user !== "all") {
    currentData = filterMutation.data?.length ? filterMutation.data : initialData;
  }

  return (
    <div className="flex flex-col h-full w-full dark:bg-gray-900">
      <header className="p-6 flex flex-col gap-4 items-center">
        <h1 className="text-3xl font-bold text-center text-blue-600">Users Data</h1>
      </header>

      <main className="flex-1 p-6 overflow-auto">
        <div className="flex-1 w-full bg-white dark:bg-gray-950 rounded-2xl shadow-lg p-6">
          <Select
            value={activeFilters.type_user || "all"}
            onValueChange={(val) => filterTableWrapper({ type_user: val })}
          >
            <SelectTrigger className="w-[200px] cursor-pointer">
              <SelectValue placeholder="Filter by type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="admin">Admin</SelectItem>
              <SelectItem value="marketing">Marketing</SelectItem>
              <SelectItem value="customer">Customer</SelectItem>
            </SelectContent>
          </Select>

          <DataTable
            columns={columnsWithDelete}
            data={currentData}
            column_filter="email"
            message_filter="Search by email"
            onSearch={(col, txt) => filterTableWrapper({ column_search: col, text: txt })}
            searchValue={activeFilters.text || ""}
          />
        </div>

        <Link to="/admin/users/create">
          <button className="mt-4 px-6 py-2 cursor-pointer rounded-2xl bg-blue-600 text-white font-semibold shadow-md hover:bg-blue-700 transition-all">
            Create Admin/Marketing Account
          </button>
        </Link>
      </main>
    </div>
  );
}
