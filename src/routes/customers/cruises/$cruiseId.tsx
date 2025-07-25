import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/customers/cruises/$cruiseId')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/_customerLayout/cruises/$cruiseId" dettagli crociera visto dal customer:
    card della singola crociera con informazioni: itinerario, destinazione, grado confort
  </div>
}
