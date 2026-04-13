import type { Metadata } from "next"
import "./globals.css"
import { Toaster } from "sonner"

export const metadata: Metadata = {
  title: "RestERP - Sistema de Gestión de Restaurantes",
  description: "Sistema integral para la gestión de restaurantes",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="antialiased">
        {children}
        <Toaster
          richColors
          position="top-right"
          toastOptions={{
            style: {
              background: '#211C16',
              border: '1px solid #3A3020',
              color: '#E8D9B0',
            },
          }}
        />
      </body>
    </html>
  )
}
