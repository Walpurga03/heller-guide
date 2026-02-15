import { AppShell } from "@/components/app-shell"
import { ModulePage } from "@/components/module-page"
import { SectionViewer } from "@/components/section-viewer"
import { m1Sections } from "@/data/content"
import { Cog } from "lucide-react"

export default function M1Page() {
  return (
    <AppShell>
      <ModulePage
        moduleId="M1"
        title="Maschinen-Grundlagen"
        description="H6000 Referenz: Achskonfiguration, Arbeitsraumschutz, Schmierstellen und Sicherheit. Alle grundlegenden Informationen zur Heller H6000."
        icon={Cog}
      >
        <SectionViewer sections={m1Sections} />
      </ModulePage>
    </AppShell>
  )
}
