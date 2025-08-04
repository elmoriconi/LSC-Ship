import { AppSidebar } from '@/components/sidebar'
import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar'
import { createFileRoute, Outlet, redirect } from '@tanstack/react-router'
import { items} from '@/routes/customers/-navigation-links-customer'

export const Route = createFileRoute('/customers')({
  component: RouteComponent,

 beforeLoad: ({ context, location }) => {
        if (!context.auth.isAuthenticated) {
          return redirect({ to: '/login', search: { from: location.pathname } })
        }
   }
})


function RouteComponent() {

  return <div className='bg-gray-100 '>
    <SidebarProvider>
    <AppSidebar items = {items} />    
    {/* <SidebarTrigger /> */}

    <Outlet />
    </SidebarProvider>
  </div>


  
}
