import { AppSidebar   } from '@/components/sidebar'
import { SidebarProvider, SidebarTrigger, useSidebar } from '@/components/ui/sidebar'
import { Outlet, createFileRoute, redirect } from '@tanstack/react-router'
import { items } from './-navigation-links'
import { Menu, SlidersHorizontal } from 'lucide-react'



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

  return (
    
      <SidebarProvider>
      <div className="flex h-screen relative bg-gray-100 ">

      <AppSidebar items={items} />
      {/* <WrapTrigger /> */}

      <div className="flex-1 overflow-y-auto relative z-10 p-4  ">
          <Outlet />
        </div>
      </div>
    </SidebarProvider>
    
  )
}
