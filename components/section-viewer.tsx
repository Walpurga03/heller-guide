"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

interface SectionContent {
  subtitle: string
  items: string[]
}

interface Section {
  id: string
  title: string
  content: SectionContent[]
}

interface SectionViewerProps {
  sections: Section[]
  defaultOpen?: string[]
}

export function SectionViewer({ sections, defaultOpen }: SectionViewerProps) {
  return (
    <Accordion
      type="multiple"
      defaultValue={defaultOpen || [sections[0]?.id]}
      className="flex flex-col gap-3"
    >
      {sections.map((section) => (
        <AccordionItem
          key={section.id}
          value={section.id}
          className="rounded-lg border border-border bg-card px-0 overflow-hidden"
        >
          <AccordionTrigger className="px-5 py-4 text-base font-semibold text-foreground hover:no-underline hover:bg-secondary/50 min-h-[56px] [&[data-state=open]]:border-b [&[data-state=open]]:border-border">
            {section.title}
          </AccordionTrigger>
          <AccordionContent className="px-5 pb-5 pt-4">
            <div className="flex flex-col gap-6">
              {section.content.map((block, i) => (
                <div key={i}>
                  <h4 className="mb-3 text-sm font-semibold text-primary">
                    {block.subtitle}
                  </h4>
                  <ul className="flex flex-col gap-2">
                    {block.items.map((item, j) => (
                      <li
                        key={j}
                        className="flex items-start gap-3 text-sm text-secondary-foreground leading-relaxed"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-muted-foreground" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}
