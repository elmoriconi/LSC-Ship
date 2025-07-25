import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/admin/users/ships/')({
    component: RouteComponent,
})

function RouteComponent() {
    return <div>List of ships</div>
}