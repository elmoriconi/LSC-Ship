

import { Bar, BarChart, CartesianGrid, XAxis } from "recharts"
import { ChartLegend, ChartLegendContent } from "@/components/ui/chart"
import { type ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { useEffect, useState } from "react"

type chartData = {
    itinerary_name: string,
    count_reservations: number
}


const chartConfig = {
  count_reservations: {
    label: "prenotazioni",
    color: "#2563eb",
  },

} satisfies ChartConfig

export function ChartReservations() {

      const [data, setData] = useState<chartData[]>([])
      const [error, setError] = useState<string | null>(null)
    
      useEffect(() => {
        async function fetchData() {
    
          try {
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
    
            const json: chartData[] = await response.json()
            setData(json)
            console.log("GRAFICO DATA",data)
          } catch (err: any) {
            setError(err.message)
          }  
        }
    
        fetchData()
      }, [])
    
      
      if (error) return <p>Errore: {error}</p>
    

  return (
    <ChartContainer config={chartConfig} className="min-h-[200px] w-full p-4 mt-8">
      <BarChart accessibilityLayer data={data}>
        <CartesianGrid vertical={false} />
        <XAxis
            dataKey="itinerary_name"
            tickLine={false}
            tickMargin={10}
            axisLine={false}
            tickFormatter={(value)=>  value.length > 15 ? `${value.slice(0, 12)}...` : value }
        />
        <ChartTooltip content={<ChartTooltipContent />} />
        <ChartLegend content={<ChartLegendContent />} />
        
        <Bar dataKey="count_reservations" fill="var(--color-count_reservations)" radius={4} />
       
      </BarChart>
    </ChartContainer>
  )
}
