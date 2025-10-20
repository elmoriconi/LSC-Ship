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
  //  beforeLoad: async ({ context, location }) => {
  //       const isAuthenticated = await context.auth.isAuthenticated
  //       // const userType =  context.auth.user?.type_user
  //       // console.log(userType)
  //       if (!isAuthenticated) {
  //         return redirect({ to: '/login', search: { from: location.pathname } })
  //       } else {
  //         const userType =  context.auth.user?.type_user
  //         console.log(userType)
  //         if (!(userType === "admin" || userType === "marketing")) {
  //           return redirect({ to: '/login', search: { from: location.pathname } })
  //         }
  //       }
  //  }
  beforeLoad: async ({ context, location }) => { 
    const isAuthenticated = await context.auth.isAuthenticated
    if (!isAuthenticated) {
      return redirect({ to: '/login', search: { from: location.pathname } })
    }
    let user = context.auth.user
    console.log(user?.type_user)
    if (!user) {
      user = await getUser() 
    }
    if (!(user?.type_user === "admin" || user?.type_user === "marketing")) {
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
        <AdminNavbar text= "Admin Area" type='admin'/>  {/*outlet e SidebarTrigger qua dentro */}
        {/* <Outlet /> */}
        
      </SidebarProvider>
    </div>
}
