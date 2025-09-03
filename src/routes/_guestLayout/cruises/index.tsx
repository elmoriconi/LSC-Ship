import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_guestLayout/cruises/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>
      List of cruises
    </div>
}
