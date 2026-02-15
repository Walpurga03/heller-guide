"use client"

import { useState } from "react"
import { AlertTriangle, Search, Zap, Server, Cpu } from "lucide-react"
import { ModulePage } from "./module-page"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { errorCodes, recoveryProcedures, type ErrorCode } from "@/data/content"
import { cn } from "@/lib/utils"

function getSeverityStyle(severity: ErrorCode["severity"]) {
  switch (severity) {
    case "critical":
      return {
        badge: "border-destructive/40 bg-destructive/10 text-destructive",
        label: "Kritisch",
        dot: "bg-destructive",
      }
    case "warning":
      return {
        badge: "border-warning/40 bg-warning/10 text-warning",
        label: "Warnung",
        dot: "bg-warning",
      }
    case "info":
      return {
        badge: "border-primary/40 bg-primary/10 text-primary",
        label: "Info",
        dot: "bg-primary",
      }
  }
}

function getSourceIcon(source: ErrorCode["source"]) {
  switch (source) {
    case "maschine":
      return Zap
    case "automation":
      return Server
    case "steuerung":
      return Cpu
  }
}

function getSourceLabel(source: ErrorCode["source"]) {
  switch (source) {
    case "maschine":
      return "Maschine"
    case "automation":
      return "Automation"
    case "steuerung":
      return "Steuerung"
  }
}

export function TroubleshootingPage() {
  const [search, setSearch] = useState("")
  const [activeTab, setActiveTab] = useState("fehlercodes")

  const filteredErrors = errorCodes.filter((ec) => {
    if (!search) return true
    const q = search.toLowerCase()
    return (
      ec.code.toLowerCase().includes(q) ||
      ec.title.toLowerCase().includes(q) ||
      ec.cause.toLowerCase().includes(q)
    )
  })

  return (
    <ModulePage
      moduleId="M5"
      title="Trouble-Shooting"
      description="Fehler-Matrix mit typischen Fehlercodes und deren Behebung. Recovery-Prozeduren nach Stromausfall, Werkzeugbruch oder Kollision."
      icon={AlertTriangle}
    >
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="mb-6 w-full bg-secondary h-12">
          <TabsTrigger
            value="fehlercodes"
            className="flex-1 min-h-[40px] text-sm data-[state=active]:bg-card"
          >
            Fehlercodes
          </TabsTrigger>
          <TabsTrigger
            value="recovery"
            className="flex-1 min-h-[40px] text-sm data-[state=active]:bg-card"
          >
            Recovery
          </TabsTrigger>
        </TabsList>

        <TabsContent value="fehlercodes" className="mt-0">
          {/* Search */}
          <div className="relative mb-6">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Fehlercode suchen (z.B. AL 700, FPC-E01)..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 h-12 bg-card border-border text-foreground placeholder:text-muted-foreground"
            />
          </div>

          {/* Error list */}
          <div className="flex flex-col gap-3">
            {filteredErrors.length === 0 ? (
              <div className="rounded-lg border border-border bg-card p-8 text-center">
                <p className="text-sm text-muted-foreground">
                  Kein Fehlercode gefunden für &ldquo;{search}&rdquo;
                </p>
              </div>
            ) : (
              filteredErrors.map((ec) => {
                const style = getSeverityStyle(ec.severity)
                const SourceIcon = getSourceIcon(ec.source)
                return (
                  <div
                    key={ec.code}
                    className="rounded-lg border border-border bg-card overflow-hidden"
                  >
                    <div className="flex items-start gap-4 p-5">
                      <span className={cn("mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full", style.dot)} />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap mb-1">
                          <span className="text-sm font-mono font-bold text-foreground">
                            {ec.code}
                          </span>
                          <Badge
                            variant="outline"
                            className={cn("text-[10px] px-1.5 py-0", style.badge)}
                          >
                            {style.label}
                          </Badge>
                          <Badge
                            variant="outline"
                            className="text-[10px] px-1.5 py-0 border-border text-muted-foreground"
                          >
                            <SourceIcon className="mr-1 h-3 w-3" />
                            {getSourceLabel(ec.source)}
                          </Badge>
                        </div>
                        <h3 className="text-sm font-semibold text-foreground mb-1">
                          {ec.title}
                        </h3>
                        <p className="text-xs text-muted-foreground leading-relaxed mb-3">
                          {ec.cause}
                        </p>
                        <div className="rounded-md bg-secondary/50 p-3">
                          <p className="text-xs font-semibold text-primary mb-2">
                            Behebung:
                          </p>
                          <ul className="flex flex-col gap-1.5">
                            {ec.solution.map((step, i) => (
                              <li
                                key={i}
                                className="text-xs text-secondary-foreground leading-relaxed"
                              >
                                {step}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })
            )}
          </div>
        </TabsContent>

        <TabsContent value="recovery" className="mt-0">
          <Accordion type="multiple" className="flex flex-col gap-3">
            {recoveryProcedures.map((proc) => (
              <AccordionItem
                key={proc.id}
                value={proc.id}
                className="rounded-lg border border-border bg-card px-0 overflow-hidden"
              >
                <AccordionTrigger className="px-5 py-4 text-sm font-semibold text-foreground hover:no-underline hover:bg-secondary/50 min-h-[52px]">
                  {proc.title}
                </AccordionTrigger>
                <AccordionContent className="px-5 pb-5 pt-2">
                  <ol className="flex flex-col gap-2">
                    {proc.steps.map((step, i) => (
                      <li
                        key={i}
                        className="text-sm text-secondary-foreground leading-relaxed"
                      >
                        {step}
                      </li>
                    ))}
                  </ol>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </TabsContent>
      </Tabs>
    </ModulePage>
  )
}
