import { AdminNavbar } from '@/components/AdminNavbar'
import { SidebarProvider } from '@/components/ui/sidebar'
import { createFileRoute} from '@tanstack/react-router'

export const Route = createFileRoute('/_guestLayout')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div>
      <main className='mt-0 transition-all duration-200 ease-soft-in-out'>
        <SidebarProvider>
            <AdminNavbar text="" type='guest'/>  {/*outlet e SidebarTrigger qua dentro */}
        </SidebarProvider>
      </main> 
    </div>
  )
}
