
import React from "react"
import { toast } from "sonner"

type LoginRequest = {
    email__eq: string,
    password: string
}

export interface AuthContext {
    isAuthenticated: boolean
    login: (credentials: LoginRequest) => Promise<void>
    logout: () => Promise<void>
    user: User| null
}

type UserType = "admin" | "customer" | "marketing"

type User = {
  id: string
  created_at: string
  updated_at: string
  email: string
  type_user: UserType
}


const AuthContext = React.createContext<AuthContext | null>(null)

async function getMe(): Promise< User | null> {
  try {
    const res = await fetch('http://localhost/api/v0/auth/me', {
        method: 'GET',
        headers: {'Content-Type': 'application/json'},
        credentials: 'include',
    })

    if (!res.ok) return null

    const data = await res.json()
    console.log("Cookie", data)
    return data|| null
  } catch (err) {
    console.error('Errore nel recupero dell’utente:', err)
    return null
  }
}




export function AuthProvider({ children }: { children: React.ReactNode}) {
    const [user, setUser] = React.useState<User | null>(null)
    const isAuthenticated = !!user

    const logout = React.useCallback(async () =>  {
        const response = await fetch('http://localhost/api/v0/auth/logout', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            credentials: 'include',
            })
            if (response.ok) {
            setUser(null)
        } else {
            toast.error("Error in Logout")
        }
        }, [])


    const login = React.useCallback(async ({email__eq , password }: LoginRequest) => {
        
        //chiamata
        const response = await fetch('http://localhost/api/v0/auth/sign-in', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
                body: JSON.stringify({email__eq, password}),
                credentials: "include", 
            })
        if (response.ok) {
            const data = await response.json()
            setUser(data.user_info)
        } else {
            toast.error("user or password incorrect") 
        }
    }, [])

    React.useEffect(() => {
        const checkUser = async () => {
            const user = await getMe()
            setUser(user)
        }
        checkUser()
    }, [])

    return (
        <AuthContext.Provider value={{ isAuthenticated, user, login, logout }}>
        {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
  const context = React.useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}