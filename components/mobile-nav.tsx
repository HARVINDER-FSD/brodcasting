"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Menu, Home, Smartphone, Monitor, BookOpen, X, AlertTriangle } from "lucide-react"

export function MobileNav() {
  const [open, setOpen] = useState(false)

  const navItems = [
    { href: "/", label: "Home", icon: Home },
    { href: "/mobile", label: "Mobile Recording", icon: Smartphone },
    { href: "/dashboard", label: "Dashboard", icon: Monitor },
    { href: "/guide", label: "User Guide", icon: BookOpen },
    { href: "/help", label: "Help & Support", icon: AlertTriangle },
  ]

  return (
    <div className="md:hidden fixed top-4 right-4 z-50">
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <Button variant="outline" size="icon" className="bg-white shadow-lg">
            <Menu className="h-4 w-4" />
          </Button>
        </SheetTrigger>
        <SheetContent side="right" className="w-64">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold">Navigation</h2>
            <Button variant="ghost" size="icon" onClick={() => setOpen(false)}>
              <X className="h-4 w-4" />
            </Button>
          </div>
          <nav className="space-y-3">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <item.icon className="w-5 h-5" />
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>

          <div className="mt-8 p-4 bg-blue-50 rounded-lg">
            <h3 className="font-semibold text-blue-800 mb-2">Quick Access</h3>
            <p className="text-sm text-blue-700 mb-3">Same website works on both mobile and desktop!</p>
            <div className="space-y-2">
              <div className="text-xs text-blue-600">📱 Mobile: Recording & Streaming</div>
              <div className="text-xs text-blue-600">💻 Desktop: Monitoring & Management</div>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  )
}
