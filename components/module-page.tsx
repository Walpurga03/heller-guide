import { Badge } from "@/components/ui/badge"
import type { LucideIcon } from "lucide-react"

interface ModulePageProps {
  moduleId: string
  title: string
  description: string
  icon: LucideIcon
  children: React.ReactNode
}

export function ModulePage({
  moduleId,
  title,
  description,
  icon: Icon,
  children,
}: ModulePageProps) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-6 lg:px-8 lg:py-10">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            <Icon className="h-5 w-5 text-primary" />
          </div>
          <Badge
            variant="outline"
            className="border-border text-muted-foreground text-xs font-mono uppercase"
          >
            {moduleId}
          </Badge>
        </div>
        <h1 className="text-2xl font-bold text-foreground lg:text-3xl text-balance">
          {title}
        </h1>
        <p className="mt-2 text-sm text-muted-foreground leading-relaxed lg:text-base">
          {description}
        </p>
      </div>
      {children}
    </div>
  )
}
