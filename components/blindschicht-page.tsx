"use client"

import { Moon, RotateCcw, CheckCircle2, AlertTriangle, Info } from "lucide-react"
import { ModulePage } from "./module-page"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import {
  blindschichtChecklist,
  blindschichtStrategien,
  type ChecklistItem,
} from "@/data/content"
import { useChecklist } from "@/hooks/use-checklist"
import { cn } from "@/lib/utils"

function getCategoryStyle(category: ChecklistItem["category"]) {
  switch (category) {
    case "critical":
      return {
        border: "border-destructive/30",
        bg: "bg-destructive/5",
        badge: "border-destructive/40 text-destructive",
        label: "Kritisch",
      }
    case "important":
      return {
        border: "border-warning/30",
        bg: "bg-warning/5",
        badge: "border-warning/40 text-warning",
        label: "Wichtig",
      }
    case "standard":
      return {
        border: "border-border",
        bg: "bg-card",
        badge: "border-border text-muted-foreground",
        label: "Standard",
      }
  }
}

export function BlindschichtPage() {
  const { toggle, isChecked, checkedCount, resetAll } =
    useChecklist("blindschicht-v1")

  const total = blindschichtChecklist.length
  const progress = total > 0 ? (checkedCount / total) * 100 : 0
  const allChecked = checkedCount === total

  const criticalItems = blindschichtChecklist.filter((i) => i.category === "critical")
  const importantItems = blindschichtChecklist.filter((i) => i.category === "important")
  const standardItems = blindschichtChecklist.filter((i) => i.category === "standard")

  const criticalDone = criticalItems.every((i) => isChecked(i.id))

  return (
    <ModulePage
      moduleId="M4"
      title="Blindschicht-Strategie"
      description="Checkliste und Strategien für die manlose Schicht (Lights-out). Alle Punkte vor dem Verlassen der Halle abhaken."
      icon={Moon}
    >
      {/* Progress header */}
      <div className="mb-6 rounded-lg border border-border bg-card p-5">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            {allChecked ? (
              <CheckCircle2 className="h-5 w-5 text-success" />
            ) : (
              <Info className="h-5 w-5 text-primary" />
            )}
            <span className="text-sm font-semibold text-foreground">
              {allChecked
                ? "Alle Punkte abgehakt - Freigabe erteilt"
                : `${checkedCount} von ${total} Punkten erledigt`}
            </span>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={resetAll}
            className="text-xs text-muted-foreground hover:text-foreground h-9 px-3"
          >
            <RotateCcw className="mr-1.5 h-3.5 w-3.5" />
            Reset
          </Button>
        </div>
        <Progress value={progress} className="h-2" />
        {!criticalDone && checkedCount > 0 && (
          <p className="mt-3 flex items-center gap-2 text-xs text-destructive">
            <AlertTriangle className="h-3.5 w-3.5" />
            Kritische Punkte noch nicht vollständig abgehakt
          </p>
        )}
      </div>

      {/* Checklist sections */}
      <div className="flex flex-col gap-6 mb-8">
        <ChecklistSection
          title="Kritische Prüfpunkte"
          items={criticalItems}
          isChecked={isChecked}
          toggle={toggle}
        />
        <ChecklistSection
          title="Wichtige Prüfpunkte"
          items={importantItems}
          isChecked={isChecked}
          toggle={toggle}
        />
        <ChecklistSection
          title="Standardprüfungen"
          items={standardItems}
          isChecked={isChecked}
          toggle={toggle}
        />
      </div>

      {/* Strategies */}
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-foreground mb-1">
          Strategien
        </h3>
        <p className="text-sm text-muted-foreground mb-4">
          Empfohlene Vorgehensweisen für die manlose Schicht.
        </p>
      </div>
      <Accordion type="multiple" className="flex flex-col gap-3">
        {blindschichtStrategien.map((strat, i) => (
          <AccordionItem
            key={i}
            value={`strat-${i}`}
            className="rounded-lg border border-border bg-card px-0 overflow-hidden"
          >
            <AccordionTrigger className="px-5 py-4 text-sm font-semibold text-foreground hover:no-underline hover:bg-secondary/50 min-h-[52px]">
              {strat.title}
            </AccordionTrigger>
            <AccordionContent className="px-5 pb-5 pt-2">
              <ul className="flex flex-col gap-2">
                {strat.items.map((item, j) => (
                  <li
                    key={j}
                    className="flex items-start gap-3 text-sm text-secondary-foreground leading-relaxed"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-muted-foreground" />
                    {item}
                  </li>
                ))}
              </ul>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </ModulePage>
  )
}

function ChecklistSection({
  title,
  items,
  isChecked,
  toggle,
}: {
  title: string
  items: ChecklistItem[]
  isChecked: (id: string) => boolean
  toggle: (id: string) => void
}) {
  return (
    <div>
      <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">
        {title}
      </h3>
      <div className="flex flex-col gap-2">
        {items.map((item) => {
          const style = getCategoryStyle(item.category)
          const checked = isChecked(item.id)
          return (
            <button
              key={item.id}
              onClick={() => toggle(item.id)}
              className={cn(
                "flex items-start gap-4 rounded-lg border p-4 text-left transition-all min-h-[64px]",
                checked
                  ? "border-success/30 bg-success/5"
                  : `${style.border} ${style.bg}`,
                "hover:bg-secondary/30"
              )}
            >
              <Checkbox
                checked={checked}
                onCheckedChange={() => toggle(item.id)}
                className="mt-0.5 h-5 w-5 shrink-0"
                aria-label={item.label}
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <span
                    className={cn(
                      "text-sm font-medium",
                      checked
                        ? "text-success line-through"
                        : "text-foreground"
                    )}
                  >
                    {item.label}
                  </span>
                  {!checked && (
                    <Badge
                      variant="outline"
                      className={cn("text-[10px] px-1.5 py-0", style.badge)}
                    >
                      {style.label}
                    </Badge>
                  )}
                </div>
                {item.description && (
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                )}
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
