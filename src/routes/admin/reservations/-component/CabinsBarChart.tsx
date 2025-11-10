
import { Bar, BarChart, CartesianGrid, LabelList, XAxis, YAxis } from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"

interface CabinChartData {
  tipo: string
  tot: number
}

interface ChartBarLabelCabinsProps {
  chartData: CabinChartData[]
}

const chartConfig: ChartConfig = {
  desktop: {
    label: "Totale cabine",
    color: "var(--chart-2)",
  },
  mobile: {
    label: "Totale cabine",
    color: "var(--chart-2)",
  },
  label: {
    color: "var(--background)",
  },
}
export function ChartBarLabelCabins({ chartData }: ChartBarLabelCabinsProps) {
  return (
    <Card className="mx-auto w-full shadow-md rounded-lg overflow-hidden px-6  gap-2">
      <CardHeader className="pb-1">
        <CardTitle className="text-base font-semibold">Reservations stats by cabin type</CardTitle>
        <CardDescription className="text-sm text-gray-500">
          Total of cabins booked for each type
        </CardDescription>
      </CardHeader>
      <CardContent className="p-2 h-[130px]">
        <ChartContainer config={chartConfig} className="h-full w-full">
          <BarChart
            data={chartData}
            layout="vertical"
            margin={{ top: 0, right: 200, left: 0, bottom: 0 }}
            className="h-full w-full"
          >
            <CartesianGrid horizontal={false} strokeDasharray="3 3"  />
            <YAxis
              dataKey="tipo"
              type="category"
              tickLine={false}
              axisLine={false}
              width={80}
              tick={{ fontSize: 12, fill: "#4B5563" }}
            />
            <XAxis dataKey="tot" type="number" hide  />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="line" />}
            />
            <Bar dataKey="tot" layout="vertical" fill="#60A5FA" radius={4} >
              <LabelList
                dataKey="tot"
                position="right"
                offset={7}
                className="fill-foreground"
                fontSize={12}  // aumentata dimensione per leggere valori bassi
              />
            </Bar>
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}