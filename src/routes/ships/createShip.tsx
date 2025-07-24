import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/ships/createShip')({
  
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/ships/createShip"!</div>
}
