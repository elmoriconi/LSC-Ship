import { usersQueryOptions} from '@/service/user-admin'
import { createFileRoute, Link } from '@tanstack/react-router'
import { queryClient } from '@/integrations/tanstack-query/root-provider'
import { useSuspenseQuery } from '@tanstack/react-query'
import { DataTable } from '../-components/DataTable'
import { columnsUser } from '../-components/columnsUser'
import { useState } from 'react'
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from '@/components/ui/select'

export const Route = createFileRoute('/admin/users/')({
  loader: () => queryClient.ensureQueryData(usersQueryOptions()),
  component: RouteComponent,
  pendingComponent : () => <div>Loading...</div>,
})

function RouteComponent() {
  const {data} = useSuspenseQuery(usersQueryOptions())
  const [userTypeFilter, setUserTypeFilter] = useState("all")
  

  const filteredData = data.filter((user: any) => {
    if (userTypeFilter === "all") return true
    return user.type_user.toLowerCase() === userTypeFilter.toLowerCase()
  })
  
  console.log(filteredData)

  return (
    <div className="flex flex-col h-full w-full dark:bg-gray-900">
      <header className="p-6 flex flex-col gap-4 items-center">
        <h1 className="text-3xl font-bold text-center text-blue-600">Admin Users</h1>
      </header>

      <main className="flex-1 p-6 overflow-auto">
        <div className="flex-1 w-full bg-white dark:bg-gray-950 rounded-2xl shadow-lg p-6">
        <Select value={userTypeFilter} onValueChange={(value) => setUserTypeFilter(value)}>
          <SelectTrigger className="w-[200px]">
            <SelectValue placeholder="Filter by type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All</SelectItem>
            <SelectItem value="Admin">Admin</SelectItem>
            <SelectItem value="Marketing">Marketing</SelectItem>
            <SelectItem value="Customer">Customer</SelectItem>
          </SelectContent>
        </Select>
          <DataTable columns={columnsUser} data={filteredData}column_filter="email"message_filter="Search by email"/>
        </div>

        <Link to="/admin/users/create">
          <button className="mt-4 px-6 py-2 rounded-2xl bg-blue-600 text-white font-semibold shadow-md hover:bg-blue-700 transition-all">
            Crea nuovo admin | marketing
          </button>
        </Link>
      </main>
    </div>
  )
}
