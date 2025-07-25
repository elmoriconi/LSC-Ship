import { createFileRoute, Outlet } from '@tanstack/react-router'

import NavBarCustomer from '@/components/NavBarCustomer'

export const Route = createFileRoute('/customers')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>
  
    <NavBarCustomer />

      <a>Hello "/_customerLayout"!  </a>
    
    
    <Outlet />
    </div>


  
}
