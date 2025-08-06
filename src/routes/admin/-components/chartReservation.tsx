

import { Bar, BarChart, CartesianGrid, XAxis } from "recharts"
import { ChartLegend, ChartLegendContent } from "@/components/ui/chart"
import { type ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"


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

type Props = {
  data: chartData[] | undefined
  isLoading: boolean
  error: unknown
}

export function ChartReservations({ data, isLoading, error }: Props) {
  
  if (isLoading) return <div>Caricamento...</div>
  if (error) return <div>Errore nel caricamento dei dati</div>
  if (!data) return <div>Nessun dato disponibile</div>

    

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
