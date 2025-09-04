import { AppSidebar   } from '@/components/sidebar'
import { SidebarProvider } from '@/components/ui/sidebar'
import { Outlet, createFileRoute, redirect } from '@tanstack/react-router'
import { items } from './-navigation-links'



export const Route = createFileRoute('/admin')({
  component: RouteComponent,

   beforeLoad: async ({ context, location }) => {
        const isAuthenticated = await context.auth.isAuthenticated
        if (!isAuthenticated) {
          return redirect({ to: '/login', search: { from: location.pathname } })
        }
   }
})


// function WrapTrigger() {
//   const { open, setOpen } = useSidebar()

//   return (
//     <button
//       onClick={ () => setOpen(!open) } 
//       className="flex top-4 left-4 h-fit z-50 p-2 rounded-md bg-blue-600 text-white shadow hover:bg-blue-700 transition-colors" 
//     >
//       <SlidersHorizontal className="w-6 h-6" />
//     </button>
//   )
// }


function RouteComponent() {

  return <div className='bg-slate-50 '>
      <SidebarProvider>
        <AppSidebar items = {items} />    
        {/* <SidebarTrigger /> */}
  
        <Outlet />
      </SidebarProvider>
    </div>
}
