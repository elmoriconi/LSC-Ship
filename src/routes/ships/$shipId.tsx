import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/ships/$shipId')({
  component: RouteComponent,
})

function RouteComponent() {
  const { shipId } = Route.useParams()
  return <div>"/ships/${shipId}"</div>
}
