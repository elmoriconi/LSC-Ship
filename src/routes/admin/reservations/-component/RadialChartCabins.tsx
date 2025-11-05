"use client"

import {
  Label,
  PolarGrid,
  PolarRadiusAxis,
  RadialBar,
  RadialBarChart,
} from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { type ChartConfig, ChartContainer } from "@/components/ui/chart"
import { Link } from "@tanstack/react-router"
import { Button } from "@/components/ui/button"

type ChartRadialShapeProps = {
  title: string
  subtitle?: string
  label: string
  value: number
  total?: number // opzionale per mostrare percentuale
  color?: string
  trendText?: string
  description?: string
  navigateTo?: string
}

export function ChartRadialShape({
  title,
  subtitle,
  label,
  value,
  total = 100,
  color = "#3b82f6",


  navigateTo,
}: ChartRadialShapeProps) {
  // Calcola percentuale se è passato un totale
  const percent = Math.min(100, (value / total) * 100)

  const chartData = [
    {
      name: label,
      value: percent,
      fill: color,
    },
  ]

  const chartConfig = {
    [label]: {
      label,
      color,
    },
  } satisfies ChartConfig

  return (
    <Card className="flex flex-col border-none shadow-none bg-transparent ">
      <CardHeader className="items-center  text-center">
        
        <CardTitle className="ì font-bold">{title}</CardTitle>
        {subtitle && (
          <CardDescription className="flex items-center justify-center gap-3 text-sm text-muted-foreground">
            <span>{subtitle}</span>
            <Link to={navigateTo}>
              <Button className="bg-white border border-gray-300 p-2 text-black hover:text-white hover:bg-blue-600 transition-colors duration-200">
                all info →
              </Button>
            </Link>
          </CardDescription>
        )}
      </CardHeader>

   
      <CardContent className="flex-1 mb-0">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square"
        >
        <RadialBarChart
          data={chartData}
          endAngle={percent * 3.6} // 360° = 100%
          innerRadius={80}   
          outerRadius={50}   
        >
          <PolarGrid
            gridType="circle"
            radialLines={false}
            stroke="none"
            className="first:fill-muted last:fill-background"
            polarRadius={[70, 60]} 
          />
          <RadialBar
            dataKey="value"
            background={{ fill: "hsl(var(--muted))" }}
            cornerRadius={10}  
          />
          <PolarRadiusAxis tick={false} tickLine={false} axisLine={false}>
            <Label
              content={({ viewBox }) => {
                if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                  return (
                    <text
                      x={viewBox.cx}
                      y={viewBox.cy}
                      textAnchor="middle"
                      dominantBaseline="middle"
                    >
                      <tspan
                        x={viewBox.cx}
                        y={viewBox.cy}
                        className="fill-foreground text-3xl font-bold" 
                      >
                        {`${Math.round(percent)}%`}
                      </tspan>
                      <tspan
                        x={viewBox.cx}
                        y={(viewBox.cy || 0) + 24} 
                        className="fill-muted-foreground text-sm" 
                      >
                        {label}
                      </tspan>
                    </text>
                  )
                }
              }}
            />
          </PolarRadiusAxis>
        </RadialBarChart>

        </ChartContainer>
      </CardContent>

    </Card>
  )
}
