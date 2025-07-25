import { createFileRoute } from '@tanstack/react-router'
import { useAuth } from '@/integrations/auth/auth-provider'

export const Route = createFileRoute('/_guestLayout/login')({
  component: RouteComponent,

})

function RouteComponent() {

    const auth = useAuth()

  
  return ( <div>
    
   <p>"pagina di login"</p> 

 <button onClick={() => auth.login("user")}>bottone login</button>

  </div>

  )
}
