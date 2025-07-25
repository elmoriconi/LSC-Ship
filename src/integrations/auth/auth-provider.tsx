import React from "react"


export interface AuthContext {
    isAuthenticated: boolean
    login: (username: string) => Promise<void>
    logout: () => Promise<void>
    user: string | null
}

const AuthContext = React.createContext<AuthContext | null>(null)

const key = 'tanstack.auth.user'

function getUserFromLocalStorage() {
    return localStorage.getItem(key)
}

function setUserInLocalStorage(user: string | null) {
    if (user) {
        localStorage.setItem(key, user)
    } else {
        localStorage.removeItem(key)
    }
}

export function AuthProvider({ children }: { children: React.ReactNode}) {
    const [user, setUser] = React.useState<string | null>(getUserFromLocalStorage())
    const isAuthenticated = !!user

    const logout = React.useCallback(async () =>  {
        await new Promise(resolve => setTimeout(resolve, 250)) // Simulate async logout

        setUserInLocalStorage(null)
        setUser(null)
    }, [])

    const login = React.useCallback(async (username: string) => {
        await new Promise(resolve => setTimeout(resolve, 250)) 
        setUserInLocalStorage(username)
        setUser(username)
    }, [])

    React.useEffect(() => {
        setUser(getUserFromLocalStorage())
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