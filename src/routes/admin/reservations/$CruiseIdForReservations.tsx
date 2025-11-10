
import { createFileRoute } from "@tanstack/react-router"
import { mockCabinReservations } from "./-component/mockdata"
import { CabinChart } from "./-component/CabinsMap"

export const Route = createFileRoute(
  "/admin/reservations/$CruiseIdForReservations"
)({
  component: RouteComponent,
  staticData: {
    bread: { title: "Cabin Reservations" },
  },
})

export type CabinLimitInfo = {
  id: string
  num: string
  available: boolean
  type_cabin: "singola" | "doppia" | "famigliare" | string
}

export type CabinReservationsStats = {
  name_cruise: string
  cruise_id: string
  tot_cabins: number
  booked_cabins: number
  available_cabins: number
}

export type CabinReservations = CabinReservationsStats & {
  name_ship: string
  ship_id: string
  cabins: CabinLimitInfo[]
}

function RouteComponent() {
  const data: CabinReservations = mockCabinReservations

  return (
    <div className="p-6 space-y-10">

      <header>
        <h2 className="text-2xl font-bold mb-2">{data.name_cruise}</h2>
        <p className="text-gray-600">
          Nave: <strong>{data.name_ship}</strong> — Totali:{" "}
          <strong>{data.tot_cabins}</strong> cabine
        </p>
      </header>

      {/* --------GRAFICI-------- */}
      <CabinChart
        tot_cabins={data.tot_cabins}
        booked_cabins={data.booked_cabins}
        available_cabins={data.available_cabins}
      />

      {/* --------DETTAGLI CABINE-------- */}
      <section>
        <h3 className="text-lg font-semibold mb-4">Dettagli cabine</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {data.cabins.map((cabin) => (
            <div
              key={cabin.id}
              className={`p-4 rounded-lg shadow border transition ${
                cabin.available
                  ? "bg-green-100 border-green-300 hover:bg-green-200"
                  : "bg-red-100 border-red-300 hover:bg-red-200"
              }`}
            >
              <p className="font-semibold">Cabina {cabin.num}</p>
              <p className="text-sm text-gray-700">
                Tipo: {cabin.type_cabin.toUpperCase()}
              </p>
              <p
                className={`text-sm font-medium ${
                  cabin.available ? "text-green-700" : "text-red-700"
                }`}
              >
                {cabin.available ? "Disponibile" : "Prenotata"}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
