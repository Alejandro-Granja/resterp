"use client"

import { createContext, useContext, useEffect, useState, useCallback } from "react"
import { api, User } from "./api"

interface AuthContextType {
  user: User | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  isAuthenticated: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check if user is already logged in
    const token = api.getToken()
    if (token) {
      // For now, we'll decode the token to get user info
      // In production, you might want to validate with the server
      try {
        const payload = JSON.parse(atob(token.split(".")[1]))
        setUser({
          id_usuarios: payload.id,
          nombre: payload.nombre || "Usuario",
          email: payload.email || "",
          rol: payload.rol || "usuario",
        })
      } catch {
        api.logout()
      }
    }
    setIsLoading(false)
  }, [])

  const login = useCallback(async (email: string, password: string) => {
    const response = await api.login(email, password)
    setUser(response.usuario)
  }, [])

  const logout = useCallback(() => {
    api.logout()
    setUser(null)
  }, [])

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        login,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
