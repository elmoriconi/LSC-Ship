import React from "react"
import useLocalStorage from "./hooks/useLocalStorage"


export interface AuthContext {
    isAuthenticated: boolean
    login: (username: string) => Promise<void>
    logout: () => Promise<void>
    user: string | null
}

const AuthContext = React.createContext<AuthContext | null>(null)

//qui usa localStorage, ma io lo devo prendere dal cookie

const key = 'tanstack.auth.user'

export function AuthProvider({ children }: { children: React.ReactNode}) {
    const [storedUser, setStoredUser] = useLocalStorage(key,null)
    const [user, setUser] = React.useState<string | null>(storedUser as string | null)
    const isAuthenticated = !!user

    const logout = React.useCallback(async () =>  {
    setStoredUser(null)
    setUser(null)
  }, [])

  const login = React.useCallback(async (username: string) => {
    setStoredUser(username)
    setUser(username)
  }, [])

  React.useEffect(() => {
    setUser(storedUser)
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