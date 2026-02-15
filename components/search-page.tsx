"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { Search, ArrowRight } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { getSearchIndex } from "@/data/content"

export function SearchPage() {
  const [query, setQuery] = useState("")
  const searchIndex = useMemo(() => getSearchIndex(), [])

  const results = useMemo(() => {
    if (!query || query.length < 2) return []
    const q = query.toLowerCase()
    return searchIndex.filter((item) => item.keywords.includes(q)).slice(0, 20)
  }, [query, searchIndex])

  const grouped = useMemo(() => {
    const map = new Map<string, typeof results>()
    results.forEach((r) => {
      const existing = map.get(r.module) || []
      existing.push(r)
      map.set(r.module, existing)
    })
    return map
  }, [results])

  return (
    <div className="mx-auto max-w-3xl px-4 py-6 lg:px-8 lg:py-10">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground lg:text-3xl mb-2">
          Suche
        </h1>
        <p className="text-sm text-muted-foreground">
          Durchsuche alle Module nach Themen, Fehlercodes und Prozeduren.
        </p>
      </div>

      {/* Search input */}
      <div className="relative mb-8">
        <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Suche nach Themen, Fehlercodes, Werkzeugen..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="pl-12 h-14 bg-card border-border text-foreground text-base placeholder:text-muted-foreground"
          autoFocus
        />
      </div>

      {/* Results */}
      {query.length >= 2 && results.length === 0 && (
        <div className="rounded-lg border border-border bg-card p-8 text-center">
          <Search className="mx-auto mb-3 h-8 w-8 text-muted-foreground" />
          <p className="text-sm text-muted-foreground">
            Keine Ergebnisse für &ldquo;{query}&rdquo;
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            Versuche einen anderen Suchbegriff.
          </p>
        </div>
      )}

      {query.length < 2 && (
        <div className="rounded-lg border border-border bg-card p-8 text-center">
          <Search className="mx-auto mb-3 h-8 w-8 text-muted-foreground" />
          <p className="text-sm text-muted-foreground">
            Mindestens 2 Zeichen eingeben, um zu suchen.
          </p>
        </div>
      )}

      {grouped.size > 0 && (
        <div className="flex flex-col gap-6">
          {Array.from(grouped.entries()).map(([module, items]) => (
            <div key={module}>
              <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                {module}
              </h2>
              <div className="flex flex-col gap-2">
                {items.map((item, i) => (
                  <Link
                    key={i}
                    href={item.moduleHref}
                    className="group flex items-center justify-between rounded-lg border border-border bg-card px-4 py-3 transition-colors hover:border-primary/40 hover:bg-secondary/30 min-h-[52px]"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Badge
                        variant="outline"
                        className="shrink-0 text-[10px] border-border text-muted-foreground"
                      >
                        {item.module.split(":")[0]}
                      </Badge>
                      <span className="text-sm text-foreground truncate">
                        {item.title}
                      </span>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
                  </Link>
                ))}
              </div>
            </div>
          ))}
          <p className="text-xs text-muted-foreground text-center">
            {results.length} Ergebnis{results.length !== 1 ? "se" : ""} gefunden
          </p>
        </div>
      )}
    </div>
  )
}
