
import { createFileRoute } from '@tanstack/react-router'

import ReservationSummary from './-components/reservationSummary'
import {CardUserCount } from './-components/UserSummaryCount'
import { CruiseList } from './-components/CruiseSummary'
import { ChartReservations } from './-components/chartReservation'

import { queryOptions, useQuery } from "@tanstack/react-query";

export const Route = createFileRoute('/admin/')({
  component: RouteComponent,
})


export const reservationSummaryQuery = () => {
    return queryOptions({
        queryKey: ["reservationSummery"],
        queryFn: fetchReservationSummary,
    });
}

async function fetchReservationSummary() {

        const response = await fetch('http://localhost:8000/api/v0/reservation/summary', {
          method: 'GET',
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json',
          },
        })

        if (!response.ok) {
          throw new Error(`Errore nella richiesta: ${response.statusText}`)
        }

        return await response.json();
  
}
export const chartReservationsQuery = () => {
    return queryOptions({
        queryKey: ["chartReservations"],
        queryFn: fetchChartReservations,
    });
}


async function fetchChartReservations() {

            const response = await fetch('http://localhost:8000/api/v0/itinerary/reservations', {
              method: 'GET',
              credentials: 'include',
              headers: {
                'Content-Type': 'application/json',
              },
            })
    
            if (!response.ok) {
              throw new Error(`Errore nella richiesta: ${response.statusText}`)
            }
    
            return await response.json();
          }

export const userSummaryQuery = () => {
    return queryOptions({
        queryKey: ["userSummary"],
        queryFn: fetchUserSummary,
    });
}

async function fetchUserSummary() {
  
          const response = await fetch('http://localhost:8000/api/v0/users/count', {
            method: 'GET',
            credentials: 'include',
            headers: {
            'Content-Type': 'application/json',
            },
        })

        if (!response.ok) {
            throw new Error(`Errore nella richiesta: ${response.statusText}`)
        }

          return await response.json();
      }

export const cruiseSummaryQuery = () => {
    return queryOptions({
        queryKey: ["cruiseSummery"],
        queryFn: fetchCruiseSummary,
    });
}

async function fetchCruiseSummary() {

            const response = await fetch('http://localhost:8000/api/v0/cruise/summary', {
                method: 'GET',
                credentials: 'include',
                headers: {
                'Content-Type': 'application/json',
                },
            })
    
            if (!response.ok) {
                throw new Error(`Errore nella richiesta: ${response.statusText}`)
            }

          return await response.json();
  
}

function RouteComponent() {
    const { data : sumResData, isLoading : sumResLoading, error : sumResError } = useQuery(reservationSummaryQuery())
    const { data: chartData, isLoading: chartLoading, error: chartError } = useQuery(chartReservationsQuery())
    const { data: userSummaryData, isLoading: userSummaryLoading, error: userSummaryError} = useQuery(userSummaryQuery())
    const { data: cruiseSummaryData, isLoading: cruiseSummaryLoading, error: cruiseSummaryError } = useQuery(cruiseSummaryQuery())

    return (   
    <div className="p-4 space-y-6">
       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white p-4 shadow rounded-lg">  
              <ReservationSummary  data={sumResData} isLoading={sumResLoading} error={sumResError} />
            </div>
            <div className="bg-white p-4 shadow rounded-lg">
              <ChartReservations data={chartData} isLoading={chartLoading} error={chartError}/>
            </div>
        </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="bg-white p-4 shadow rounded-lg">
        <CardUserCount data={userSummaryData} isLoading={userSummaryLoading} error={userSummaryError} />
      </div>
      <div className="bg-white p-4 shadow rounded-lg">
        <CruiseList data={cruiseSummaryData} isLoading={cruiseSummaryLoading} error={cruiseSummaryError } />
      </div>
      </div>
    </div>
    
    )
}