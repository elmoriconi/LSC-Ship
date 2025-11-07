"use client"

import * as React from "react"
import { Label, PolarRadiusAxis, RadialBar, RadialBarChart } from "recharts"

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

// Tipo generico 
export type RadialDataItem = {
  name: string
  value: number
  fill?: string
}

// Props del componente
type ChartRadialGenericProps = {
  title?: string
  subtitle?: string
  data: RadialDataItem[]
  label?: string
}

export function ChartRadialGeneric({
  title = "Radial Chart",
  subtitle = "",
  data,
  label = "Valori",
}: ChartRadialGenericProps) {
  // Somma totale dei valori
  const totalValue = React.useMemo(
    () => data.reduce((acc, curr) => acc + curr.value, 0),
    [data]
  )

  // chartConfig generico
  const chartConfig: ChartConfig = Object.fromEntries(
    data.map((item) => [
      item.name.toLowerCase(),
      { label: item.name, color: item.fill ?? "#60a5fa" },
    ])
  )

  // Creiamo un singolo oggetto per lo stack
  const stackedData = React.useMemo(() => {
    const obj: Record<string, number | string> = { name: "Stack" }
    data.forEach((item) => {
      obj[item.name] = item.value
    })
    return [obj]
  }, [data])

  return (
    <Card className="flex flex-col border-none shadow-none bg-transparent">
      <CardHeader className="items-center pb-0">
        <CardTitle>{title}</CardTitle>
        {subtitle && <CardDescription>{subtitle}</CardDescription>}
      </CardHeader>

      <CardContent className="flex  items-center ">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square w-full"
        >
          <RadialBarChart data={stackedData} endAngle={180} innerRadius={80} outerRadius={130}>
            <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel className="w-[200px]"/>} />
            <PolarRadiusAxis tick={false} tickLine={false} axisLine={false}>
              <Label
                content={({ viewBox }) =>
                  viewBox && "cx" in viewBox && "cy" in viewBox ? (
                    <text x={viewBox.cx} y={viewBox.cy} textAnchor="middle">
                      <tspan
                        x={viewBox.cx}
                        y={viewBox.cy}
                        className="fill-foreground text-2xl font-bold"
                      >
                        {totalValue.toLocaleString()}
                      </tspan>
                      <tspan
                        x={viewBox.cx}
                        y={(viewBox.cy ?? 0) + 20} // viewBox.cy + 4}
                        className="fill-muted-foreground"
                      >
                        {label}
                      </tspan>
                    </text>
                  ) : null
                }
              />
            </PolarRadiusAxis>

            {data.map((item) => (
              <RadialBar
                key={item.name}
                dataKey={item.name}
                stackId="a"
                cornerRadius={5}
                fill={item.fill ?? "#60a5fa"}
                className="stroke-transparent stroke-2"
              />
            ))}
          </RadialBarChart>
        </ChartContainer>
      </CardContent>


    </Card>
  )
}
