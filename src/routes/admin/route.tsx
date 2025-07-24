import HeaderUserV1 from '@/components/HeaderUserV1'
import { createFileRoute, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/admin')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>
    <HeaderUserV1 />
    <a>ao</a>
    <Outlet />
  </div>
}
