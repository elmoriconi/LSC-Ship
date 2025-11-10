import * as React from "react"
import { Label, Pie, PieChart, Sector } from "recharts"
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
export type PieDataItem = {
  name: string
  value: number
  fill?: string
}
type ChartPieDonutProps = {
  title?: string
  subtitle?: string
  data: PieDataItem[]
  highlightName?: string
  label?: string
}
type PieSectorDataItem = {
  outerRadius?: number
  [key: string]: any
}
export function ChartPieDonut({
  title = "Pie Chart",
  subtitle = "",
  data,
  label = "Valori",
  highlightName,
}: 
ChartPieDonutProps) {
  
  const [activeIndex, setActiveIndex] = React.useState<number | undefined>()  // Se highlightName è passato evidenzia quel segmento
  React.useEffect(() => {
    if (highlightName) {
      const index = data.findIndex((d) => d.name === highlightName)
      setActiveIndex(index >= 0 ? index : undefined)
    } else {
      setActiveIndex(undefined)
    }
  }, [highlightName, data])  
  const totalValue = React.useMemo(
    () => data.reduce((acc, curr) => acc + curr.value, 0),
    [data]
  )
  // per i mesi che hanno 0 reservations
    const normalizedData = data.map(d => ({
    ...d,
    value: d.value === 0 ? 0.0001 : d.value,
  }))  
  return (
    <Card className="flex flex-col border-none shadow-none bg-transparent">
      <CardHeader className="items-center ">
        <CardTitle>{title}</CardTitle>
        {subtitle && <CardDescription>{subtitle}</CardDescription>}
      </CardHeader>      <CardContent className="flex-1 pb-0">
        <ChartContainer
          config={{} as ChartConfig}
          className="mx-auto aspect-square "
        >
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel className="w-[250px]" />}
            />
            <Pie
              data={normalizedData}
              dataKey="value"
              nameKey="name"
              innerRadius={60}
              strokeWidth={5}
              activeIndex={activeIndex} // Indice del segmento attivo
              activeShape={({ outerRadius = 0, ...props }: PieSectorDataItem) => (
                console.log("Active shape props:", props),
                <g>
                  <Sector {...props} outerRadius={outerRadius + 10} />
                  <Sector
                    {...props}
                    outerRadius={outerRadius + 25}
                    innerRadius={outerRadius + 12}
                  />
                </g>
              )}
              onMouseEnter={(_, index) => {
              setActiveIndex(index)
            }}

              onMouseLeave={() => {
                if (!highlightName) setActiveIndex(-1)
                else {
                  const index = data.findIndex((d) => d.name === highlightName)
                  setActiveIndex(index >= 0 ? index : -1)
                }
              }}
            >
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
                          {totalValue.toLocaleString()}
                        </tspan>
                        <tspan
                          x={viewBox.cx}
                          y={(viewBox.cy || 0) + 24}
                          className="fill-muted-foreground"
                        >
                          {label}
                        </tspan>
                      </text>
                    )
                  }
                }}
              />
            </Pie>
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
