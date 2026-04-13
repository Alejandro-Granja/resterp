"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { useAuth } from "@/lib/auth-context"
import {
  LayoutDashboard, Package, Tags, ShoppingCart, ClipboardList,
  Grid3X3, Users, Truck, PackageSearch, UserCircle, Wallet,
  CreditCard, LogOut, UtensilsCrossed, Store,
} from "lucide-react"

const menuItems = [
  {
    title: "General",
    items: [
      { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
      { name: "POS", href: "/pos", icon: Store },
    ],
  },
  {
    title: "Productos",
    items: [
      { name: "Productos", href: "/dashboard/productos", icon: Package },
      { name: "Categorías", href: "/dashboard/categorias", icon: Tags },
      { name: "Inventario", href: "/dashboard/inventario", icon: PackageSearch },
    ],
  },
  {
    title: "Operaciones",
    items: [
      { name: "Ventas", href: "/dashboard/ventas", icon: ShoppingCart },
      { name: "Pedidos", href: "/dashboard/pedidos", icon: ClipboardList },
      { name: "Mesas", href: "/dashboard/mesas", icon: Grid3X3 },
    ],
  },
  {
    title: "Administración",
    items: [
      { name: "Empleados", href: "/dashboard/empleados", icon: Users },
      { name: "Clientes", href: "/dashboard/clientes", icon: UserCircle },
      { name: "Proveedores", href: "/dashboard/proveedores", icon: Truck },
      { name: "Compras", href: "/dashboard/compras", icon: Wallet },
      { name: "Pagos", href: "/dashboard/pagos", icon: CreditCard },
    ],
  },
]

export function Sidebar() {
  const pathname = usePathname()
  const { user, logout } = useAuth()

  return (
    <aside
      className="sidebar-texture fixed left-0 top-0 z-40 h-screen w-60 flex flex-col"
      style={{ background: 'var(--sidebar-bg)', borderRight: '1px solid var(--dark-border)' }}
    >
      {/* Logo */}
      <div className="flex flex-col items-center py-6 px-4" style={{ borderBottom: '1px solid var(--dark-border)' }}>
        <div className="flex items-center gap-2 mb-1">
          <UtensilsCrossed className="h-6 w-6 logo-glow" style={{ color: 'var(--gold)' }} />
          <span className="text-xl font-bold logo-glow" style={{ fontFamily: 'Cinzel, serif', color: 'var(--gold)', letterSpacing: '0.1em' }}>
            RESTERP
          </span>
        </div>
        <div className="gold-divider w-full mt-3" />
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 px-3">
        {menuItems.map((section) => (
          <div key={section.title} className="mb-5">
            <p className="px-3 mb-2 text-xs font-bold uppercase tracking-widest" style={{ color: 'var(--gold-dark)', fontFamily: 'Lato, sans-serif' }}>
              {section.title}
            </p>
            <ul className="space-y-0.5">
              {section.items.map((item) => {
                const isActive = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href))
                return (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className={cn(
                        "flex items-center gap-3 px-3 py-2 text-sm rounded-sm transition-all duration-150",
                        isActive ? "sidebar-item-active" : "text-gray-400 hover:text-gray-200 hover:bg-white/5"
                      )}
                      style={isActive ? { fontFamily: 'Lato, sans-serif', fontWeight: 700 } : { fontFamily: 'Lato, sans-serif' }}
                    >
                      <item.icon className="h-4 w-4 flex-shrink-0" />
                      <span>{item.name}</span>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* User + Logout */}
      <div className="px-3 py-4" style={{ borderTop: '1px solid var(--dark-border)' }}>
        <div className="flex items-center gap-3 px-3 py-2 rounded-sm" style={{ background: 'var(--dark-surface)' }}>
          <div className="flex h-8 w-8 items-center justify-center rounded-full font-bold text-sm flex-shrink-0"
            style={{ background: 'var(--gold-dark)', color: 'var(--dark-bg)' }}>
            {user?.nombre?.charAt(0).toUpperCase() || "U"}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold truncate" style={{ color: 'var(--gold-light)' }}>{user?.nombre || "Usuario"}</p>
            <p className="text-xs truncate" style={{ color: 'var(--gold-dark)' }}>{user?.rol || "Rol"}</p>
          </div>
          <button onClick={logout} title="Cerrar sesión"
            className="flex-shrink-0 p-1 rounded hover:bg-red-900/30 transition-colors"
            style={{ color: '#f87171' }}>
            <LogOut className="h-4 w-4" />
          </button>
        </div>
        <p className="text-center mt-3 text-xs" style={{ color: 'var(--gold-dark)' }}>
          © 2024 Desarrollado por<br />Yover, Sergio, Jhonatan y Alejandro
        </p>
      </div>
    </aside>
  )
}
