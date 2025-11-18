import { Bar, BarChart, CartesianGrid,  XAxis, YAxis } from "recharts"
import { type ChartConfig, ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

type chartData = {
  continent: string,
  itineraries: {
    itinerary_name: string,
    count_reservations: number
  }[],
  tot_res: number
}

const chartConfig = {
  tot_res: {
    label: "Reservations",
    color: "#2563ebff",
  }
} satisfies ChartConfig

type Props = {
  data: chartData[] | undefined
  isLoading: boolean
  error: unknown
}

export function ChartReservations({ data, isLoading, error }: Props) {
  if (isLoading) return <div>Loading...</div>
  if (error) return <div>Error Loading Data</div>
  if (!data) return <div>No Data Available</div>
  return (
    <ChartContainer config={chartConfig} className="min-h-[200px] w-full p-0 mt-18">
      <BarChart data={data} >
        <CartesianGrid vertical={false} />
        <YAxis
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          interval={0}
          allowDecimals={false}
        />
        <XAxis
            dataKey="continent"
            tickLine={false}
            tickMargin={8}
            axisLine={false}
            interval={0}
            tickFormatter={(value) => value.length > 15 ? `${value.slice(0, 6)}...` : value }/>
        <ChartTooltip content={<ChartTooltipContent  />} />
        <ChartLegend content={<ChartLegendContent />} className="font-bold text-base"/>
        <Bar dataKey="tot_res" fill="var(--color-tot_res)" radius={4} />
      </BarChart>
    </ChartContainer>
  )
}