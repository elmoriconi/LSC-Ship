import { Button } from "@/components/ui/button"
import { ReservationCardMarketing } from "./Reservation-card-marketing"
import type { ReservationMarketing } from ".."

type Props = {
  reservations: ReservationMarketing[]
  page: number
  limit: number
  total: number
  onPageChange: (page: number) => void
  handleDelete: (id: string) => void
}

export default function ReservationListMarketing({
  reservations,
  page,
  limit,
  total,
  onPageChange,
  handleDelete,
}: Props) {
  // Mostra solo i primi 9 elementi per sicurezza 
  const displayedReservations = reservations.slice(0, 9)

  return (
    <div className="flex flex-col w-full p-6 bg-white rounded-3xl shadow-lg border border-gray-200 transition-all duration-300 hover:shadow-xl">
      {/* --- PAGINAZIONE --- */}
      <div className="dataTable-bottom flex flex-col sm:flex-row items-center justify-between gap-3 py-2 px-4 mb-6 bg-gray-100 dark:bg-slate-900 border-t border-gray-200 dark:border-slate-800 rounded-3xl shadow-inner">
        <div className="dataTable-info text-sm font-medium text-gray-600 dark:text-gray-400">
          Total{" "}
          <span className="font-semibold text-blue-600 dark:text-blue-400">
            {total}
          </span>{" "}
          Results
        </div>

        <h2 className="text-2xl align-center font-bold text-blue-600 text-center">
        Reservation List
      </h2>

        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            disabled={page === 1}
            onClick={() => onPageChange(page - 1)}
            className="hover:bg-blue-50 dark:hover:bg-slate-800 transition-colors duration-200"
          >
            ← Prev
          </Button>

          <span className="text-gray-700 dark:text-gray-300 text-sm font-medium px-2">
            Page{" "}
            <span className="text-blue-600 dark:text-blue-400 font-semibold">
              {page}
            </span>
          </span>

          <Button
            variant="outline"
            disabled={!reservations || Math.floor(total / limit)  === page}
            onClick={() => onPageChange(page + 1)}
            className="hover:bg-blue-50 dark:hover:bg-slate-800 transition-colors duration-200"
          >
            Next →
          </Button>
        </div>
      </div>

      {/* --- CARD GRID --- */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-4 pb-10">
        {displayedReservations?.length ? (
          displayedReservations.map((res) => (
            <ReservationCardMarketing
              key={res.reservation_id}
              reservation={res}
              handleDelete={handleDelete}
            />
          ))
        ) : (
          <p className="text-center text-gray-500 dark:text-gray-400 col-span-full py-10 text-lg italic">
            No reservations found
          </p>
        )}
      </div>
    </div>
  )
}