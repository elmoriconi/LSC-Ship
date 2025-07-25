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

    const login = React.useCallback(async (user: string) => {
        
        //chiamata
        const response = await fetch('http://localhost/api/v0/auth/sign-in', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
                body: JSON.stringify({email__eq: "admin@example.com" , password: "12345678"})
            })
        if (response.ok) {
            const data = await response.json()
            console.log("auth token : ", data.user_info)

        setUserInLocalStorage(user)
        setUser(user)
        }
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