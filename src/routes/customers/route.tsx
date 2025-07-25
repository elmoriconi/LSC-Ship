import { createFileRoute, Outlet, redirect } from '@tanstack/react-router'

import NavBarCustomer from '@/components/NavBarCustomer'

export const Route = createFileRoute('/customers')({
  component: RouteComponent,

 beforeLoad: ({ context, location }) => {
        if (!context.auth.isAuthenticated) {
          return redirect({ to: '/login', search: { from: location.pathname } })
        }
   }
})

function RouteComponent() {
  return <div>
  
    <NavBarCustomer />

      <a>Hello "/_customerLayout"!  </a>
    
    
    <Outlet />
    </div>


  
}
