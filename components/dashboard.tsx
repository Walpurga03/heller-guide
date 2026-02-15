"use client"

import Link from "next/link"
import { modules } from "@/data/content"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Search } from "lucide-react"

export function Dashboard() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-6 lg:px-8 lg:py-10">
      {/* Hero */}
      <div className="mb-10">
        <div className="flex items-center gap-3 mb-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary">
            <span className="text-lg font-bold text-primary-foreground font-mono">H6</span>
          </div>
          <Badge variant="outline" className="border-primary/30 text-primary text-xs">
            Heller H6000
          </Badge>
        </div>
        <h1 className="text-3xl font-bold text-foreground lg:text-4xl text-balance">
          Shopfloor Guide
        </h1>
        <p className="mt-3 text-base text-muted-foreground leading-relaxed lg:text-lg max-w-2xl">
          Digitaler Leitfaden für die Heller H6000 mit Siemens 840D Steuerung und
          Fastems FPC Automation. Alle Prozesse, Checklisten und
          Fehlerbehebungen an einem Ort.
        </p>
      </div>

      {/* Quick Search */}
      <Link
        href="/suche"
        className="mb-8 flex items-center gap-3 rounded-lg border border-border bg-card px-5 py-4 transition-colors hover:border-primary/40 hover:bg-secondary/50 min-h-[56px]"
      >
        <Search className="h-5 w-5 text-muted-foreground" />
        <span className="text-sm text-muted-foreground">
          Suche nach Themen, Fehlercodes, Prozeduren...
        </span>
      </Link>

      {/* Module Grid */}
      <div className="grid gap-4 sm:grid-cols-2">
        {modules.map((m) => {
          const Icon = m.icon
          return (
            <Link
              key={m.id}
              href={m.href}
              className="group flex flex-col rounded-lg border border-border bg-card p-5 transition-all hover:border-primary/40 hover:bg-secondary/30 min-h-[120px]"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <Icon className={`h-5 w-5 ${m.color}`} />
                </div>
                <ArrowRight className="h-4 w-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
              </div>
              <div className="flex items-center gap-2 mb-2">
                <Badge
                  variant="outline"
                  className="border-border text-muted-foreground text-xs font-mono uppercase"
                >
                  {m.id}
                </Badge>
                <h2 className="text-sm font-semibold text-foreground">
                  {m.title}
                </h2>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {m.description}
              </p>
            </Link>
          )
        })}
      </div>

      {/* Status Bar */}
      <div className="mt-8 flex items-center gap-6 rounded-lg border border-border bg-card px-5 py-4">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-success" />
          <span className="text-xs text-muted-foreground">Maschine</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-success" />
          <span className="text-xs text-muted-foreground">FPC Online</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-warning" />
          <span className="text-xs text-muted-foreground">5 Module</span>
        </div>
      </div>
    </div>
  )
}
