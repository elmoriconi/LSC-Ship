

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"

type TicketStatus = {
  label: string
  value: number
  color: string
}

interface CabinChartProps {
  tot_cabins: number
  booked_cabins: number
  available_cabins: number
}

export function CabinChart({
  tot_cabins,
  booked_cabins,
  available_cabins,
}: CabinChartProps) {
  const statuses: TicketStatus[] = [
    { label: "Prenotate", value: booked_cabins, color: "#ef4444" }, 
    { label: "Disponibili", value: available_cabins, color: "#22c55e" }, 
  ]

  const total = tot_cabins
  const sum = statuses.reduce((acc, s) => acc + s.value, 0)

  return (
    <Card className="w-full max-w-md mx-auto shadow-sm border border-gray-200">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-semibold">Stato Cabine</CardTitle>
        <p className="text-3xl font-bold">{total}</p>
      </CardHeader>

      <CardContent className="space-y-4">
        {statuses.map((status) => {
          const percent =
            sum > 0 ? ((status.value / sum) * 100).toFixed(1) : "0"
          return (
            <div key={status.label} className="space-y-1">
              {/* Etichetta + valori */}
              <div className="flex justify-between text-sm font-medium">
                <div className="flex items-center space-x-2">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: status.color }}
                  />
                  <span>{status.label}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-gray-600">{status.value}</span>
                  <span>{percent}%</span>
                </div>
              </div>

              {/* Barra di avanzamento colorata */}
              <div className="relative h-2 w-full rounded-full bg-gray-200 overflow-hidden">
                <div
                  className="absolute left-0 top-0 h-full rounded-full transition-all"
                  style={{
                    width: `${percent}%`,
                    backgroundColor: status.color,
                  }}
                />
              </div>
            </div>
          )
        })}
      </CardContent>
    </Card>
  )
}
