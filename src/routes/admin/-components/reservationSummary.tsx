'use client'

import { useEffect, useState } from 'react'
import { columns } from './columns'
import { type Payment } from './columns'
import { DataTable } from './DataTable'


export default function SummaryReservation() {
  const [data, setData] = useState<Payment[]>([])
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchData() {

      try {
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

        const json: Payment[] = await response.json()
        setData(json)
      } catch (err: any) {
        setError(err.message)
      }  
    }

    fetchData()
  }, [])

  
  if (error) return <p>Errore: {error}</p>

  return (
    <div className="container mx-auto py-10">
      <DataTable columns={columns} data={data} />
    </div>
  )
}
