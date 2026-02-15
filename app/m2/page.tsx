import { AppShell } from "@/components/app-shell"
import { ModulePage } from "@/components/module-page"
import { SectionViewer } from "@/components/section-viewer"
import { m2Sections } from "@/data/content"
import { Cpu } from "lucide-react"

export default function M2Page() {
  return (
    <AppShell>
      <ModulePage
        moduleId="M2"
        title="Siemens 840D & Werkzeuge"
        description="Betriebsarten, Satzvorlauf-Logik, Werkzeugdaten-Management und Bruchkontrolle. Alle Informationen zur Siemens 840D Steuerung."
        icon={Cpu}
      >
        <SectionViewer sections={m2Sections} />
      </ModulePage>
    </AppShell>
  )
}
