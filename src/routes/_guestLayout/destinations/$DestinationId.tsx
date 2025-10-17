import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute(
  '/_guestLayout/destinations/$DestinationId',
)({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/_guestLayout/destinations/$DestinationId"!</div>
}
