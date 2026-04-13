"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { Loader2, User, Lock } from "lucide-react"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const { login } = useAuth()
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")
    try {
      await login(email, password)
      router.push("/dashboard")
    } catch (err) {
      setError("Usuario o contraseña incorrectos.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4"
      style={{ background: 'var(--dark-bg)' }}>
      
      {/* Background pattern */}
      <div className="fixed inset-0 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(ellipse at 50% 0%, rgba(212,175,55,0.06) 0%, transparent 60%)',
        }} />

      <div className="w-full max-w-sm relative">
        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          {/* Icon */}
          <div className="mb-4 relative">
            <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Flame */}
              <path d="M40 8 C36 16 30 18 32 28 C28 22 30 14 26 10 C22 20 24 30 30 36 C26 34 24 28 20 30 C18 38 24 46 32 48 C28 50 24 50 22 54 C26 58 34 60 40 58 C46 60 54 58 58 54 C56 50 52 50 48 48 C56 46 62 38 60 30 C56 28 54 34 50 36 C56 30 58 20 54 10 C50 14 52 22 48 28 C50 18 44 16 40 8Z"
                fill="url(#flameGrad)" />
              <defs>
                <linearGradient id="flameGrad" x1="40" y1="8" x2="40" y2="58" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#F0C040" />
                  <stop offset="60%" stopColor="#D4AF37" />
                  <stop offset="100%" stopColor="#C0392B" />
                </linearGradient>
              </defs>
              {/* Fork and knife */}
              <line x1="28" y1="52" x2="28" y2="72" stroke="#D4AF37" strokeWidth="2.5" strokeLinecap="round"/>
              <line x1="52" y1="52" x2="52" y2="72" stroke="#D4AF37" strokeWidth="2.5" strokeLinecap="round"/>
              <path d="M24 52 L32 52" stroke="#D4AF37" strokeWidth="2" strokeLinecap="round"/>
              <path d="M48 52 L56 52" stroke="#D4AF37" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </div>
          <h1 className="text-4xl font-bold logo-glow mb-1"
            style={{ fontFamily: 'Cinzel, serif', color: 'var(--gold)', letterSpacing: '0.15em' }}>
            RESTERP
          </h1>
          <div className="gold-divider w-32 my-2" />
          <p className="text-xs tracking-widest uppercase" style={{ color: 'var(--gold-dark)' }}>
            Sistema de Gestión
          </p>
        </div>

        {/* Login card */}
        <div className="resterp-card p-8">
          <h2 className="text-lg font-semibold text-center mb-6"
            style={{ fontFamily: 'Cinzel, serif', color: 'var(--gold-light)', letterSpacing: '0.08em' }}>
            Inicio de Sesión
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email */}
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4"
                style={{ color: 'var(--gold-dark)' }} />
              <input
                type="email"
                placeholder="Usuario"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={isLoading}
                className="w-full pl-10 pr-4 py-2.5 rounded text-sm outline-none transition-all input-dark"
              />
            </div>

            {/* Password */}
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4"
                style={{ color: 'var(--gold-dark)' }} />
              <input
                type="password"
                placeholder="Contraseña"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={isLoading}
                className="w-full pl-10 pr-4 py-2.5 rounded text-sm outline-none transition-all input-dark"
              />
            </div>

            {/* Error */}
            {error && (
              <p className="text-xs" style={{ color: '#f87171' }}>
                <span style={{ color: 'var(--gold)' }}>Error:</span> {error}
              </p>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={isLoading}
              className="btn-gold w-full py-2.5 rounded text-sm font-bold tracking-widest uppercase mt-2"
            >
              {isLoading ? (
                <span className="flex items-center justify-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Verificando...
                </span>
              ) : "Iniciar Sesión"}
            </button>
          </form>
        </div>

        <p className="text-center mt-6 text-xs" style={{ color: 'var(--gold-dark)' }}>
          © 2024 Desarrollado por Yover, Sergio, Jhonatan y Alejandro
        </p>
      </div>
    </div>
  )
}
