import {
  Cog,
  Cpu,
  Factory,
  Moon,
  AlertTriangle,
  type LucideIcon,
} from "lucide-react"

export interface ModuleInfo {
  id: string
  title: string
  shortTitle: string
  description: string
  icon: LucideIcon
  color: string
  href: string
}

export const modules: ModuleInfo[] = [
  {
    id: "m1",
    title: "Maschinen-Grundlagen",
    shortTitle: "Basics",
    description:
      "H6000 Referenz: Achskonfiguration, Arbeitsraumschutz, Schmierstellen & Sicherheit.",
    icon: Cog,
    color: "text-primary",
    href: "/m1",
  },
  {
    id: "m2",
    title: "Siemens 840D & Werkzeuge",
    shortTitle: "Steuerung",
    description:
      "Handling: JOG/MDA/AUTO Modi, Werkzeugdaten, Standzeitüberwachung & Bruchkontrolle.",
    icon: Cpu,
    color: "text-primary",
    href: "/m2",
  },
  {
    id: "m3",
    title: "Fastems FPC Automation",
    shortTitle: "Automation",
    description:
      "MMS Palettenpriorisierung, Rüststation, Spannmittel & Auftragslogik.",
    icon: Factory,
    color: "text-primary",
    href: "/m3",
  },
  {
    id: "m4",
    title: "Blindschicht-Strategie",
    shortTitle: "Lights-out",
    description:
      "Checkliste für die manlose Schicht: Kühlmittel, Späne, Schwesterwerkzeuge & sichere Läufer.",
    icon: Moon,
    color: "text-accent",
    href: "/m4",
  },
  {
    id: "m5",
    title: "Trouble-Shooting",
    shortTitle: "Störungen",
    description:
      "Fehler-Matrix, typische Fehlercodes, Recovery nach Stromausfall oder Werkzeugbruch.",
    icon: AlertTriangle,
    color: "text-destructive",
    href: "/m5",
  },
]

// M1 Content
export const m1Sections = [
  {
    id: "achskonfiguration",
    title: "Achskonfiguration",
    content: [
      {
        subtitle: "Linearachsen",
        items: [
          "X-Achse: Tischbewegung (links/rechts) - Verfahrweg 800 mm",
          "Y-Achse: Spindelbewegung (hoch/runter) - Verfahrweg 800 mm",
          "Z-Achse: Spindelbewegung (vor/zurück) - Verfahrweg 800 mm",
        ],
      },
      {
        subtitle: "Rundachsen",
        items: [
          "B-Achse: Tischdrehung (horizontal) - Drehbereich 360° endlos",
          "A-Achse (optional): Schwenkachse - Schwenkbereich +/- 120°",
        ],
      },
    ],
  },
  {
    id: "arbeitsraumschutz",
    title: "Arbeitsraumschutz",
    content: [
      {
        subtitle: "Schutztüren",
        items: [
          "Türüberwachung über Sicherheitsschalter (TÜV-geprüft)",
          "Automatische Spindelabschaltung bei Türöffnung im AUTO-Modus",
          "Bypass nur im Einrichtbetrieb (Schlüsselschalter)",
        ],
      },
      {
        subtitle: "Schutzfenster",
        items: [
          "Polycarbonat-Sichtscheibe - regelmäßig auf Beschädigung prüfen",
          "Austausch bei Schlagmarken oder Trübung",
        ],
      },
    ],
  },
  {
    id: "schmierstellen",
    title: "Schmierstellen",
    content: [
      {
        subtitle: "Zentralschmierung",
        items: [
          "Automatische Schmierung über Progressivverteiler",
          "Ölstand täglich kontrollieren (Behälter an Maschinenrückseite)",
          "Ölsorte: Mobilux EP 004 oder gleichwertig",
        ],
      },
      {
        subtitle: "Manuelle Schmierstellen",
        items: [
          "Führungsbahnschmierung: Wöchentlich prüfen",
          "Kugelgewindetriebe: Monatliche Sichtkontrolle",
        ],
      },
    ],
  },
  {
    id: "sicherheit",
    title: "Sicherheit & Not-Halt",
    content: [
      {
        subtitle: "Not-Halt Prozeduren",
        items: [
          "Not-Halt-Taster an Bedienpult und Maschinenrückseite",
          "Betätigung stoppt ALLE Achsbewegungen sofort",
          "Spindel wird per Bremsrampe gestoppt (nicht schlagartig)",
          "Entriegelung: Taster drehen, dann RESET an der Steuerung",
        ],
      },
      {
        subtitle: "Zugangsberechtigungen",
        items: [
          "Schlüsselschalter Stufe 1: Bediener (AUTO/MDA)",
          "Schlüsselschalter Stufe 2: Einrichter (JOG + Schutzbereich)",
          "Schlüsselschalter Stufe 3: Instandhaltung (Vollzugang)",
        ],
      },
    ],
  },
]

// M2 Content
export const m2Sections = [
  {
    id: "betriebsarten",
    title: "Betriebsarten (JOG/MDA/AUTO)",
    content: [
      {
        subtitle: "JOG - Einrichtbetrieb",
        items: [
          "Manuelles Verfahren aller Achsen über Handrad oder Tipptasten",
          "Geschwindigkeit über Override-Poti regelbar (0-120%)",
          "INC-Betrieb: Schrittweises Verfahren (1/10/100/1000 Inkremente)",
          "Referenzpunktfahrt immer in JOG durchführen",
        ],
      },
      {
        subtitle: "MDA - Handeingabe",
        items: [
          "Einzelsätze direkt eingeben und abarbeiten",
          "Ideal zum Testen einzelner NC-Befehle",
          "Kein Programmaufruf nötig",
          "Achtung: Werkzeugwechsel-Befehle immer einzeln testen",
        ],
      },
      {
        subtitle: "AUTO - Automatikbetrieb",
        items: [
          "NC-Programm wird vollautomatisch abgearbeitet",
          "Satzvorlauf (DRY RUN) zur Simulation ohne Spindeldrehung",
          "Einzelsatz-Betrieb (SBL) zum schrittweisen Abarbeiten",
          "Override für Vorschub und Spindeldrehzahl jederzeit regelbar",
        ],
      },
    ],
  },
  {
    id: "satzvorlauf",
    title: "Satzvorlauf-Logik",
    content: [
      {
        subtitle: "Ablauf Satzvorlauf",
        items: [
          "1. Programm im AUTO-Modus laden",
          "2. SATZVORLAUF-Taste drücken",
          "3. Zielsatz eingeben (z.B. N1500)",
          "4. Steuerung berechnet alle Zustände bis zum Zielsatz",
          "5. START drücken - Maschine positioniert und arbeitet ab Zielsatz",
        ],
      },
      {
        subtitle: "Wichtige Hinweise",
        items: [
          "Werkzeugwechsel werden im Vorlauf simuliert",
          "Spannzustand muss manuell geprüft werden",
          "M-Befehle (Kühlmittel etc.) werden im Vorlauf NICHT ausgeführt",
        ],
      },
    ],
  },
  {
    id: "werkzeugdaten",
    title: "Werkzeugdaten-Management",
    content: [
      {
        subtitle: "Werkzeugparameter",
        items: [
          "Länge (L): Vermessung über Werkzeug-Voreinstellgerät oder Messtaster",
          "Radius (R): Fräserradius für die Bahnkorrektur (G41/G42)",
          "Verschleißwerte: Delta-L und Delta-R für Nachkorrekturen",
          "Werkzeugtyp: Korrekte Zuordnung (Fräser/Bohrer/Gewindebohrer)",
        ],
      },
      {
        subtitle: "Standzeit-Überwachung",
        items: [
          "Standzeiterfassung über T-Nummer in der Werkzeugliste",
          "Vorwarnung bei 80% der eingestellten Standzeit",
          "Automatischer Wechsel auf Schwesterwerkzeug bei Standzeitende",
          "Standzeitreset nach Werkzeugtausch nicht vergessen!",
        ],
      },
    ],
  },
  {
    id: "bruchkontrolle",
    title: "Bruchkontrolle (SBBK)",
    content: [
      {
        subtitle: "Satzbezogene Bruchkontrolle",
        items: [
          "Kontrollzyklus wird nach definierten NC-Sätzen aufgerufen",
          "Messtaster prüft Werkzeuglänge gegen Sollwert",
          "Toleranzband einstellbar (typisch: +/- 0,5 mm)",
          "Bei Bruch: Automatischer Stopp + Alarmmeldung",
        ],
      },
      {
        subtitle: "Bohrerbruchkontrolle",
        items: [
          "Spezialzyklus für Bohrer und Gewindebohrer",
          "Prüfung über Kraftsensor oder Längenkontrolle",
          "Einrichtung: Parameter in Werkzeug-Verwaltung hinterlegen",
          "Empfehlung: Bei allen Bohrungen > 8mm Tiefe aktivieren",
        ],
      },
    ],
  },
]

// M3 Content
export const m3Sections = [
  {
    id: "mms",
    title: "MMS - Manufacturing Management System",
    content: [
      {
        subtitle: "Palettenpriorisierung",
        items: [
          "Priorität 1 (Hoch): Eilaufträge und Nacharbeit",
          "Priorität 2 (Normal): Serienproduktion",
          "Priorität 3 (Niedrig): Vorfertigung und Puffer",
          "Prioritäten werden am FPC-Terminal oder über MMS-Software gesetzt",
        ],
      },
      {
        subtitle: "Statusanzeigen",
        items: [
          "GRÜN: Palette bereit / Auftrag abgeschlossen",
          "GELB: Palette in Bearbeitung / Warte auf Werkzeug",
          "ROT: Fehler / Palette gesperrt",
          "BLAU: Palette in Rüststation",
        ],
      },
    ],
  },
  {
    id: "rueststation",
    title: "Rüststation",
    content: [
      {
        subtitle: "Paletten Ein-/Aussteuern",
        items: [
          "1. Rüststation am FPC-Terminal anfordern",
          "2. Palette wird automatisch zur Rüstposition transportiert",
          "3. Aufspannung gemäß Rüstplan durchführen",
          "4. Spannung mit Drehmomentschlüssel überprüfen",
          "5. Palette über Terminal freigeben (Status: BEREIT)",
        ],
      },
      {
        subtitle: "Spannmittel-Dokumentation",
        items: [
          "Jede Palette hat eine zugewiesene Spannvorrichtung",
          "Spannkraft: Dokumentiert im Rüstplan (min/max Nm)",
          "Nullpunkt: Fest definiert pro Vorrichtung",
          "Wechsel der Spannvorrichtung: Nur nach Freigabe durch Einrichter",
        ],
      },
    ],
  },
  {
    id: "auftragslogik",
    title: "Auftragslogik",
    content: [
      {
        subtitle: "NC-Programm Verknüpfung",
        items: [
          "Jede Palette ist einem NC-Programm zugeordnet",
          "Zuordnung erfolgt über MMS-Auftragsverwaltung",
          "Programmname und Palettenplatz müssen übereinstimmen",
          "Bei Änderung: Immer in MMS UND an der Steuerung aktualisieren",
        ],
      },
      {
        subtitle: "Palettenplatz-Verwaltung",
        items: [
          "Speicherplätze im Regalsystem: Nummeriert (P001 - P060)",
          "Freie Plätze werden automatisch vom FPC zugewiesen",
          "Reservierung möglich für Eilaufträge",
          "Belegungsplan im MMS-Dashboard einsehbar",
        ],
      },
    ],
  },
]

// M4 Content - Blindschicht Checkliste
export interface ChecklistItem {
  id: string
  label: string
  category: "critical" | "important" | "standard"
  description?: string
}

export const blindschichtChecklist: ChecklistItem[] = [
  {
    id: "kuehlmittel",
    label: "Kühlmittelstand geprüft",
    category: "critical",
    description:
      "Tank muss mind. 75% gefüllt sein. Konzentration: 6-8% (Refraktometer).",
  },
  {
    id: "spaene",
    label: "Spänekapazität ausreichend",
    category: "critical",
    description:
      "Späneförderer muss leer sein. Container-Füllstand unter 60%.",
  },
  {
    id: "schwesterwerkzeuge",
    label: "Schwesterwerkzeuge verfügbar",
    category: "critical",
    description:
      "Alle Werkzeuge mit Standzeit < 30% müssen ein Schwesterwerkzeug im Magazin haben.",
  },
  {
    id: "druckluft",
    label: "Druckluft geprüft (min. 6 bar)",
    category: "critical",
    description:
      "Manometer an der Maschinenrückseite ablesen. Unter 6 bar: NICHT starten.",
  },
  {
    id: "hydraulik",
    label: "Hydraulikdruck geprüft",
    category: "important",
    description:
      "Spannhydraulik muss stabil auf Sollwert stehen (typisch 40-60 bar).",
  },
  {
    id: "paletten_status",
    label: "Alle Paletten-Status im MMS geprüft",
    category: "important",
    description:
      "Keine Paletten im Fehlerstatus (ROT). Alle geplanten Aufträge auf BEREIT.",
  },
  {
    id: "programme",
    label: "NC-Programme auf aktuellem Stand",
    category: "important",
    description:
      "Versionsnummer gegen Rüstplan abgleichen. Keine Test-Programme aktiv.",
  },
  {
    id: "messprotokoll",
    label: "Letzte Messprotokolle i.O.",
    category: "important",
    description:
      "Letztes gefertigtes Teil vermessen. Maße innerhalb Toleranz.",
  },
  {
    id: "laufer",
    label: "Nur sichere Läufer eingeplant",
    category: "standard",
    description:
      "Komplexe oder neue Programme NICHT für die Blindschicht einplanen.",
  },
  {
    id: "alarm_liste",
    label: "Alarm-Historie geprüft",
    category: "standard",
    description:
      "Keine wiederkehrenden Alarme in den letzten 2 Stunden. Sporadische Fehler dokumentieren.",
  },
  {
    id: "tueren",
    label: "Schutztüren geschlossen",
    category: "standard",
    description:
      "Alle Türen und Klappen geschlossen. Lichtschranken frei.",
  },
  {
    id: "beleuchtung",
    label: "Hallenbeleuchtung auf Nachtmodus",
    category: "standard",
    description:
      "Notbeleuchtung aktiv, Hauptbeleuchtung kann reduziert werden.",
  },
]

export const blindschichtStrategien = [
  {
    title: "Sichere Läufer priorisieren",
    items: [
      "Nur bewährte Programme ohne bekannte Probleme einplanen",
      "Neue oder geänderte Programme nur unter Aufsicht laufen lassen",
      "Lange Laufzeiten bevorzugen (weniger Werkzeugwechsel)",
      "Teile mit geringer Werkzeugbelastung zuerst einplanen",
    ],
  },
  {
    title: "Werkzeugstrategie",
    items: [
      "Schwesterwerkzeuge für ALLE kritischen Werkzeuge bestücken",
      "Standzeiten konservativ einstellen (70% des Normalwerts)",
      "Bruchkontrolle für alle Bohroperationen aktivieren",
      "Reservewerkzeuge im Magazin für Fräser > D10 bereithalten",
    ],
  },
  {
    title: "Überwachung",
    items: [
      "FPC-Fernüberwachung aktivieren (SMS/E-Mail bei Alarm)",
      "Kamera-System auf Späneförderer und Maschinenraum ausrichten",
      "Automatische Abschaltung bei 3 aufeinanderfolgenden Alarmen",
      "Nächsten Bereitschaftsdienst informieren (Telefonnummer aushängen)",
    ],
  },
]

// M5 Content - Troubleshooting
export interface ErrorCode {
  code: string
  source: "maschine" | "automation" | "steuerung"
  severity: "critical" | "warning" | "info"
  title: string
  cause: string
  solution: string[]
}

export const errorCodes: ErrorCode[] = [
  {
    code: "AL 700",
    source: "maschine",
    severity: "critical",
    title: "Werkzeugbruch erkannt",
    cause: "Messtaster hat Bruch oder übermäßigen Verschleiß detektiert.",
    solution: [
      "1. Maschine in JOG-Modus schalten",
      "2. Gebrochenes Werkzeug identifizieren (T-Nummer im Alarm)",
      "3. Werkstück auf Beschädigung prüfen",
      "4. Neues Werkzeug einwechseln und vermessen",
      "5. Bruchkontrolle erneut durchführen",
      "6. Programm ab letztem sicherem Satz fortsetzen",
    ],
  },
  {
    code: "AL 2100",
    source: "maschine",
    severity: "critical",
    title: "Spindel-Überlast",
    cause: "Spindelmoment hat Grenzwert überschritten. Mögliche Ursachen: Stumpfes Werkzeug, falsche Schnittdaten, Aufmaßproblem.",
    solution: [
      "1. Sofortiger Programmstopp (kein Not-Halt nötig)",
      "2. Werkzeug auf Verschleiß prüfen",
      "3. Schnittdaten im Programm kontrollieren",
      "4. Aufmaß des Rohteils prüfen",
      "5. Spindel auf ungewöhnliche Geräusche prüfen",
      "6. Bei wiederholtem Auftreten: Instandhaltung rufen",
    ],
  },
  {
    code: "AL 380",
    source: "steuerung",
    severity: "warning",
    title: "Achse nicht referenziert",
    cause: "Nach Stromausfall oder Not-Halt sind die Referenzpunkte verloren.",
    solution: [
      "1. Alle Achsen manuell von Endlagen freifahren",
      "2. Referenzpunktfahrt durchführen (Reihenfolge: Z, dann X, Y, B)",
      "3. Referenzpunkt-Status in der Achsanzeige prüfen (alle grün)",
      "4. Testfahrt im Leerlauf durchführen",
    ],
  },
  {
    code: "FPC-E01",
    source: "automation",
    severity: "critical",
    title: "Paletten-Transfer Fehler",
    cause: "Palette konnte nicht korrekt übergeben werden. Sensor oder mechanische Blockade.",
    solution: [
      "1. Transferbereich visuell prüfen (Späne, Fremdkörper?)",
      "2. Palette manuell nachpositionieren (nur Einrichter!)",
      "3. Sensoren am Übergabeplatz reinigen",
      "4. Transfer erneut starten am FPC-Terminal",
      "5. Bei Wiederholung: Mechanische Führungen prüfen",
    ],
  },
  {
    code: "FPC-E12",
    source: "automation",
    severity: "warning",
    title: "Magazinplatz belegt",
    cause: "Der zugewiesene Palettenplatz ist bereits belegt oder als defekt markiert.",
    solution: [
      "1. Belegungsplan im MMS prüfen",
      "2. Betroffenen Platz inspizieren",
      "3. Alternative Platz zuweisen oder blockierten Platz freigeben",
      "4. Bei Hardware-Defekt: Platz im System sperren und melden",
    ],
  },
  {
    code: "AL 6510",
    source: "steuerung",
    severity: "info",
    title: "Programm-Ende erreicht",
    cause: "NC-Programm wurde regulär beendet (M30).",
    solution: [
      "Normaler Betriebszustand - kein Eingriff nötig.",
      "Nächster Auftrag wird automatisch vom FPC geladen.",
    ],
  },
  {
    code: "AL 1200",
    source: "maschine",
    severity: "warning",
    title: "Kühlmittelstand niedrig",
    cause: "Füllstand im Kühlmitteltank unter Mindestgrenze.",
    solution: [
      "1. Kühlmittel nachfüllen (Mischungsverhältnis beachten)",
      "2. Konzentration mit Refraktometer prüfen (6-8%)",
      "3. Auf Leckagen im Kühlmittelkreislauf prüfen",
      "4. Programm kann nach Nachfüllen fortgesetzt werden",
    ],
  },
]

export const recoveryProcedures = [
  {
    id: "stromausfall",
    title: "Wiederanlauf nach Stromausfall",
    steps: [
      "1. Hauptschalter einschalten und Steuerung hochfahren lassen",
      "2. NOT-HALT entriegeln (Taster drehen)",
      "3. Alarm-Historie prüfen und quittieren",
      "4. Referenzpunktfahrt aller Achsen durchführen (Z, X, Y, B)",
      "5. Werkzeugmagazin synchronisieren (Werkzeugliste prüfen)",
      "6. Spannstatus aller Paletten manuell verifizieren",
      "7. FPC-System neu verbinden (Auto-Reconnect abwarten)",
      "8. Testlauf mit leerem Programm (Trockenlauf)",
      "9. Produktion schrittweise wieder aufnehmen",
    ],
  },
  {
    id: "werkzeugbruch",
    title: "Recovery nach Werkzeugbruch",
    steps: [
      "1. Maschine in JOG-Modus schalten",
      "2. Spindel manuell zum Werkzeugwechselpunkt fahren",
      "3. Gebrochenes Werkzeug entfernen und Bruchstücke suchen",
      "4. Maschinenraum auf Bruchstücke kontrollieren (auch in der Spannvorrichtung!)",
      "5. Neues Werkzeug einsetzen und vermessen",
      "6. Werkstück auf Beschädigung prüfen",
      "7. Programm ab letztem Werkzeugwechsel neu starten (Satzvorlauf)",
      "8. Erste Bearbeitung mit reduziertem Vorschub (50%)",
    ],
  },
  {
    id: "kollision",
    title: "Recovery nach Kollision",
    steps: [
      "1. SOFORT Not-Halt betätigen",
      "2. Situation dokumentieren (Foto, Achspositionen notieren)",
      "3. Instandhaltung und Schichtleiter informieren",
      "4. KEINE Achsbewegung ohne Freigabe der Instandhaltung!",
      "5. Werkzeug und Spindel auf Schäden prüfen (lassen)",
      "6. Geometrieprüfung der betroffenen Achsen durchführen",
      "7. Nach Freigabe: Referenzpunktfahrt und Testlauf",
    ],
  },
]

// Searchable content index
export interface SearchItem {
  title: string
  section: string
  module: string
  moduleHref: string
  keywords: string
}

export function getSearchIndex(): SearchItem[] {
  const items: SearchItem[] = []

  m1Sections.forEach((section) => {
    section.content.forEach((c) => {
      items.push({
        title: `${section.title} - ${c.subtitle}`,
        section: section.id,
        module: "M1: Maschinen-Grundlagen",
        moduleHref: "/m1",
        keywords: [section.title, c.subtitle, ...c.items].join(" ").toLowerCase(),
      })
    })
  })

  m2Sections.forEach((section) => {
    section.content.forEach((c) => {
      items.push({
        title: `${section.title} - ${c.subtitle}`,
        section: section.id,
        module: "M2: Siemens 840D",
        moduleHref: "/m2",
        keywords: [section.title, c.subtitle, ...c.items].join(" ").toLowerCase(),
      })
    })
  })

  m3Sections.forEach((section) => {
    section.content.forEach((c) => {
      items.push({
        title: `${section.title} - ${c.subtitle}`,
        section: section.id,
        module: "M3: Fastems FPC",
        moduleHref: "/m3",
        keywords: [section.title, c.subtitle, ...c.items].join(" ").toLowerCase(),
      })
    })
  })

  blindschichtChecklist.forEach((item) => {
    items.push({
      title: item.label,
      section: "checklist",
      module: "M4: Blindschicht",
      moduleHref: "/m4",
      keywords: [item.label, item.description || ""].join(" ").toLowerCase(),
    })
  })

  errorCodes.forEach((ec) => {
    items.push({
      title: `${ec.code}: ${ec.title}`,
      section: ec.code,
      module: "M5: Trouble-Shooting",
      moduleHref: "/m5",
      keywords: [ec.code, ec.title, ec.cause, ...ec.solution]
        .join(" ")
        .toLowerCase(),
    })
  })

  return items
}
