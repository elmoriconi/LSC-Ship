import { createFileRoute } from "@tanstack/react-router"
import { useQuery, useQueryClient } from "@tanstack/react-query"
import { cabinsCruise } from "@/service/reservation-admin"
import { CabinChart } from "./-component/CabinsMap"
import { ChartBarLabelCabins } from "./-component/CabinsBarChart"

export const Route = createFileRoute("/admin/reservations/$CruiseIdForReservations")({
  loader: async ({ params, context: { queryClient } }) => {
    // Prefetch dei dati nel loader
    await queryClient.ensureQueryData(cabinsCruise(params.CruiseIdForReservations))
    return { CruiseIdForReservations: params.CruiseIdForReservations }
  },
  component: RouteComponent,
  staticData: {
    bread: { title: "Cabin Reservations" },
  },
})

function RouteComponent() {
  const queryClient = useQueryClient()
  const { CruiseIdForReservations } = Route.useLoaderData()
const { data, isLoading, error } = useQuery({
  ...cabinsCruise(CruiseIdForReservations),
  initialData: () =>
    queryClient.getQueryData(cabinsCruise(CruiseIdForReservations).queryKey)
})

  if (isLoading) return <p>Caricamento dati nave...</p>
  if (error) return <p>Errore: {(error as Error).message}</p>
  if (!data) return <p>Nessun dato disponibile</p>

  const cabins = data?.cabins ?? data?.ship?.cabins ?? []
    const chartData = [
    { tipo: "Singola", tot: data.tot_sing ?? 0 },
    { tipo: "Doppia", tot: data.tot_dop ?? 0 },
    { tipo: "Famigliare", tot: data.tot_fam ?? 0 },
  ]


  return (
    <div className="p-6 space-y-10">
    <header className="bg-white shadow-md rounded-lg p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 className="text-3xl font-extrabold text-blue-600 mb-2 sm:mb-0">
          {data.name_cruise}
        </h2>
        <p className="text-gray-600 text-sm sm:text-base">
          Nave: <strong className="text-blue-600">{data.ship?.name_ship}</strong> — 
          Totali: <strong className="text-blue-600">{data.tot_cabins}</strong> cabine
        </p>
      </div>
      <div className="mt-4 sm:mt-0 flex gap-4">
        <span className="px-3 py-1 rounded-full bg-green-100 text-green-800 text-sm font-semibold">
          {data.available_cabins} disponibili
        </span>
        <span className="px-3 py-1 rounded-full bg-red-100 text-red-800 text-sm font-semibold">
          {data.booked_cabins} prenotate
        </span>
      </div>
    </header>

      <div className="flex flex-row  w-full max-w-7xl mx-auto gap-26  justify-beetween">
          <CabinChart
            tot_cabins={data.tot_cabins}
            booked_cabins={data.booked_cabins}
            available_cabins={data.available_cabins}
            
          />
        
          <ChartBarLabelCabins
            chartData={chartData}
          />
        
      </div>


      <section>
        <h3 className="text-lg font-semibold mb-4">Dettagli cabine</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {cabins.map((cabin: any) => (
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
