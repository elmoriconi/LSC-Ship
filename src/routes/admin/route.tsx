import { AppSidebar   } from '@/components/sidebar'
import { SidebarProvider } from '@/components/ui/sidebar'
import { createFileRoute, redirect } from '@tanstack/react-router'
import { items } from './-navigation-links'
import { AdminNavbar } from '@/components/AdminNavbar'
import { getUser } from '@/integrations/auth/auth-provider'

export const Route = createFileRoute('/admin')({
  component: RouteComponent,
  staticData: {
    isLayout: true
  },
  beforeLoad: async ({ context, location }) => { 
    const isAuthenticated = await context.auth.isAuthenticated
    if (!isAuthenticated) {
      return redirect({ to: '/login', search: { from: location.pathname } })
    }
    let user = context.auth.user
    if (!user) {
      user = await getUser() 
    }
    if (!(user?.type_user === "admin" || user?.type_user === "marketing")) {
      return redirect({ to: '/', search: { from: location.pathname } })
    }
  }
})

function RouteComponent() {
  return (
    <div className='bg-slate-50 '>
      <SidebarProvider>
        <AppSidebar basePath='/admin' items = {items} />    
        <AdminNavbar text= "Admin Area" type='admin'/>  {/*outlet e SidebarTrigger qua dentro */}
      </SidebarProvider>
    </div>
  )
}