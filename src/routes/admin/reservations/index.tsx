import { useState,  useEffect } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import { deleteReservationMutationOptions, reservationsFilter, reservationsMarketing, statsRes } from '@/service/reservation-admin'
import { ChartPieDonut } from './-component/PieChartReservations'
import { ChartRadialGeneric, type RadialDataItem } from './-component/RadialChartTypeReservations'
import { ChartRadialShape } from './-component/RadialChartCabins'
import { SearchReservations } from '../-components/Search-reservations'
import ReservationListMarketing from './-component/Reservation-list-marketing'
import { ChartLine } from './-component/LIneChart'

export const Route = createFileRoute('/admin/reservations/')({
  component: RouteComponent,
  staticData: {
    bread: { title: "Reservations Dashboard" },
  },
})

export type StatsReservation = {
  cruises: {
    cruise_id: string
    name_cruise: string
    itinerary_name: string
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
  cabins: string[]        
  cancelled: boolean
  price: number
}

export type ReservationMarketingResponse = {
  total: number
  results: ReservationMarketing[]
}


function RouteComponent() {
  const [page, setPage] = useState(1)
  const limit = 9
  const skip = (page - 1) * limit

  const [selectedCruiseData, setSelectedCruiseData] = useState<any>()
  const [dataList, setDataList] = useState<any>()
  const queryClient = useQueryClient()

  // ------------------- DATI  ----------------------
  const deleteMutation = useMutation(deleteReservationMutationOptions());
  
  const { data: stats } = useQuery(statsRes())
  const { data: reservations } = useQuery(reservationsMarketing(skip, limit))
  const selectedItineraryName = selectedCruiseData && stats?.cruises?.find( (c: { cruise_id: any }) => c.cruise_id === selectedCruiseData.cruise_id )?.itinerary_name
  useEffect(() => {
  if (reservations) {
    setDataList(reservations)
  }
}, [reservations])

  // ------------------- MUTATION FILTRO ----------------------
  const filterMutation = useMutation(reservationsFilter())

  
// Effetto per caricare dati filtrati o generalI
useEffect(() => {
  const fetchData = async () => {
    const skip = (page - 1) * limit
    

    if (selectedCruiseData ) {
      const data = filterMutation.mutate({
        cruise_id: selectedCruiseData.cruise_id,
        skip,
        limit,
      }, {
        onSuccess: (data) => {
          setDataList(data)
          
        }
      })
      setDataList(data)
    } else {
      // lista totale
      const data = await queryClient.fetchQuery(reservationsMarketing(skip, limit))
      setDataList(data)
    }
  }

  fetchData()
}, [page, selectedCruiseData ])


const handleCruiseSelected = (_cruiseId?: string, cruiseData?: any ) => {
     setSelectedCruiseData(cruiseData)
    setPage(1) // resetta la pagina
}

const handlePageChange = async (newPage: number) => {
  setPage(newPage)
  const newSkip = (newPage - 1) * limit

  if (selectedCruiseData && reservations) {
    const filtered =  filterMutation.mutate({
      cruise_id: selectedCruiseData.cruise_id,
      skip: newSkip,
      limit,
    }, {
      onSuccess: (data) => {
        setDataList(data)
      }
    })
    setDataList(filtered)
  } else {
    const general = await queryClient.fetchQuery(reservationsMarketing(newSkip, limit)) //niente aggiornamento automatico
    setDataList(general)
  }
}

  const handleDelete = (id: string) => {
  if (selectedCruiseData) {
    deleteMutation.mutate(
      { reservation_id: id },
      {
        onSuccess: () => {
          queryClient.invalidateQueries(reservationsMarketing());
          const data = filterMutation.mutate({
        cruise_id: selectedCruiseData.cruise_id,
        skip,
        limit,
      }, {
        onSuccess: (data) => {
          setDataList(data)
        }
      })
          setDataList(data)
        },
      }
    );
  } else {
    deleteMutation.mutate(
      { reservation_id: id },
      {
        onSuccess: () => {
          queryClient.invalidateQueries(reservationsMarketing());
          const data =  queryClient.fetchQuery(reservationsMarketing(skip, limit))
          setDataList(data)
        },
      }
    );
  }
  };


  if (!stats) return <p className="text-center mt-10 text-gray-500">Loading stats...</p>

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

  const dateLineData = Object.entries(stats.tot_res_month).map(([month, count]) => ({
    month,
    value: Number(count),
  }))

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
  // @ts-ignore
  const cruisesList = stats.cruises.map((c) => ({
    cruise_id: c.cruise_id,
    name_cruise: c.name_cruise,
  }))



  return (
    <div className="flex flex-col w-full min-h-screen bg-slate-50 dark:bg-slate-950 p-5">
      <div className="flex flex-col w-full gap-6 pt-8 pb-4 px-8 lg:px-20">
        <h1 className="text-blue-600 text-4xl font-bold text-center">Reservations</h1>
        <div className="w-full flex flex-col lg:flex-row justify-end items-center -mt-10 py-10 gap-4">
          <SearchReservations cruises={cruisesList}onCruiseSelected={handleCruiseSelected} />
          
        </div>
      </div>

      <div className="flex flex-col lg:flex-row w-full px-8 lg:px-12 mt-0 gap-6">
        {/* ---------- Colonna sinistra ---------- */}
        <div className="w-full lg:w-[40%] grid grid-cols-1 sm:grid-cols-2 border-r border-gray-200 auto-rows-min self-start -mt-24 gap-4">
          {selectedCruiseData && (
            <ChartRadialShape
              title={selectedCruiseData.name_cruise}
              subtitle={`Booked: ${selectedCruiseData.booked_cabins} / ${selectedCruiseData.tot_cabins}`}
              label="Occupancy"
              value={selectedCruiseData.booked_cabins}
              total={selectedCruiseData.tot_cabins}
              color={
                selectedCruiseData.booked_cabins / selectedCruiseData.tot_cabins > 0.7
                  ? "#ef4444"
                  : "#09f560ff"
              }
              navigateTo={`/admin/reservations/${selectedCruiseData.cruise_id}`}
            />
          )}
          <ChartPieDonut
            title="Reservations by Cruise"
            subtitle="Total for each cruise"
            data={cruiseData}
            label="Reservations"
            highlightName={selectedCruiseData?.name_cruise || ""}
          />{console.log(selectedCruiseData? selectedCruiseData.name_cruise : "CRUISE NAME MISSING")}


          <ChartPieDonut
            title="Reservations by Itinerary"
            subtitle="Total for each itinerary"
            data={itineraryData}
            label="Reservations"
            highlightName={selectedItineraryName ? selectedItineraryName : ""}
          /> 


          <div
            className={`${
              !selectedCruiseData
                ? "col-span-1 sm:col-span-2 flex justify-center -mb-10": ""
            }`}
          >
            <div className={`${!selectedCruiseData ? "w-[60%]" : "w-full"}`}>
              <ChartRadialGeneric
                title="Reservations by Destination"
                subtitle="Total for each destination"
                data={destinationsData}
                label="Reservations"
              />
            </div>
          </div>

          <div className="col-span-1 sm:col-span-2 -mt-10">
            <ChartLine data={dateLineData} />
          </div>
        </div>

        {/* ---------- Colonna destra ---------- */}
        <div className="w-full lg:w-[70%] pl-8">
          <ReservationListMarketing
            reservations={dataList?.results || []}
            page={page}
            limit={limit}
            onPageChange={handlePageChange}
            total={dataList?.total}
            handleDelete = {handleDelete}
          />
        </div>
      </div>
    </div>
  )
}
