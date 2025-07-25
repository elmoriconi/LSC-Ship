import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/customers/cruises/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/_customerLayout/cruises/" lista di crociere (successivamente ricerca prezzo,confort, itinerario e filtri)</div>
}
