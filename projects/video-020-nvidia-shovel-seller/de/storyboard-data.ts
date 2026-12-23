// Lean — „Nvidia: der Schaufelverkäufer", deutsche Fassung von video-020-nvidia-shovel-seller/en.
// Script: /translate-video aus der freigegebenen EN-Fassung (translation-notes.de.md), Szenen 1:1 wie EN.
// Gesprochen von Edge de-DE-ChristophNeural, Speed 1.15 (Standard des de/-Ordners), Anrede „du".
// Bild: VISUAL_STYLE "icon", style-d props/chip trägt die Geschichte, jede Bühne einmal,
// das Hook-Bild (Gold graben vs. Schaufeln verkaufen) kehrt am Ende zurück. cat_explain vermieden.

import type { LeanAuthoredScene } from "../../../src/types/storyboard";

export const QUALITY_PROFILE = "lean";
export const VISUAL_STYLE = "icon";

export const CAST = {
  host: { src: "characters/cat_talk", poseFamily: "narrator" as const },
  jensen: { src: "characters/cat_business" },
  valentine: { src: "characters/cat_investor_contract" },
  tsmc: { src: "characters/cat_worker" },
};

export const SCENES: LeanAuthoredScene[] = [
  // ── Cold open ────────────────────────────────────────────────────────
  {
    marker: "1997 hatte diese Firma nur noch Geld",
    grammar: "STAT_REVEAL", emotion: "surprise", heroVisual: true,
    purpose: "Hook: ein Monat Gehälter vom Ende entfernt.",
    viewerFocus: "1 Monat",
    slots: { stat: "1 Monat", anchor: "finance/wallet", who: "characters/cat_surprised", caption: "Gehälter · 1997" },
  },
  {
    marker: "Heute gehört sie zu den wertvollsten Unternehmen",
    grammar: "CHAR_PROP", emotion: "happy",
    purpose: "Heute fast an der Weltspitze.",
    viewerFocus: "Katze mit Pokal",
    slots: { who: "characters/cat_sunglasses", prop: "props/trophy", label: "Ganz oben" },
  },
  {
    marker: "Stell ChatGPT eine Frage",
    grammar: "BUILD_UP", emotion: "curious",
    purpose: "Alltagsdinge, die auf ihren Chips laufen.",
    viewerFocus: "Chat, KI-Video, Gaming",
    slots: { icons: "props/smartphone|props/brain|props/tv", items: "ChatGPT|KI-Video|Gaming", who: "characters/cat_think" },
    beats: [
      { text: "schau dir ein KI-Video an", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "oder spiel einfach ein Spiel", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Irgendwo auf dem Weg arbeitet einer ihrer Chips",
    grammar: "CHAR_PROP", emotion: "curious",
    purpose: "Ein Chip hinter allem.",
    viewerFocus: "der Chip",
    slots: { who: "characters/cat_point_left", prop: "props/chip", label: "Auf Hochtouren" },
  },
  {
    marker: "Diese Firma heißt Nvidia. Ich bin die Erklär-Katze",
    grammar: "TABLEAU", emotion: "happy",
    purpose: "Kanal-Intro in der Bibliothek.",
    viewerFocus: "Host mit dem Buch",
    slots: { stage: "assets/scenes/library.svg", who: "host", anchorA: "table", prop: "props/book", propPlacement: "right", caption: "Nvidia" },
  },
  {
    marker: "Für mich ist Nvidia das Lehrbuchbeispiel",
    grammar: "VISUAL_METAPHOR", emotion: "curious",
    purpose: "Goldrausch: Gräber vs. Schaufelverkäufer.",
    viewerFocus: "graben vs. Schaufeln verkaufen",
    slots: { setup: "Gold graben", payoff: "Schaufeln verkaufen", leftAsset: "worker", rightAsset: "finance/revenue" },
    beats: [
      { text: "die allen anderen die Schaufeln verkaufen", importance: 0.7, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Wie immer gilt: Dieses Video dient nur der Information",
    grammar: "SOLO", emotion: "neutral",
    purpose: "Disclaimer.",
    viewerFocus: "KEINE BERATUNG",
    slots: { who: "characters/cat_think", keyword: "Keine Beratung", prop: "finance/warning" },
  },

  // ── 1993: Denny's ────────────────────────────────────────────────────
  {
    marker: "Nvidias Geschichte beginnt 1993 in einem Denny's",
    grammar: "TABLEAU", emotion: "neutral",
    purpose: "Drei Ingenieure in einem billigen Diner.",
    viewerFocus: "Gründer am Diner-Tisch",
    slots: { stage: "assets/scenes/restaurant.svg", who: "jensen", anchorA: "seat_left", seatB: "characters/cat_think", anchorB: "seat_right", caption: "Denny's · 1993" },
  },
  {
    marker: "Sie hießen Jensen Huang",
    grammar: "ICON_TRIPLE", emotion: "neutral",
    purpose: "Die drei Gründer.",
    viewerFocus: "drei Namen",
    slots: { items: "Jensen Huang|Malachowsky|Curtis Priem", icons: "people/person|people/person|people/person" },
    beats: [
      { text: "Chris Malachowsky", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "Curtis Priem", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Sie schauten auf eine Ecke, die der Rest der Welt",
    grammar: "COMPARE", emotion: "curious",
    purpose: "PCs: selten zu Hause, meist im Büro.",
    viewerFocus: "Zuhause vs. Büro",
    slots: { left: "Selten daheim", right: "Nur im Büro", leftAsset: "finance/house", rightAsset: "people/company" },
    beats: [
      { text: "Man fand sie vor allem in Büros", importance: 0.5, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Aber die drei glaubten, dass der PC",
    grammar: "CHAR_PROP", emotion: "hopeful",
    purpose: "Die Nische: 3D-Grafik für Spiele.",
    viewerFocus: "Katze mit Bildschirm",
    slots: { who: "jensen", prop: "props/tv", label: "3D für Spiele" },
  },
  {
    marker: "Computer waren damals für die Arbeit gebaut",
    grammar: "TABLEAU", emotion: "sarcastic",
    purpose: "Langweilige Arbeitsmaschinen.",
    viewerFocus: "gelangweilte Katze am Schreibtisch",
    slots: { stage: "assets/scenes/office_desk.svg", who: "characters/cat_shrug", anchorA: "desk", caption: "Öde PCs" },
  },
  {
    marker: "Spiele waren technisch schwer zu entwickeln",
    grammar: "COMPARE", emotion: "curious",
    purpose: "Schwer zu bauen, aber sie verkaufen sich.",
    viewerFocus: "schwer vs. verkauft sich",
    slots: { left: "Schwer zu bauen", right: "Verkauft sich", leftAsset: "props/brain", rightAsset: "finance/revenue" },
    beats: [
      { text: "aber sie verkauften sich extrem gut", importance: 0.5, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Eine mutige Idee, aber kaum jemand glaubte daran.",
    grammar: "STAT_REVEAL", emotion: "sad",
    purpose: "Nur 40.000 Dollar zum Start.",
    viewerFocus: "40.000 $",
    slots: { stat: "40.000 $", anchor: "finance/wallet", who: "characters/cat_sad", caption: "Zu wenig" },
  },

  // ── Sequoia ──────────────────────────────────────────────────────────
  {
    marker: "Also griff Jensen auf alte Kontakte zurück.",
    grammar: "TABLEAU", emotion: "neutral",
    purpose: "Vorgestellt bei Don Valentine von Sequoia.",
    viewerFocus: "Jensen trifft den Investor",
    slots: { stage: "assets/scenes/boardroom.svg", who: "jensen", anchorA: "seat_left", seatB: "valentine", anchorB: "seat_right", caption: "Sequoia Capital" },
  },
  {
    marker: "Jensen gab später zu: Er war so nervös",
    grammar: "CHAR_PROP", emotion: "concern",
    purpose: "Wackeliger Pitch, trotzdem finanziert.",
    viewerFocus: "nervöse Katze",
    slots: { who: "characters/cat_surprised", prop: "props/hourglass", label: "Wackliger Pitch" },
    beats: [
      { text: "Sequoia investierte trotzdem", importance: 0.6, kind: "turn", action: "swap_pose", targetSlot: "who", targetAssetId: "characters/cat_happy" },
    ],
  },
  {
    marker: "Manchen Berichten zufolge summierte sich",
    grammar: "DIALOGUE_QA", emotion: "sarcastic",
    purpose: "Valentines Warnung.",
    viewerFocus: "Investor warnt Gründer",
    slots: { asker: "valentine", answerer: "jensen", askerText: "Verlier es nicht!", answererText: "Verstanden." },
    beats: [
      { text: "Wenn du mein Geld verlierst", importance: 0.7, kind: "turn", action: "handoff", targetSlot: "answerer" },
    ],
  },

  // ── NV1 flop → 30 days ───────────────────────────────────────────────
  {
    marker: "Mit dem Geld in der Hand brachte die Firma",
    grammar: "CHAR_PROP", emotion: "hopeful",
    purpose: "Erstes Produkt: NV1, 1995.",
    viewerFocus: "der NV1-Chip",
    slots: { who: "characters/cat_happy", prop: "props/chip", label: "NV1 · 1995" },
  },
  {
    marker: "Der NV1 wurde ein totaler Flop.",
    grammar: "BUILD_UP", emotion: "surprise",
    purpose: "250.000 geliefert, 249.000 zurück, <1 % verkauft.",
    viewerFocus: "250.000 / 249.000 / <1%",
    slots: { icons: "props/chip|finance/loss|cross", items: "250.000 raus|249.000 zurück|<1% verkauft", who: "characters/cat_surprised" },
    beats: [
      { text: "Laut einer bekannten Erzählung", importance: 0.6, kind: "number", action: "advance", targetSlot: "next" },
      { text: "Weniger als ein Prozent", importance: 0.6, kind: "number", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Dieser Fehlschlag hätte die Firma fast ausgelöscht.",
    grammar: "CAUSE_EFFECT", emotion: "sad",
    purpose: "Sega-Deal geplatzt, Entlassungen.",
    viewerFocus: "Deal weg → Entlassungen",
    slots: { cause: "Sega-Deal weg", effect: "Entlassungen", causeIcon: "cross", effectIcon: "worker" },
    beats: [
      { text: "Nvidia musste eine ganze Welle", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Als Nvidia 1997 sein Rettungsprodukt herausbrachte",
    grammar: "STAT_REVEAL", emotion: "sad",
    purpose: "Rückgriff auf den Hook: noch ein Monat.",
    viewerFocus: "1 Monat",
    slots: { stat: "1 Monat", anchor: "props/hourglass", who: "characters/cat_sad", caption: "RIVA 128 · 1997" },
  },
  {
    marker: "Aus diesem Moment entstand ein inoffizielles Motto",
    grammar: "SOLO", emotion: "urgent",
    purpose: "Das Motto: dreißig Tage von der Pleite entfernt.",
    viewerFocus: "30 TAGE",
    slots: { who: "characters/cat_surprised", keyword: "30 Tage", prop: "props/calendar" },
  },
  {
    marker: "Es wurde Teil der Kultur.",
    grammar: "CHAR_PROP", emotion: "urgent",
    purpose: "Handeln, als könnte man morgen sterben.",
    viewerFocus: "Feuer neben der Katze",
    slots: { who: "characters/cat_point_left", prop: "props/fire", label: "Nie bequem" },
  },
  {
    marker: "Zum Glück lag Nvidia diesmal richtig.",
    grammar: "STAT_REVEAL", emotion: "happy",
    purpose: "RIVA 128 verkauft eine Million in vier Monaten.",
    viewerFocus: "1 Mio.",
    slots: { stat: "1 Mio.", anchor: "finance/trending_up", who: "characters/cat_happy", caption: "In 4 Monaten" },
  },
  {
    marker: "Der größte Meilenstein dieser Zeit kam aber 1999.",
    grammar: "CHAR_PROP", emotion: "happy",
    purpose: "GeForce 256 prägt den Begriff GPU.",
    viewerFocus: "die erste GPU",
    slots: { who: "characters/cat_teacher", prop: "props/chip", label: "Die erste GPU" },
  },
  {
    marker: "In den Zweitausendern baute Nvidia seine Macht",
    grammar: "TABLEAU", emotion: "happy",
    purpose: "Dominanz im Gaming, die erste Xbox.",
    viewerFocus: "Kind zockt auf dem Sofa",
    slots: { stage: "assets/scenes/living_room.svg", who: "characters/cat_child_boy", anchorA: "sofa_left", prop: "props/tv", propPlacement: "right", caption: "Erste Xbox" },
  },
  {
    marker: "Aber langsam tappte Nvidia in eine Falle.",
    grammar: "SOLO", emotion: "concern",
    purpose: "Festgelegt als Gamer-Chip-Firma.",
    viewerFocus: "GAMER-CHIPS",
    slots: { who: "characters/cat_shrug", keyword: "Gamer-Chips", prop: "warning" },
  },
  {
    marker: "Der Wettbewerb mit Intel und AMD lief nicht schlecht",
    grammar: "COMPARE", emotion: "concern",
    purpose: "Eingeklemmt neben zwei Riesen.",
    viewerFocus: "Riesen vs. Nvidia",
    slots: { left: "Intel · AMD", right: "Nvidia", leftAsset: "people/company", rightAsset: "props/chip" },
    beats: [
      { text: "Nvidia brauchte etwas Neues", importance: 0.5, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },

  // ── CUDA ─────────────────────────────────────────────────────────────
  {
    marker: "Also brachte Nvidia 2006 eine Softwareplattform",
    grammar: "CAUSE_EFFECT", emotion: "hopeful",
    purpose: "CUDA macht Spiele-GPUs zu Wissenschaftswerkzeugen.",
    viewerFocus: "Spiele-GPU → Wissenschaft",
    slots: { cause: "Spiele-GPU", effect: "CUDA · Forschung", causeIcon: "props/tv", effectIcon: "props/brain" },
    beats: [
      { text: "für ganz normale wissenschaftliche Berechnungen", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Das ist wichtig. Stell dir eine CPU",
    grammar: "TABLEAU", emotion: "neutral",
    purpose: "CPU = ein brillanter Professor.",
    viewerFocus: "Professor an der Tafel",
    slots: { stage: "assets/scenes/classroom.svg", who: "characters/cat_teacher", anchorA: "board", caption: "CPU = Professor" },
  },
  {
    marker: "Eine GPU ist eher wie eine Armee",
    grammar: "CHAR_PROP", emotion: "happy",
    purpose: "GPU = Tausende Kinder mit einfachen Rechnungen.",
    viewerFocus: "Schulkind mit der Schule",
    slots: { who: "characters/cat_child_school", prop: "props/school", label: "Tausende Kinder" },
  },
  {
    marker: "Bei Problemen, die sich in viele kleine Stücke",
    grammar: "COMPARE", emotion: "surprise",
    purpose: "Die Armee gewinnt bei parallelen Problemen — wie KI.",
    viewerFocus: "Professor vs. Armee",
    slots: { left: "1 Professor", right: "100x schneller", leftAsset: "props/book", rightAsset: "props/school" },
    beats: [
      { text: "schlägt diese Armee den Professor", importance: 0.6, kind: "number", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Nach 2006 steckte Nvidia jahrelang Geld in CUDA",
    grammar: "TABLEAU", emotion: "concern",
    purpose: "Jahre der Aussaat, keine Ernte.",
    viewerFocus: "Katze auf dem Feld",
    slots: { stage: "assets/scenes/farm_field.svg", who: "characters/cat_worker", anchorA: "stand", caption: "Noch kein Gewinn" },
  },
  {
    marker: "Forscher an Universitäten entdeckten",
    grammar: "DIAGRAM", emotion: "hopeful",
    purpose: "GPU + CUDA → Deep Learning.",
    viewerFocus: "GPU, CUDA, Deep Learning",
    slots: { items: "GPU|+ CUDA|Deep Learning", icons: "props/chip|props/book|props/brain" },
    beats: [
      { text: "zusammen mit CUDA", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "Deep Learning wurde dadurch", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Der Durchbruch kam, als ein Bilderkennungsmodell",
    grammar: "TABLEAU", emotion: "happy",
    purpose: "Sieg im großen Wettbewerb.",
    viewerFocus: "Katze mit Pokal im Stadion",
    slots: { stage: "assets/scenes/stadium.svg", who: "characters/cat_sunglasses", anchorA: "stand", prop: "props/trophy", propPlacement: "right", caption: "Sieg 2012" },
  },
  {
    marker: "Die Saat, die Nvidia gesät hatte",
    grammar: "BUILD_UP", emotion: "happy",
    purpose: "GPU 1999 + CUDA 2006 zahlen sich endlich aus.",
    viewerFocus: "Saat → Ernte",
    slots: { icons: "props/chip|props/book|finance/profit", items: "GPU 1999|CUDA 2006|Ernte" },
    beats: [
      { text: "und CUDA 2006", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "ging endlich auf", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Den Rest kennst du. Als ChatGPT",
    grammar: "STAT_REVEAL", emotion: "surprise",
    purpose: "ChatGPT startet das Rennen um Rechenleistung.",
    viewerFocus: "2022",
    slots: { stat: "2022", anchor: "props/smartphone", who: "characters/cat_surprised", caption: "Das KI-Rennen" },
  },
  {
    marker: "Der Umsatz explodierte.",
    grammar: "PHOTO_EVIDENCE", emotion: "happy", photoTreatment: "full_bleed",
    purpose: "Ein echter steigender Chart trägt den Boom.",
    viewerFocus: "ein steigender Chart",
    slots: { photo: "backgrounds/trading_workstation.jpg" },
  },

  // ── Why AI needs chips ───────────────────────────────────────────────
  {
    marker: "Bevor wir uns ansehen, wie Nvidia Geld verdient",
    grammar: "SOLO", emotion: "curious",
    purpose: "Kapitelwechsel: warum KI Chips braucht.",
    viewerFocus: "WARUM CHIPS?",
    slots: { who: "characters/cat_think", keyword: "Warum Chips?", prop: "props/chip" },
  },
  {
    marker: "Bei klassischer Software schreibt ein Programmierer",
    grammar: "COMPARE", emotion: "neutral",
    purpose: "Regeln vs. Lernen aus Beispielen.",
    viewerFocus: "Regeln vs. Beispiele",
    slots: { left: "Wenn A, dann B", right: "Lernt Muster", leftAsset: "props/book", rightAsset: "props/brain" },
    beats: [
      { text: "Maschinelles Lernen funktioniert genau andersherum", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Wenn eine KI Katzen erkennen soll",
    grammar: "CHAR_PROP", emotion: "happy",
    purpose: "Millionen Katzenfotos.",
    viewerFocus: "Katze mit Bilderrahmen",
    slots: { who: "characters/cat_happy", prop: "props/photo_frame", label: "Mio. Katzenfotos" },
  },
  {
    marker: "Jedes Mal, wenn sie falsch rät",
    grammar: "CAUSE_EFFECT", emotion: "neutral",
    purpose: "Falsch geraten → Gewichte verschieben.",
    viewerFocus: "falsch → justieren",
    slots: { cause: "Falsch geraten", effect: "Gewichte justieren", causeIcon: "cross", effectIcon: "finance/exchange" },
    beats: [
      { text: "verschiebt das System ein paar Zahlen", importance: 0.5, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Ein KI-Modell enthält Milliarden dieser Zahlen.",
    grammar: "STAT_REVEAL", emotion: "surprise",
    purpose: "Milliarden Zahlen, billionenfach angepasst.",
    viewerFocus: "Milliarden",
    slots: { stat: "Milliarden", anchor: "props/brain", who: "characters/cat_think", caption: "Billionen Schritte" },
  },
  {
    marker: "Jeder einzelne Schritt ist extrem einfach",
    grammar: "BUILD_UP", emotion: "curious",
    purpose: "Einfache Mathe, endlos wiederholt — Auftritt GPU.",
    viewerFocus: "einfach → wiederholt → GPU",
    slots: { icons: "plus|props/hourglass|props/chip", items: "Einfache Mathe|Endlos oft|Auftritt GPU", who: "characters/cat_point_left" },
    beats: [
      { text: "Aber er muss unfassbar oft", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "Und genau hier kommt die GPU", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "GPUs wurden ursprünglich gebaut",
    grammar: "TABLEAU", emotion: "neutral",
    purpose: "Millionen Pixel pro Bild.",
    viewerFocus: "Kind zockt im Kinderzimmer",
    slots: { stage: "assets/scenes/bedroom.svg", who: "characters/cat_child_girl", anchorA: "floor", prop: "props/tv", propPlacement: "right", caption: "Millionen Pixel" },
  },
  {
    marker: "Also packten Ingenieure Tausende kleiner Rechenkerne",
    grammar: "CHAR_PROP", emotion: "neutral",
    purpose: "Tausende Kerne = paralleles Rechnen.",
    viewerFocus: "der Chip",
    slots: { who: "characters/cat_teacher", prop: "props/chip", label: "Parallel" },
  },
  {
    marker: "Das passt perfekt zu KI.",
    grammar: "TABLEAU", emotion: "urgent",
    purpose: "Alle wollen Nvidia-GPUs kaufen.",
    viewerFocus: "Käufer an der Theke",
    slots: { stage: "assets/scenes/shop_counter.svg", who: "characters/cat_investor_phone", anchorA: "counter_left", prop: "props/chip", propPlacement: "right", caption: "GPUs kaufen!" },
  },
  {
    marker: "Was ist also diese Rechenleistung",
    grammar: "QA_REVEAL", emotion: "curious",
    purpose: "Rechenleistung definieren.",
    viewerFocus: "Frage → Antwort",
    slots: { q: "Rechenleistung?", a: "Rechnen pro Sek.", who: "characters/cat_think" },
    beats: [
      { text: "Ganz simpel", importance: 0.5, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Ein Modell wie ChatGPT zu trainieren",
    grammar: "COMPARE", emotion: "surprise",
    purpose: "Laptop: Tausende Jahre. GPUs: Wochen.",
    viewerFocus: "1000 Jahre vs. Wochen",
    slots: { left: "Laptop: 1000 J.", right: "GPUs: Wochen", leftAsset: "props/hourglass", rightAsset: "props/chip" },
    beats: [
      { text: "Lass Zehntausende Nvidia-GPUs", importance: 0.7, kind: "number", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Rechenleistung entscheidet, ob du ein Modell",
    grammar: "CHAR_PROP", emotion: "urgent",
    purpose: "Wer zuerst liefert, gewinnt.",
    viewerFocus: "Katze mit Pokal",
    slots: { who: "characters/cat_sunglasses", prop: "props/trophy", label: "Erster gewinnt" },
  },
  {
    marker: "Selbst nach dem Training kostet jede Frage",
    grammar: "TABLEAU", emotion: "neutral",
    purpose: "Jede Frage kostet weiter Rechenleistung.",
    viewerFocus: "Katze tippt im Café aufs Handy",
    slots: { stage: "assets/scenes/cafe.svg", who: "characters/cat_investor_phone", anchorA: "counter_left", caption: "Mrd. Berechnungen" },
  },
  {
    marker: "Nach einer Schätzung braucht eine KI-Suchmaschine",
    grammar: "STAT_REVEAL", emotion: "surprise",
    purpose: "Acht GPUs pro Antwort; grenzenlose Nachfrage.",
    viewerFocus: "8 GPUs",
    slots: { stat: "8 GPUs", anchor: "props/chip", who: "characters/cat_surprised", caption: "Pro Frage" },
  },

  // ── Data center ──────────────────────────────────────────────────────
  {
    marker: "Schauen wir uns jetzt das eigentliche Geschäft an.",
    grammar: "CHAR_PROP", emotion: "neutral",
    purpose: "Kapitelwechsel: das Geschäft, Bereich eins.",
    viewerFocus: "Katze mit Firma",
    slots: { who: "characters/cat_business", prop: "people/company", label: "Rechenzentren" },
  },
  {
    marker: "Im Kern geht es in diesem Bereich",
    grammar: "CAUSE_EFFECT", emotion: "neutral",
    purpose: "Chips, benannt nach ihrem Ziel.",
    viewerFocus: "Chips → Rechenzentren",
    slots: { cause: "Chips", effect: "Rechenzentren", causeIcon: "props/chip", effectIcon: "people/company" },
    beats: [
      { text: "Aber Nvidia benennt ihn danach", importance: 0.5, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Ein Rechenzentrum ist ein riesiges Gebäude",
    grammar: "TABLEAU", emotion: "neutral",
    purpose: "Riesige Gebäude, in denen KI lebt.",
    viewerFocus: "Arbeiter am Riesenbau",
    slots: { stage: "assets/scenes/construction.svg", who: "characters/cat_worker", anchorA: "stand", caption: "Rechenzentrum" },
  },
  {
    marker: "Nvidia verkauft dorthin GPUs",
    grammar: "POLICY_LIST", emotion: "neutral",
    purpose: "Wer kauft.",
    viewerFocus: "vier Käufergruppen",
    slots: { items: "Cloud|KI-Labore|Unternehmen|Regierungen", icons: "people/company|props/brain|finance/portfolio|finance/bank" },
    beats: [
      { text: "KI-Labore", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "Unternehmen und", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "Regierungen", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Im Geschäftsjahr, das im Januar 2026 endete",
    grammar: "STAT_REVEAL", emotion: "surprise", heroVisual: true,
    purpose: "193,7 Mrd. $, +68 %, 90 % des Umsatzes.",
    viewerFocus: "193,7 Mrd. $",
    slots: { stat: "193,7 Mrd. $", anchor: "finance/trending_up", who: "characters/cat_surprised", caption: "+68% · 90% Anteil" },
  },
  {
    marker: "Neunzig Prozent. Eine Firma, die ich",
    grammar: "COMPARE", emotion: "surprise",
    purpose: "Von Gamer-Karten zu KI-Infrastruktur.",
    viewerFocus: "Gamer-Karten vs. KI-Infrastruktur",
    slots: { left: "Gamer-Karten", right: "KI-Infrastruktur", leftAsset: "props/tv", rightAsset: "props/chip" },
    beats: [
      { text: "ist heute im Kern", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Das Rechenzentrumsgeschäft hat zwei Einnahmequellen.",
    grammar: "COMPARE", emotion: "neutral",
    purpose: "GPUs und Netzwerktechnik.",
    viewerFocus: "GPUs vs. Netzwerk",
    slots: { left: "GPUs", right: "Netzwerk", leftAsset: "props/chip", rightAsset: "finance/exchange" },
    beats: [
      { text: "Die zweite ist Netzwerktechnik", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Allein die Netzwerktechnik brachte",
    grammar: "STAT_REVEAL", emotion: "surprise",
    purpose: "~15 Mrd. $ pro Quartal, verdreifacht.",
    viewerFocus: "~15 Mrd. $",
    slots: { stat: "~15 Mrd. $", anchor: "finance/revenue", who: "characters/cat_surprised", caption: "1 Quartal · x3" },
  },
  {
    marker: "Warum ist das so wichtig?",
    grammar: "QA_REVEAL", emotion: "curious",
    purpose: "Das echte Problem: Chips müssen schnell reden.",
    viewerFocus: "warum → Chips müssen reden",
    slots: { q: "Warum Netzwerk?", a: "Chips müssen reden", who: "characters/cat_think" },
    beats: [
      { text: "ist das eigentliche Problem", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Ein KI-Modell ist so groß",
    grammar: "BUILD_UP", emotion: "neutral",
    purpose: "Riesenmodell, aufgeteilt, Ergebnisse getauscht.",
    viewerFocus: "Modell → aufteilen → tauschen",
    slots: { icons: "props/brain|props/chip|finance/exchange", items: "Riesenmodell|Aufgeteilt|Austausch" },
    beats: [
      { text: "also wird es aufgeteilt", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "und alle tauschen ständig", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Wenn die Verbindungen zwischen ihnen langsam sind",
    grammar: "TABLEAU", emotion: "sad",
    purpose: "Langsame Leitungen: alle warten.",
    viewerFocus: "Katze wartet am Bahnsteig",
    slots: { stage: "assets/scenes/subway_platform.svg", who: "characters/cat_sad", anchorA: "stand", caption: "Alle warten" },
  },
  {
    marker: "Nvidia hat das auf zwei Wegen gelöst.",
    grammar: "TABLEAU", emotion: "hopeful",
    purpose: "NVLink, die Autobahn im Rack.",
    viewerFocus: "Katze zeigt die Straße entlang",
    slots: { stage: "assets/scenes/street.svg", who: "characters/cat_point_left", anchorA: "sidewalk", caption: "NVLink-Autobahn" },
  },
  {
    marker: "Autobahn klingt etwas seltsam",
    grammar: "VISUAL_METAPHOR", emotion: "happy",
    purpose: "Dutzende GPUs wirken wie eine riesige GPU.",
    viewerFocus: "viele → eine riesige",
    slots: { setup: "Dutzende GPUs", payoff: "Eine Riesen-GPU", leftAsset: "props/chip", rightAsset: "props/muscle_arm" },
    beats: [
      { text: "Dank NVLink", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Um viele Racks miteinander zu verbinden",
    grammar: "STAT_REVEAL", emotion: "surprise",
    purpose: "Mellanox, knapp 7 Mrd. $.",
    viewerFocus: "~7 Mrd. $",
    slots: { stat: "~7 Mrd. $", anchor: "finance/money", who: "characters/cat_business", caption: "Mellanox · 2019" },
  },
  {
    marker: "Damals fragten sich viele",
    grammar: "DIALOGUE_QA", emotion: "sarcastic",
    purpose: "Damals Zweifler, heute offensichtlich.",
    viewerFocus: "Zweifler vs. Host",
    slots: { asker: "characters/cat_shrug", answerer: "host", askerText: "Netzwerkfirma?", answererText: "Heute klar.", stage: "assets/scenes/bar.svg", anchorA: "counter_left", anchorB: "counter_right" },
    beats: [
      { text: "Heute ist die Antwort offensichtlich", importance: 0.6, kind: "turn", action: "handoff", targetSlot: "answerer" },
    ],
  },
  {
    marker: "Durch diesen Deal konnte Nvidia",
    grammar: "ICON_TRIPLE", emotion: "happy",
    purpose: "Rechnen + Verbindungen = Supercomputer.",
    viewerFocus: "Rechnen, Verbindungen, System",
    slots: { items: "Rechnen|Verbindungen|Supercomputer", icons: "props/chip|finance/exchange|props/muscle_arm" },
    beats: [
      { text: "und Verbindungen", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "Das schafft man nie", importance: 0.5, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Ein Lehrbuchbeispiel dafür, einen Engpass",
    grammar: "CHAR_PROP", emotion: "happy",
    purpose: "Den Engpass früh gesehen; der Großteil des Gewinns.",
    viewerFocus: "Katze mit Gewinn",
    slots: { who: "characters/cat_sunglasses", prop: "finance/profit", label: "Größter Gewinn" },
  },

  // ── Gaming ───────────────────────────────────────────────────────────
  {
    marker: "Der zweite Bereich ist Gaming",
    grammar: "CHAR_PROP", emotion: "happy",
    purpose: "Gaming: wo alles anfing.",
    viewerFocus: "Kind mit Bildschirm",
    slots: { who: "characters/cat_child_boy", prop: "props/tv", label: "Gaming" },
  },
  {
    marker: "Das sind vor allem Grafikkarten für Gamer",
    grammar: "BUILD_UP", emotion: "neutral",
    purpose: "Die RTX-Reihe.",
    viewerFocus: "drei RTX-Karten",
    slots: { icons: "props/chip|props/chip|props/chip", items: "RTX 5060|RTX 5070|RTX 5090" },
    beats: [
      { text: "fünfzig-siebzig", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "oder fünfzig-neunzig", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Eine Grafikkarte ist eine Platine",
    grammar: "CHAR_PROP", emotion: "neutral",
    purpose: "Was eine Grafikkarte macht.",
    viewerFocus: "Lehrerin mit der Karte",
    slots: { who: "characters/cat_teacher", prop: "props/chip", label: "Grafikkarte" },
  },
  {
    marker: "Im Geschäftsjahr 2026 brachte Gaming",
    grammar: "COMPARE", emotion: "sarcastic",
    purpose: "16 Mrd. $ sind winzig neben ~200 Mrd. $.",
    viewerFocus: "16 Mrd. vs. 200 Mrd.",
    slots: { left: "Gaming 16 Mrd.", right: "Rechenzentren 200 Mrd.", leftAsset: "props/tv", rightAsset: "people/company" },
    beats: [
      { text: "aber neben den rund 200 Milliarden", importance: 0.6, kind: "number", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Grafikkarten waren früher alles",
    grammar: "SOLO", emotion: "neutral",
    purpose: "Heute Nebengeschäft — aber trotzdem wichtig.",
    viewerFocus: "NEBENGESCHÄFT",
    slots: { who: "characters/cat_think", keyword: "Nebengeschäft", prop: "props/tv" },
  },
  {
    marker: "Der Grund ist die Masse.",
    grammar: "TABLEAU", emotion: "neutral",
    purpose: "Riesige Stückzahlen.",
    viewerFocus: "Katze an der vollen Kasse",
    slots: { stage: "assets/scenes/supermarket.svg", who: "characters/cat_happy", anchorA: "counter", caption: "Riesige Mengen" },
  },
  {
    marker: "Erstens: Verhandlungsmacht gegenüber TSMC",
    grammar: "DIALOGUE_QA", emotion: "happy",
    purpose: "Große Aufträge, bessere Preise bei TSMC.",
    viewerFocus: "Nvidia bestellt, TSMC gibt Rabatt",
    slots: { asker: "jensen", answerer: "tsmc", askerText: "Riesenauftrag!", answererText: "Besserer Preis." },
    beats: [
      { text: "bekommt bessere Preise", importance: 0.6, kind: "turn", action: "handoff", targetSlot: "answerer" },
    ],
  },
  {
    marker: "Zweitens verteilt es die Forschungskosten.",
    grammar: "DIAGRAM", emotion: "neutral",
    purpose: "Fixe Entwicklungskosten auf mehr Karten verteilt.",
    viewerFocus: "F&E → mehr Karten → billiger",
    slots: { items: "Hohe F&E-Kosten|Mehr Karten|Billiger je Stück", icons: "finance/expense|props/chip|finance/trending_down" },
    beats: [
      { text: "Je mehr Karten du verkaufst", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "und desto mehr Spielraum hat Nvidia", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Kurz gesagt: Die riesige Masse an Gamern",
    grammar: "CAUSE_EFFECT", emotion: "happy",
    purpose: "Gamer machen Chips billiger und schneller.",
    viewerFocus: "Gamer → billiger, schneller",
    slots: { cause: "Viele Gamer", effect: "Billiger, schneller", causeIcon: "people/company", effectIcon: "finance/trending_up" },
    beats: [
      { text: "und neue schneller herauszubringen", importance: 0.5, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },

  // ── Moat ─────────────────────────────────────────────────────────────
  {
    marker: "Jetzt die wichtigere Frage",
    grammar: "QA_REVEAL", emotion: "curious",
    purpose: "Nachhaltig? Der Burggraben entscheidet.",
    viewerFocus: "nachhaltig?",
    slots: { q: "Nachhaltig?", a: "Der Vorsprung zählt", who: "characters/cat_think" },
    beats: [
      { text: "Der Wettbewerbsvorteil entscheidet", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Der erste Vorteil ist CUDA.",
    grammar: "CHAR_PROP", emotion: "urgent",
    purpose: "CUDA läuft nur auf Nvidia.",
    viewerFocus: "Nur CUDA",
    slots: { who: "characters/cat_point_left", prop: "props/chip", label: "Nur auf Nvidia" },
  },
  {
    marker: "Nach fast 20 Jahren ist CUDA",
    grammar: "STAT_REVEAL", emotion: "surprise",
    purpose: "Millionen bauten Karrieren auf CUDA.",
    viewerFocus: "Millionen",
    slots: { stat: "Millionen", anchor: "people/company", who: "characters/cat_surprised", caption: "Bauen auf CUDA" },
  },
  {
    marker: "Bibliotheken, Werkzeuge, Kurse",
    grammar: "BUILD_UP", emotion: "neutral",
    purpose: "Das ganze Ökosystem kreist um CUDA.",
    viewerFocus: "Bibliotheken, Werkzeuge, Kurse, Community",
    slots: { icons: "props/book|worker|props/school|people/company", items: "Bibliotheken|Werkzeuge|Kurse|Community" },
    beats: [
      { text: "Werkzeuge", importance: 0.4, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "Kurse", importance: 0.4, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "Die gesamte KI-Community", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Selbst wenn ein Konkurrent einen genauso starken",
    grammar: "POLICY_LIST", emotion: "concern",
    purpose: "Wechselkosten.",
    viewerFocus: "neu schreiben, umschulen, Risiko",
    slots: { items: "Code neu|Team umschulen|Pannenrisiko", icons: "props/book|props/school|warning" },
    beats: [
      { text: "die Ingenieure umschulen", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "und riskieren, dass etwas kaputtgeht", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Das ist ein bisschen wie bei deiner Tastatur.",
    grammar: "CHAR_PROP", emotion: "sarcastic",
    purpose: "Nicht die beste, aber alle haben sie gelernt (DE-Tastatur: QWERTZ).",
    viewerFocus: "achselzuckende Katze mit Gerät",
    slots: { who: "characters/cat_shrug", prop: "props/smartphone", label: "QWERTZ" },
  },
  {
    marker: "Bei KI ist CUDA genau dasselbe.",
    grammar: "TABLEAU", emotion: "hopeful",
    purpose: "Die ganze Welt steht auf CUDA; Absteigen ist teuer.",
    viewerFocus: "Katze auf dem Berg",
    slots: { stage: "assets/scenes/mountain.svg", who: "characters/cat_sunglasses", anchorA: "stand", caption: "Absteigen kostet" },
  },
  {
    marker: "Der zweite Vorteil: Tausende Chips",
    grammar: "BUILD_UP", emotion: "neutral",
    purpose: "Nicht ein starker Chip: Zehntausende als einer.",
    viewerFocus: "ein Chip → viele → ein System",
    slots: { icons: "props/chip|people/company|props/muscle_arm", items: "Ein Chip|Zehntausende|Ein System" },
    beats: [
      { text: "Sondern darum, Zehntausende", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "zu einem Supercomputer zu verbinden", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Hier liegt Nvidia vor vielen Konkurrenten.",
    grammar: "COMPARE", emotion: "happy",
    purpose: "Einzelteile vs. Komplettsystem.",
    viewerFocus: "einzelne GPUs vs. ganzes System",
    slots: { left: "Einzelne GPUs", right: "Ganzes System", leftAsset: "props/chip", rightAsset: "props/muscle_arm" },
    beats: [
      { text: "verkauft Nvidia das ganze System", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },

  // ── Close ────────────────────────────────────────────────────────────
  {
    marker: "Hier also Nvidias Geschichte in Kurzform.",
    grammar: "TABLEAU", emotion: "hopeful",
    purpose: "Langes Spiel, schwerstes Problem, 20 Jahre.",
    viewerFocus: "Katze nachts auf dem Dach",
    slots: { stage: "assets/scenes/rooftop_night.svg", who: "characters/cat_think", anchorA: "stand", caption: "20-Jahre-Wette" },
  },
  {
    marker: "Als die KI endlich kam",
    grammar: "CHAR_PROP", emotion: "happy",
    purpose: "Als einzige bereit, als KI kam.",
    viewerFocus: "Katze mit Pokal",
    slots: { who: "characters/cat_happy", prop: "props/trophy", label: "Als Erste bereit" },
  },
  {
    marker: "Von einer Sitzecke im Denny's",
    grammar: "VISUAL_METAPHOR", emotion: "happy", heroVisual: true,
    purpose: "Kreis schließen: vom letzten Monatsgehalt zum Schaufelverkäufer.",
    viewerFocus: "Geldbörse → Schaufelverkäufer",
    slots: { setup: "1 Monat übrig", payoff: "Verkauft Schaufeln", leftAsset: "finance/wallet", rightAsset: "finance/revenue" },
    beats: [
      { text: "bis zum Schaufelverkäufer", importance: 0.7, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
];
