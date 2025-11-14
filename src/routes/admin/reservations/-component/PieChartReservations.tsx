import * as React from "react";
import { Pie, PieChart, Sector, Label } from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, type ChartConfig, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";

export type PieDataItem = {
  name: string;
  value: number;
  fill?: string;
};

type ChartPieDonutProps = {
  title?: string;
  subtitle?: string;
  data: PieDataItem[];
  highlightName?: string;
  label?: string;
};

// Componente per evidenziare segmento attivo
function CustomActiveShape({ outerRadius = 0, ...props }: any) {
  return (
    <g>
      <Sector {...props} outerRadius={outerRadius + 10} />
      <Sector {...props} outerRadius={outerRadius + 25} innerRadius={outerRadius + 12} />
    </g>
  );
}

// Componente per il label al centro
type CenterLabelProps = {
  viewBox?: { cx: number; cy: number };
  total: number;
  label: string;
};

function CenterLabel({ viewBox, total, label }: CenterLabelProps) {
  if (!viewBox) return null;
  return (
    <text x={viewBox.cx} y={viewBox.cy} textAnchor="middle" dominantBaseline="middle">
      <tspan x={viewBox.cx} y={viewBox.cy} className="fill-foreground text-3xl font-bold">
        {total.toLocaleString()}
      </tspan>
      <tspan x={viewBox.cx} y={(viewBox.cy || 0) + 24} className="fill-muted-foreground">
        {label}
      </tspan>
    </text>
  );
}

export function ChartPieDonut({
  title = "Pie Chart",
  subtitle = "",
  data,
  label = "Valori",
  highlightName,
}: ChartPieDonutProps) {
  const [activeIndex, setActiveIndex] = React.useState<number | undefined>();

  // Evidenzia segmento se highlightName è passato
  React.useEffect(() => {
    if (highlightName) {
      const index = data.findIndex((d) => d.name === highlightName);
      setActiveIndex(index >= 0 ? index : undefined);
    } else {
      setActiveIndex(undefined);
    }
  }, [highlightName, data]);

  const totalValue = React.useMemo(() => data.reduce((acc, curr) => acc + curr.value, 0), [data]);

  const normalizedData = data.map((d) => ({ ...d, value: d.value === 0 ? 0.0001 : d.value }));

  return (
    <Card className="flex flex-col border-none shadow-none bg-transparent">
      <CardHeader className="items-center">
        <CardTitle>{title}</CardTitle>
        {subtitle && <CardDescription>{subtitle}</CardDescription>}
      </CardHeader>

      <CardContent className="flex-1 pb-0">
        <ChartContainer config={{} as ChartConfig} className="mx-auto aspect-square">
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
              activeIndex={activeIndex}
              activeShape={CustomActiveShape}
              onMouseEnter={(_, index) => setActiveIndex(index)}
              onMouseLeave={() => {
                if (!highlightName) setActiveIndex(-1);
                else {
                  const index = data.findIndex((d) => d.name === highlightName);
                  setActiveIndex(index >= 0 ? index : -1);
                }
              }}
            >
              <Label
                content={(props: any) => (
                  <CenterLabel viewBox={props.viewBox} total={totalValue} label={label} />
                )}
              />
            </Pie>
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
