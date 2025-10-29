import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"
import { type ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

import { useState } from "react"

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
  const transformedData = data?.map(chartDataItem => {
    const row: Record<string, any> = {continent: chartDataItem.continent};
    chartDataItem.itineraries.forEach(itinerary => {
      row[itinerary.itinerary_name] = itinerary.count_reservations
    })
    return row
  }) ?? []
  const itineraryNames = Array.from(
    new Set(data?.flatMap(d => d.itineraries.map(it => it.itinerary_name)) ?? [])
  );
  if (isLoading) return <div>Loading...</div>
  if (error) return <div>Error Loading Data</div>
  if (!data) return <div>No Data Available</div>
  const [layout, setLayout] = useState<'tot_res' | 'each_it'>('tot_res')
  return (
    <>
      <div className="sm:flex flex-wrap justify-end items-center gap-4 px-8 -mb-8">
        <ToggleGroup
          variant="outline"
          type="single"
          onValueChange={value => value && setLayout(value as 'tot_res' | 'each_it')}
          className=" border-none bg-white  dark:bg-gray-800 dark:border-gray-700 flex"
        >
          <ToggleGroupItem
            value="each_it"
            className="px-6 py-2 hover:bg-blue-50 dark:hover:bg-blue-900 transition-colors 
                      data-[state=on]:bg-blue-600 border-none dark:data-[state=on]:bg-blue-600 data-[state=on]:text-white "
          >
            <p>Each itinerary</p>
          </ToggleGroupItem>

          <ToggleGroupItem
            value="tot_res"
            className="px-6 py-2 hover:bg-blue-50 dark:hover:bg-blue-900 transition-colors 
                      data-[state=on]:bg-blue-600 dark:data-[state=on]:bg-blue-600 data-[state=on]:text-white "
          >
            <p>Total</p>
          </ToggleGroupItem>
        </ToggleGroup>

      </div>
      {layout === "tot_res"
        ? (
          <ChartContainer config={chartConfig} className="min-h-[200px] w-full p-4 mt-8">
            <BarChart accessibilityLayer data={data}>
              <CartesianGrid vertical={false} />
              <YAxis
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                interval={1}
                allowDecimals={false}
              />
              <XAxis
                  dataKey="continent"
                  tickLine={false}
                  tickMargin={10}
                  axisLine={false}
                  tickFormatter={(value) => value.length > 15 ? `${value.slice(0, 6)}...` : value }/>
              <ChartTooltip content={<ChartTooltipContent />} />
              
              <Bar dataKey="tot_res" fill="var(--color-tot_res)" radius={4} />
            </BarChart>
          </ChartContainer>
        ) : (
          <ChartContainer config={chartConfig} className="min-h-[200px] w-full p-4 mt-8">
            <BarChart accessibilityLayer data={transformedData}>
              <CartesianGrid vertical={false} />
               <YAxis
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                interval={1}
                allowDecimals={false}
              />
              <XAxis
                dataKey="continent"
                tickLine={false}
                tickMargin={10}
                axisLine={false}
                tickFormatter={(value) => value.length > 15 ? `${value.slice(0, 6)}...` : value }/>
              <ChartTooltip content={<ChartTooltipContent className="w-[200px] " labelClassName="border-b border-gray-400 " />} />
                {itineraryNames.map((name) => (
                <Bar  key={name} dataKey={name} name={name} fill="#2563ebff" radius={4} />
              ))}
            </BarChart>
          </ChartContainer>
        )
      }
    </>
  )
}