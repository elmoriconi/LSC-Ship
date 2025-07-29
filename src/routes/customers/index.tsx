import Header from '@/components/Header'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/customers/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>
    <Header />
    <p>Hello "/_customerLayout/customers" homepage customer quando si logga per navbar stupida</p>
    </div>
}
