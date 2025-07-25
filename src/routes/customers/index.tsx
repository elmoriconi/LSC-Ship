import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/customers/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/_customerLayout/customers" homepage customer quando si logga per navbar stupida </div>
}
