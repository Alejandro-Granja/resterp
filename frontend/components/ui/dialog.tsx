"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { X } from "lucide-react"

const DialogContext = React.createContext<{ open: boolean; onOpenChange: (open: boolean) => void }>({
  open: false, onOpenChange: () => {},
})

function Dialog({ open, onOpenChange, children }: { open: boolean; onOpenChange: (open: boolean) => void; children: React.ReactNode }) {
  return (
    <DialogContext.Provider value={{ open, onOpenChange }}>
      {children}
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0" style={{ background: 'rgba(0,0,0,0.75)' }}
            onClick={() => onOpenChange(false)} />
          {children}
        </div>
      )}
    </DialogContext.Provider>
  )
}

function DialogTrigger({ asChild, children, ...props }: { asChild?: boolean; children: React.ReactNode } & React.HTMLAttributes<HTMLElement>) {
  const { onOpenChange } = React.useContext(DialogContext)
  return <span onClick={() => onOpenChange(true)} {...props}>{children}</span>
}

function DialogContent({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  const { open, onOpenChange } = React.useContext(DialogContext)
  if (!open) return null
  return (
    <div className={cn("fixed left-1/2 top-1/2 z-50 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg shadow-2xl rounded-md", className)}
      style={{ background: 'var(--dark-card)', border: '1px solid var(--dark-border)' }} {...props}>
      <button className="absolute right-4 top-4 rounded p-0.5 opacity-70 hover:opacity-100 transition-opacity"
        style={{ color: 'var(--gold-dark)' }} onClick={() => onOpenChange(false)}>
        <X className="h-4 w-4" />
      </button>
      {children}
    </div>
  )
}

function DialogHeader({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("flex flex-col space-y-1.5 px-6 pt-6 pb-4", className)}
    style={{ borderBottom: '1px solid var(--dark-border)' }} {...props} />
}

function DialogTitle({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
  return <h2 className={cn("text-base font-semibold", className)}
    style={{ fontFamily: 'Cinzel, serif', color: 'var(--gold-light)' }} {...props} />
}

function DialogFooter({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("flex justify-end gap-3 px-6 py-4", className)}
    style={{ borderTop: '1px solid var(--dark-border)' }} {...props} />
}

export { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogFooter }
