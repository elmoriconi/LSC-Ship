import React from "react"

type LoginRequest = {
    email__eq: string,
    password: string
}

export interface AuthContext {
    isAuthenticated: Promise<boolean>
    login: (credentials: LoginRequest) => Promise<User | null>
    logout: () => Promise<boolean>
    user: User | null
}

export type UserType = "admin" | "customer" | "marketing"

export type User = {
  id: string
  created_at: string
  updated_at: string
  email: string
  type_user: UserType
}


const AuthContext = React.createContext<AuthContext | null>(null)

export async function getUser(): Promise<User | null> {
  const data = await getMe()
  return data || null
}

async function getMe(): Promise< User | null> {
  try {
    const res = await fetch('http://localhost/api/v0/auth/me', {
        method: 'GET',
        headers: {'Content-Type': 'application/json'},
        credentials: 'include',
    })

    if (!res.ok) return null

    const data = await res.json()
    return data || null
  } catch (err) {
    console.error('Errore nel recupero dell’utente:', err)
    return null
  }
}

export function AuthProvider({ children }: { children: React.ReactNode}) {
    const [user, setUser] = React.useState<User | null>(null)
    

    const checkUser = React.useCallback(async () => {
        const user = await getMe()
        setUser(user)
        return !!user
    }, [])

    const isAuthenticated: Promise<boolean> = !!!user ? checkUser() : new Promise((resolve) => resolve(!!user))

    const logout = React.useCallback(async () =>  {
        const response = await fetch('http://localhost/api/v0/auth/logout', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            credentials: 'include',
        })
        if (response.ok) {
            setUser(null)
        }
        return response.ok
    }, [])


    const login = React.useCallback(async ({email__eq , password }: LoginRequest) => {
        const response = await fetch('http://localhost/api/v0/auth/sign-in', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
                body: JSON.stringify({email__eq, password}),
                credentials: "include", 
            })
        if (response.ok) {
            const data = await response.json()
            const user_log : User = {
                id: data.user_info.id,
                created_at: data.user_info.created_at,
                updated_at: data.user_info.updated_at,
                email: data.user_info.email,
                type_user: data.user_info.type_user
            }
            setUser(user_log)
            console.log("CONSOLE LOG USER login AFTER SETUSER", user)
            return user_log
        }
        return null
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