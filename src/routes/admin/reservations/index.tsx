import { useState, useEffect, useRef } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import { LayoutGrid, LayoutList } from 'lucide-react'

import { reservationsMarketing, statsRes } from '@/service/reservation-admin'
import { ChartPieDonut } from './-component/PieChartReservations'
import { ChartRadialGeneric, type RadialDataItem } from './-component/RadialChartTypeReservations'
import { ChartRadialShape } from './-component/RadialChartCabins'
import { SearchReservations } from '../-components/Search-reservations'
import ReservationListMarketing from './-component/Reservation-list-marketing'
import { ChartLine } from './-component/LIneChart'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

export const Route = createFileRoute('/admin/reservations/')({
  component: RouteComponent,
  staticData: {
    bread: { title: "Reservations Dashboard" },
  },
})

type StatsReservation = {
  cruises: {
    cruise_id: string
    name_cruise: string
    date: string
    count_reservations: number
  }[]
  itineraries: {
    itinerary_id: string
    itinerary_name: string
    count_reservations: number
  }[]
  destinations: {
    type_destination: string
    count_reservations: number
  }[]
  tot_res: number
  tot_res_div: number
  tot_res_rom: number
  tot_res_month: Record<string, number>
}

export type ReservationMarketing = {
  customer_email: string
  reservation_id: string
  name_cruise: string
  cabins: { num: string }[]
  cancelled: boolean
  price: number
}

function RouteComponent() {
  const [layout, setLayout] = useState<'chart' | 'default'>('chart')

  // ------------------- DATI PAGINAZIONE ----------------------
  const [page, setPage] = useState(1)
  const limit = 12
  const skip = (page - 1) * limit

  const listContainerRef = useRef<HTMLDivElement>(null)
  const lastScrollPos = useRef<number>(0)

  const { data: reservations } = useQuery(reservationsMarketing(skip, limit))

  const handlePageChange = (newPage: number) => {
    if (listContainerRef.current) {
      lastScrollPos.current = listContainerRef.current.scrollTop
    }
    setPage(newPage)
  }

  useEffect(() => {
    if (listContainerRef.current) {
      listContainerRef.current.scrollTo({
        top: lastScrollPos.current,
        behavior: "auto",
      })
    }
  }, [reservations])




  // ------------------- DATI STATISTICHE ----------------------
  const { data: stats } = useQuery(statsRes())
  const [_selectedCruise, setSelectedCruise] = useState<string | undefined>()
  const [dataCruise, setDataCruise] = useState<any | undefined>()

  if (!stats)
    return <p className="text-center mt-10 text-gray-500">Loading stats...</p>

  // ------------------- COLORI ----------------------
  const generateShades = (hue: number, count: number) => {
    const saturation = 70
    const minLight = 30
    const maxLight = 90
    const step = (maxLight - minLight) / Math.max(count - 0, 0)
    return Array.from({ length: count }, (_, i) => {
      const lightness = maxLight - step * i
      return `hsl(${hue}, ${saturation}%, ${lightness}%)`
    })
  }

  // ------------------- DATI GRAFICI ----------------------
  // @ts-ignore
  const cruiseData = stats.cruises?.map((c, i) => ({
    name: c.name_cruise,
    value: c.count_reservations,
    fill: generateShades(220, stats.cruises.length)[i],
  }))

  const dateCruiseData = Object.entries(stats.tot_res_month).map(([month, count], i) => ({
      name: month,
      value: Number(count),
      fill: generateShades(30, 12)[i],
    })
  )

  const dateLineData = Object.entries(stats.tot_res_month).map(([month, count]) => ({
      month,
      value: Number(count),
    })
  )

  // @ts-ignore
  const itineraryData = stats.itineraries?.map((i, index) => ({
    name: i.itinerary_name,
    value: i.count_reservations,
    fill: generateShades(120, stats.itineraries.length)[index],
  }))

  const destinationsData: RadialDataItem[] = [
    { name: "Divertente", value: stats.tot_res_div, fill: "#a1e5f6ff" },
    { name: "Romantica", value: stats.tot_res_rom, fill: "#3c5ad0ff" },
  ]
  
  const cruisesList = stats.cruises.map((c: { cruise_id: any; name_cruise: any }) => ({
    cruise_id: c.cruise_id,
    name_cruise: c.name_cruise,
  }))

  const handleCruiseSelected = (cruiseId?: string, data?: any) => {
    setSelectedCruise(cruiseId)
    setDataCruise(data)
  }

  // ------------------- LAYOUT ----------------------
  return (
    <div className="flex flex-col w-full min-h-screen bg-slate-50 dark:bg-slate-950">
      

    {/* ---------- HEADER ---------- */}
      <div className="flex flex-col w-full gap-6 pt-8 pb-4 px-8 lg:px-20">
        {/* ---------- TITOLO ---------- */}
        <h1 className="text-blue-600 text-4xl font-bold text-center">
          Reservations
        </h1>
        <div className="flex justify-start">
          <ToggleGroup
            variant="outline"
            type="single"
            onValueChange={v => v && setLayout(v as 'chart' | 'default')}
            defaultValue={layout}
            className="rounded-xl border border-gray-300 bg-white shadow-sm dark:bg-gray-800 dark:border-gray-700 flex">
            <ToggleGroupItem
              value="chart"
              className="px-4 py-2 hover:bg-blue-50 dark:hover:bg-blue-900 transition-colors">
              <LayoutGrid className="h-5 w-5 text-blue-600" />
            </ToggleGroupItem>
            <ToggleGroupItem
              value="default"
              className="px-4 py-2 hover:bg-blue-50 dark:hover:bg-blue-900 transition-colors">
              <LayoutList className="h-5 w-5 text-blue-600" />
            </ToggleGroupItem>
          </ToggleGroup>
        </div>

        {/* ---------- FILTRI ---------- */}
        <div className="w-full flex flex-col lg:flex-row justify-end items-center -mt-10 py-10 gap-4">
          <SearchReservations cruises={cruisesList} onCruiseSelected={handleCruiseSelected}/>
        </div>
      </div>

      {layout === 'chart' ? (
        <>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 px-8 lg:px-12">
            <div className="lg:col-span-2 -mt-10 pl-10 border-r border-gray-200">
              <ChartLine data={dateLineData} />
            </div>

            <div className="lg:col-span-1 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {dataCruise && (
                <ChartRadialShape
                  title={dataCruise.name_cruise}
                  subtitle={`Booked: ${dataCruise.booked_cabins} / ${dataCruise.tot_cabins}`}
                  label="Occupancy"
                  value={dataCruise.booked_cabins}
                  total={dataCruise.tot_cabins}
                  color={
                    dataCruise.booked_cabins / dataCruise.tot_cabins > 0.7 ? "#ef4444": "#09f560ff"}
                  navigateTo={`/admin/cruises/${dataCruise.cruise_id}`}/>
              )}

              <ChartPieDonut
                title="Prenotazioni per Crociera"
                subtitle="Totale per ogni crociera"
                data={cruiseData}
                label="Reservations"
                highlightName={dataCruise?.name_cruise || ""}
              />



              <ChartPieDonut
                title="Prenotazioni per Itinerario"
                subtitle="Totale per ogni itinerario"
                data={itineraryData}
                label="Reservations"
              />

              <ChartRadialGeneric
                title="Prenotazioni per Destinazione"
                subtitle="Totale per ogni destinazione"
                data={destinationsData}
                label="Reservations"
              />
            </div>
          </div>

          <div ref={listContainerRef} className="px-8 lg:px-12 mt-8">
            <ReservationListMarketing
              reservations={reservations || []}
              page={page}
              limit={limit}
              onPageChange={handlePageChange}
            />
          </div>
        </>
      ) : (
        <div className="flex flex-col lg:flex-row w-full px-8 lg:px-12 mt-0">
          <div className="w-full lg:w-1/3 grid grid-cols-1 sm:grid-cols-2 border-r border-gray-200 auto-rows-min self-start -mt-30">
            {dataCruise && (
              <ChartRadialShape
                title={dataCruise.name_cruise}
                subtitle={`Booked: ${dataCruise.booked_cabins} / ${dataCruise.tot_cabins}`}
                label="Occupancy"
                value={dataCruise.booked_cabins}
                total={dataCruise.tot_cabins}
                color={
                  dataCruise.booked_cabins / dataCruise.tot_cabins > 0.7
                    ? "#ef4444"
                    : "#09f560ff"
                }
                navigateTo={`/admin/cruises/${dataCruise.cruise_id}`}
              />
            )}

            <ChartPieDonut
              title="Prenotazioni per Crociera"
              subtitle="Totale per ogni crociera"
              data={cruiseData}
              label="Reservations"
              highlightName={dataCruise?.name_cruise || ""}
            />

            <ChartPieDonut
              title="Prenotazioni per Mese"
              subtitle="Totale prenotazioni per mese"
              data={dateCruiseData}
              label="Reservations"
            />

            <ChartPieDonut
              title="Prenotazioni per Itinerario"
              subtitle="Totale per ogni itinerario"
              data={itineraryData}
              label="Reservations"
            />

            <ChartRadialGeneric
              title="Prenotazioni per Destinazione"
              subtitle="Totale per ogni destinazione"
              data={destinationsData}
              label="Reservations"
            />
          </div>

          <div ref={listContainerRef} className="w-full lg:w-2/3 pl-8">
            <ReservationListMarketing
              reservations={reservations || []}
              page={page}
              limit={limit}
              onPageChange={handlePageChange}
            />
          </div>
        </div>
      )}
    </div>
  )
}
