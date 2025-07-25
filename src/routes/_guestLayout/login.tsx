
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_guestLayout/login')({
  component: RouteComponent,

})

function RouteComponent() {


  return ( <div>
    
   <p>"pagina di login"</p> 



  </div>

  )
}
