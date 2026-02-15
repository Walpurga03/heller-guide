import { AppShell } from "@/components/app-shell"
import { ModulePage } from "@/components/module-page"
import { SectionViewer } from "@/components/section-viewer"
import { m3Sections } from "@/data/content"
import { Factory } from "lucide-react"

export default function M3Page() {
  return (
    <AppShell>
      <ModulePage
        moduleId="M3"
        title="Fastems FPC Automation"
        description="MMS Palettenpriorisierung, Rüststation, Spannmittel-Dokumentation und Auftragslogik. Alles zur Fastems FPC Automation."
        icon={Factory}
      >
        <SectionViewer sections={m3Sections} />
      </ModulePage>
    </AppShell>
  )
}
