import { AppSidebar } from '@/components/sidebar'
import { SidebarProvider } from '@/components/ui/sidebar'
import { createFileRoute, Outlet, redirect } from '@tanstack/react-router'
import { items} from '@/routes/customers/-navigation-links-customer'

export const Route = createFileRoute('/customers')({
  component: RouteComponent,

 beforeLoad: async ({ context, location }) => {
        const isAuthenticated = await context.auth.isAuthenticated
        if (!isAuthenticated) {
          return redirect({ to: '/login', search: { from: location.pathname } })
        }
   }
})


function RouteComponent() {

  return <div className='bg-slate-50 '>
    <SidebarProvider>
      <AppSidebar items = {items} />    
      {/* <SidebarTrigger /> */}

      <Outlet />
    </SidebarProvider>
  </div>


  
}
