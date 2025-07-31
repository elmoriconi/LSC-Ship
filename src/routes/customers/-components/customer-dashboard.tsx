import React from "react"
import { columns, type Reservations } from "./columns"
import { DataTable } from "../../../components/data-table"
import FilterDropdown from "../../../components/filter-dropdown"
import { LayoutGrid, LayoutList } from "lucide-react"

const reservationsData: Reservations[] = [
    {
    name: "ciao",
    itinerary: "ciaociao",
    date_start: new Date("2002-12-17T03:24:00"),
    date_end: new Date(),
    status: "Active",
    price: 760
    },
    {
    name: "uno",
    itinerary: "uno",
    date_start: new Date(),
    date_end: new Date(),
    status: "Passed",
    price: 1000
    },
    {
    name: "due",
    itinerary: "due",
    date_start: new Date(),
    date_end: new Date(),
    status: "Cancelled",
    price: 980
    },
    {
    name: "abcdefgh",
    itinerary: "due",
    date_start: new Date("1995-12-17T03:24:00"),
    date_end: new Date(),
    status: "Cancelled",
    price: 980
    },
    
        {
    name: "ciao",
    itinerary: "ciaociao",
    date_start: new Date("2002-12-17T03:24:00"),
    date_end: new Date(),
    status: "Active",
    price: 760
    },
    {
    name: "uno",
    itinerary: "uno",
    date_start: new Date(),
    date_end: new Date(),
    status: "Passed",
    price: 1000
    },
    {
    name: "due",
    itinerary: "due",
    date_start: new Date(),
    date_end: new Date(),
    status: "Cancelled",
    price: 980
    },
    {
    name: "abcdefgh",
    itinerary: "due",
    date_start: new Date("1995-12-17T03:24:00"),
    date_end: new Date(),
    status: "Cancelled",
    price: 980
    },    {
    name: "ciao",
    itinerary: "ciaociao",
    date_start: new Date("2002-12-17T03:24:00"),
    date_end: new Date(),
    status: "Active",
    price: 760
    },
    {
    name: "uno",
    itinerary: "uno",
    date_start: new Date(),
    date_end: new Date(),
    status: "Passed",
    price: 1000
    },
    {
    name: "due",
    itinerary: "due",
    date_start: new Date(),
    date_end: new Date(),
    status: "Cancelled",
    price: 980
    },
    {
    name: "abcdefgh",
    itinerary: "due",
    date_start: new Date("1995-12-17T03:24:00"),
    date_end: new Date(),
    status: "Cancelled",
    price: 980
    },    {
    name: "ciao",
    itinerary: "ciaociao",
    date_start: new Date("2002-12-17T03:24:00"),
    date_end: new Date(),
    status: "Active",
    price: 760
    },
    {
    name: "uno",
    itinerary: "uno",
    date_start: new Date(),
    date_end: new Date(),
    status: "Passed",
    price: 1000
    },
    {
    name: "due",
    itinerary: "due",
    date_start: new Date(),
    date_end: new Date(),
    status: "Cancelled",
    price: 980
    },
    {
    name: "abcdefgh",
    itinerary: "due",
    date_start: new Date("1995-12-17T03:24:00"),
    date_end: new Date(),
    status: "Cancelled",
    price: 980
    },    {
    name: "ciao",
    itinerary: "ciaociao",
    date_start: new Date("2002-12-17T03:24:00"),
    date_end: new Date(),
    status: "Active",
    price: 760
    },
    {
    name: "uno",
    itinerary: "uno",
    date_start: new Date(),
    date_end: new Date(),
    status: "Passed",
    price: 1000
    },
    {
    name: "due",
    itinerary: "due",
    date_start: new Date(),
    date_end: new Date(),
    status: "Cancelled",
    price: 980
    },
    {
    name: "abcdefgh",
    itinerary: "due",
    date_start: new Date("1995-12-17T03:24:00"),
    date_end: new Date(),
    status: "Cancelled",
    price: 980
    },    {
    name: "ciao",
    itinerary: "ciaociao",
    date_start: new Date("2002-12-17T03:24:00"),
    date_end: new Date(),
    status: "Active",
    price: 760
    },
    {
    name: "uno",
    itinerary: "uno",
    date_start: new Date(),
    date_end: new Date(),
    status: "Passed",
    price: 1000
    },
    {
    name: "due",
    itinerary: "due",
    date_start: new Date(),
    date_end: new Date(),
    status: "Cancelled",
    price: 980
    },
    {
    name: "abcdefgh",
    itinerary: "due",
    date_start: new Date("1995-12-17T03:24:00"),
    date_end: new Date(),
    status: "Cancelled",
    price: 980
    },    {
    name: "ciao",
    itinerary: "ciaociao",
    date_start: new Date("2002-12-17T03:24:00"),
    date_end: new Date(),
    status: "Active",
    price: 760
    },
    {
    name: "uno",
    itinerary: "uno",
    date_start: new Date(),
    date_end: new Date(),
    status: "Passed",
    price: 1000
    },
    {
    name: "due",
    itinerary: "due",
    date_start: new Date(),
    date_end: new Date(),
    status: "Cancelled",
    price: 980
    },
    {
    name: "abcdefgh",
    itinerary: "due",
    date_start: new Date("1995-12-17T03:24:00"),
    date_end: new Date(),
    status: "Cancelled",
    price: 980
    },    {
    name: "ciao",
    itinerary: "ciaociao",
    date_start: new Date("2002-12-17T03:24:00"),
    date_end: new Date(),
    status: "Active",
    price: 760
    },
    {
    name: "uno",
    itinerary: "uno",
    date_start: new Date(),
    date_end: new Date(),
    status: "Passed",
    price: 1000
    },
    {
    name: "due",
    itinerary: "due",
    date_start: new Date(),
    date_end: new Date(),
    status: "Cancelled",
    price: 980
    },
    {
    name: "abcdefgh",
    itinerary: "due",
    date_start: new Date("1995-12-17T03:24:00"),
    date_end: new Date(),
    status: "Cancelled",
    price: 980
    },    {
    name: "ciao",
    itinerary: "ciaociao",
    date_start: new Date("2002-12-17T03:24:00"),
    date_end: new Date(),
    status: "Active",
    price: 760
    },
    {
    name: "uno",
    itinerary: "uno",
    date_start: new Date(),
    date_end: new Date(),
    status: "Passed",
    price: 1000
    },
    {
    name: "due",
    itinerary: "due",
    date_start: new Date(),
    date_end: new Date(),
    status: "Cancelled",
    price: 980
    },
    {
    name: "abcdefgh",
    itinerary: "due",
    date_start: new Date("1995-12-17T03:24:00"),
    date_end: new Date(),
    status: "Cancelled",
    price: 980
    },    {
    name: "ciao",
    itinerary: "ciaociao",
    date_start: new Date("2002-12-17T03:24:00"),
    date_end: new Date(),
    status: "Active",
    price: 760
    },
    {
    name: "uno",
    itinerary: "uno",
    date_start: new Date(),
    date_end: new Date(),
    status: "Passed",
    price: 1000
    },
    {
    name: "due",
    itinerary: "due",
    date_start: new Date(),
    date_end: new Date(),
    status: "Cancelled",
    price: 980
    },
    {
    name: "abcdefgh",
    itinerary: "due",
    date_start: new Date("1995-12-17T03:24:00"),
    date_end: new Date(),
    status: "Cancelled",
    price: 980
    },    {
    name: "ciao",
    itinerary: "ciaociao",
    date_start: new Date("2002-12-17T03:24:00"),
    date_end: new Date(),
    status: "Active",
    price: 760
    },
    {
    name: "uno",
    itinerary: "uno",
    date_start: new Date(),
    date_end: new Date(),
    status: "Passed",
    price: 1000
    },
    {
    name: "due",
    itinerary: "due",
    date_start: new Date(),
    date_end: new Date(),
    status: "Cancelled",
    price: 980
    },
    {
    name: "abcdefgh",
    itinerary: "due",
    date_start: new Date("1995-12-17T03:24:00"),
    date_end: new Date(),
    status: "Cancelled",
    price: 980
    },    {
    name: "ciao",
    itinerary: "ciaociao",
    date_start: new Date("2002-12-17T03:24:00"),
    date_end: new Date(),
    status: "Active",
    price: 760
    },
    {
    name: "uno",
    itinerary: "uno",
    date_start: new Date(),
    date_end: new Date(),
    status: "Passed",
    price: 1000
    },
    {
    name: "due",
    itinerary: "due",
    date_start: new Date(),
    date_end: new Date(),
    status: "Cancelled",
    price: 980
    },
    {
    name: "abcdefgh",
    itinerary: "due",
    date_start: new Date("1995-12-17T03:24:00"),
    date_end: new Date(),
    status: "Cancelled",
    price: 980
    },    {
    name: "ciao",
    itinerary: "ciaociao",
    date_start: new Date("2002-12-17T03:24:00"),
    date_end: new Date(),
    status: "Active",
    price: 760
    },
    {
    name: "uno",
    itinerary: "uno",
    date_start: new Date(),
    date_end: new Date(),
    status: "Passed",
    price: 1000
    },
    {
    name: "due",
    itinerary: "due",
    date_start: new Date(),
    date_end: new Date(),
    status: "Cancelled",
    price: 980
    },
    {
    name: "abcdefgh",
    itinerary: "due",
    date_start: new Date("1995-12-17T03:24:00"),
    date_end: new Date(),
    status: "Cancelled",
    price: 980
    },    {
    name: "ciao",
    itinerary: "ciaociao",
    date_start: new Date("2002-12-17T03:24:00"),
    date_end: new Date(),
    status: "Active",
    price: 760
    },
    {
    name: "uno",
    itinerary: "uno",
    date_start: new Date(),
    date_end: new Date(),
    status: "Passed",
    price: 1000
    },
    {
    name: "due",
    itinerary: "due",
    date_start: new Date(),
    date_end: new Date(),
    status: "Cancelled",
    price: 980
    },
    {
    name: "abcdefgh",
    itinerary: "due",
    date_start: new Date("1995-12-17T03:24:00"),
    date_end: new Date(),
    status: "Cancelled",
    price: 980
    },    {
    name: "ciao",
    itinerary: "ciaociao",
    date_start: new Date("2002-12-17T03:24:00"),
    date_end: new Date(),
    status: "Active",
    price: 760
    },
    {
    name: "uno",
    itinerary: "uno",
    date_start: new Date(),
    date_end: new Date(),
    status: "Passed",
    price: 1000
    },
    {
    name: "due",
    itinerary: "due",
    date_start: new Date(),
    date_end: new Date(),
    status: "Cancelled",
    price: 980
    },
    {
    name: "abcdefgh",
    itinerary: "due",
    date_start: new Date("1995-12-17T03:24:00"),
    date_end: new Date(),
    status: "Cancelled",
    price: 980
    },    {
    name: "ciao",
    itinerary: "ciaociao",
    date_start: new Date("2002-12-17T03:24:00"),
    date_end: new Date(),
    status: "Active",
    price: 760
    },
    {
    name: "uno",
    itinerary: "uno",
    date_start: new Date(),
    date_end: new Date(),
    status: "Passed",
    price: 1000
    },
    {
    name: "due",
    itinerary: "due",
    date_start: new Date(),
    date_end: new Date(),
    status: "Cancelled",
    price: 980
    },
    {
    name: "abcdefgh",
    itinerary: "due",
    date_start: new Date("1995-12-17T03:24:00"),
    date_end: new Date(),
    status: "Cancelled",
    price: 980
    },    {
    name: "ciao",
    itinerary: "ciaociao",
    date_start: new Date("2002-12-17T03:24:00"),
    date_end: new Date(),
    status: "Active",
    price: 760
    },
    {
    name: "uno",
    itinerary: "uno",
    date_start: new Date(),
    date_end: new Date(),
    status: "Passed",
    price: 1000
    },
    {
    name: "due",
    itinerary: "due",
    date_start: new Date(),
    date_end: new Date(),
    status: "Cancelled",
    price: 980
    },
    {
    name: "abcdefgh",
    itinerary: "due",
    date_start: new Date("1995-12-17T03:24:00"),
    date_end: new Date(),
    status: "Cancelled",
    price: 980
    },    {
    name: "ciao",
    itinerary: "ciaociao",
    date_start: new Date("2002-12-17T03:24:00"),
    date_end: new Date(),
    status: "Active",
    price: 760
    },
    {
    name: "uno",
    itinerary: "uno",
    date_start: new Date(),
    date_end: new Date(),
    status: "Passed",
    price: 1000
    },
    {
    name: "due",
    itinerary: "due",
    date_start: new Date(),
    date_end: new Date(),
    status: "Cancelled",
    price: 980
    },
    {
    name: "abcdefgh",
    itinerary: "due",
    date_start: new Date("1995-12-17T03:24:00"),
    date_end: new Date(),
    status: "Cancelled",
    price: 980
    },    {
    name: "ciao",
    itinerary: "ciaociao",
    date_start: new Date("2002-12-17T03:24:00"),
    date_end: new Date(),
    status: "Active",
    price: 760
    },
    {
    name: "uno",
    itinerary: "uno",
    date_start: new Date(),
    date_end: new Date(),
    status: "Passed",
    price: 1000
    },
    {
    name: "due",
    itinerary: "due",
    date_start: new Date(),
    date_end: new Date(),
    status: "Cancelled",
    price: 980
    },
    {
    name: "abcdefgh",
    itinerary: "due",
    date_start: new Date("1995-12-17T03:24:00"),
    date_end: new Date(),
    status: "Cancelled",
    price: 980
    },    {
    name: "ciao",
    itinerary: "ciaociao",
    date_start: new Date("2002-12-17T03:24:00"),
    date_end: new Date(),
    status: "Active",
    price: 760
    },
    {
    name: "uno",
    itinerary: "uno",
    date_start: new Date(),
    date_end: new Date(),
    status: "Passed",
    price: 1000
    },
    {
    name: "due",
    itinerary: "due",
    date_start: new Date(),
    date_end: new Date(),
    status: "Cancelled",
    price: 980
    },
    {
    name: "abcdefgh",
    itinerary: "due",
    date_start: new Date("1995-12-17T03:24:00"),
    date_end: new Date(),
    status: "Cancelled",
    price: 980
    },    {
    name: "ciao",
    itinerary: "ciaociao",
    date_start: new Date("2002-12-17T03:24:00"),
    date_end: new Date(),
    status: "Active",
    price: 760
    },
    {
    name: "uno",
    itinerary: "uno",
    date_start: new Date(),
    date_end: new Date(),
    status: "Passed",
    price: 1000
    },
    {
    name: "due",
    itinerary: "due",
    date_start: new Date(),
    date_end: new Date(),
    status: "Cancelled",
    price: 980
    },
    {
    name: "abcdefgh",
    itinerary: "due",
    date_start: new Date("1995-12-17T03:24:00"),
    date_end: new Date(),
    status: "Cancelled",
    price: 980
    },    {
    name: "ciao",
    itinerary: "ciaociao",
    date_start: new Date("2002-12-17T03:24:00"),
    date_end: new Date(),
    status: "Active",
    price: 760
    },
    {
    name: "uno",
    itinerary: "uno",
    date_start: new Date(),
    date_end: new Date(),
    status: "Passed",
    price: 1000
    },
    {
    name: "due",
    itinerary: "due",
    date_start: new Date(),
    date_end: new Date(),
    status: "Cancelled",
    price: 980
    },
    {
    name: "abcdefgh",
    itinerary: "due",
    date_start: new Date("1995-12-17T03:24:00"),
    date_end: new Date(),
    status: "Cancelled",
    price: 980
    },    {
    name: "ciao",
    itinerary: "ciaociao",
    date_start: new Date("2002-12-17T03:24:00"),
    date_end: new Date(),
    status: "Active",
    price: 760
    },
    {
    name: "uno",
    itinerary: "uno",
    date_start: new Date(),
    date_end: new Date(),
    status: "Passed",
    price: 1000
    },
    {
    name: "due",
    itinerary: "due",
    date_start: new Date(),
    date_end: new Date(),
    status: "Cancelled",
    price: 980
    },
    {
    name: "abcdefgh",
    itinerary: "due",
    date_start: new Date("1995-12-17T03:24:00"),
    date_end: new Date(),
    status: "Cancelled",
    price: 980
    },    {
    name: "ciao",
    itinerary: "ciaociao",
    date_start: new Date("2002-12-17T03:24:00"),
    date_end: new Date(),
    status: "Active",
    price: 760
    },
    {
    name: "uno",
    itinerary: "uno",
    date_start: new Date(),
    date_end: new Date(),
    status: "Passed",
    price: 1000
    },
    {
    name: "due",
    itinerary: "due",
    date_start: new Date(),
    date_end: new Date(),
    status: "Cancelled",
    price: 980
    },
    {
    name: "ultimo",
    itinerary: "ultimo",
    date_start: new Date("1995-12-17T03:24:00"),
    date_end: new Date(),
    status: "Cancelled",
    price: 980
    },
  ]

export default function CustomerDashboard() {
  const [filters, setFilters] = React.useState<{[key: string]: string}>({})
  const handleFilter = (field: string, value: string)  => {
    setFilters((prev) => ({...prev, [field]: value}))
  }

  return (
    <>
      <div className="sm:flex justify-end items-center mb-4">
        <div className="w-full max-w-full px-3 flex-0">
          <FilterDropdown label="Status" field="status" options={["Active", "Passed", "Cancelled"]} onFilter={handleFilter} />
        </div>
        <LayoutGrid />
        <LayoutList />
      </div>
        <div className="w-full max-w-full px-3 flex-0">
          <div className="relative flex flex-col min-w-0 break-words bg-white border-0 dark:bg-gray-950 dark:shadow-soft-dark-xl shadow-soft-xl rounded-2xl bg-clip-border">
            <DataTable columns={columns} data={reservationsData} filters={filters} />
          </div>
        </div>
    </>
  )
}