
import { SidebarProvider } from '@/components/ui/sidebar'
import { createFileRoute, redirect } from '@tanstack/react-router'
import { AdminNavbar } from '@/components/AdminNavbar'

export const Route = createFileRoute('/customers')({
  component: RouteComponent,

 beforeLoad: async ({ context, location }) => {
        const isAuthenticated = await context.auth.isAuthenticated
        if (!isAuthenticated) {
          return redirect({ to: '/login', search: { from: location.pathname } })
        }
   }
})


// function RouteComponent() {

//   return <div className='bg-slate-50 '>
//     <SidebarProvider>
//       <AppSidebar items = {items} />    
//       {/* <SidebarTrigger /> */}

//       <Outlet />
//     </SidebarProvider>
//   </div> 
// }

function RouteComponent() {

  return <div className='bg-slate-50 '>
      <SidebarProvider>
        {/* <AppSidebar items = {items} /> */}
          
        <AdminNavbar text= "Customer Area" type= "customer" />  {/*outlet e SidebarTrigger qua dentro */}
        {/* <Outlet /> */}
        
      </SidebarProvider>
    </div>
}
