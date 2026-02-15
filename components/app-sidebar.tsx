"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Search, Home } from "lucide-react"
import { modules } from "@/data/content"
import { cn } from "@/lib/utils"

interface AppSidebarProps {
  onNavigate?: () => void
}

export function AppSidebar({ onNavigate }: AppSidebarProps) {
  const pathname = usePathname()

  const navItems = [
    { href: "/", label: "Dashboard", icon: Home },
    ...modules.map((m) => ({
      href: m.href,
      label: m.shortTitle,
      fullLabel: m.title,
      icon: m.icon,
      id: m.id,
    })),
    { href: "/suche", label: "Suche", icon: Search },
  ]

  return (
    <nav className="flex h-full flex-col" role="navigation" aria-label="Hauptnavigation">
      <div className="flex items-center gap-3 border-b border-border px-5 py-5">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
          <span className="text-sm font-bold text-primary-foreground font-mono">H6</span>
        </div>
        <div>
          <p className="text-sm font-semibold text-foreground">Shopfloor Guide</p>
          <p className="text-xs text-muted-foreground">H6000 & Fastems</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-4">
        <ul className="flex flex-col gap-1">
          {navItems.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href)
            const Icon = item.icon

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={onNavigate}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition-colors",
                    "min-h-[48px]",
                    isActive
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                  )}
                  aria-current={isActive ? "page" : undefined}
                >
                  <Icon className="h-5 w-5 shrink-0" />
                  <span>{item.label}</span>
                </Link>
              </li>
            )
          })}
        </ul>
      </div>

      <div className="border-t border-border px-5 py-4">
        <p className="text-xs text-muted-foreground">
          Version 1.0
        </p>
        <p className="text-xs text-muted-foreground">
          Heller H6000 / Siemens 840D
        </p>
      </div>
    </nav>
  )
}
