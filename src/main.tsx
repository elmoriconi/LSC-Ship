import { StrictMode } from 'react'
import ReactDOM from 'react-dom/client'
import { RouterProvider, createRouter } from '@tanstack/react-router'
import LoadingSpinner from "../public/loading-spinner.svg";

import * as TanStackQueryProvider from './integrations/tanstack-query/root-provider.tsx'

// Import the generated route tree
import { routeTree } from './routeTree.gen'

import './styles.css'
import reportWebVitals from './reportWebVitals.ts'
import { AuthProvider, useAuth } from './integrations/auth/auth-provider.tsx'
import { Toaster } from './components/ui/sonner.tsx'
import { CartProvider, useCart } from './integrations/cart/cart-provider.tsx';
import "leaflet/dist/leaflet.css";

// Create a new router instance
const router = createRouter({
  routeTree,
  context: {
    ...TanStackQueryProvider.getContext(),
    auth: undefined!,
    cart: undefined!
  },
  defaultPreload: 'intent',
  scrollRestoration: true,
  defaultStructuralSharing: true,
  defaultPreloadStaleTime: 0,
  defaultPendingComponent: () => <div className='h-screen w-screen absolute flex justify-center items-center bg-white/60 z-10'>
    <img src={LoadingSpinner} width="150" height="150" />
  </div>
})

// Register the router instance for type safety
declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }

  interface StaticDataRouteOption {
    path?: string;
    bread?: {
      title: string;
    }
    isLayout?: boolean;
  }
}

function ShipApp() {
  const auth = useAuth()
  const cart = useCart()
  return (
      <TanStackQueryProvider.Provider>
        <RouterProvider router={router} context={{auth, cart}} />
      </TanStackQueryProvider.Provider>
  )
}

// Render the app
const rootElement = document.getElementById('app')
if (rootElement && !rootElement.innerHTML) {
  const root = ReactDOM.createRoot(rootElement)
  root.render(
    <StrictMode>
      <AuthProvider>
        <CartProvider itemKey={"itemKey"}>
          <ShipApp />
          <Toaster/>
        </CartProvider>
      </AuthProvider>
    </StrictMode>,
  )
}

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals()
