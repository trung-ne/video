// Lean — "Was gerade in Frankreich passiert", deutsche Version.
// Script: /translate-video from video-018-france-unrest/en (translation-notes.de.md);
// voiced by Edge de-DE-ChristophNeural at 1.15x (lean picks voice/speed from the de/ folder).
// Look: VISUAL_STYLE "icon", each stage used once, hook image (video-game phone) returns at the end.

import type { LeanAuthoredScene } from "../../../src/types/storyboard";

export const QUALITY_PROFILE = "lean";
export const VISUAL_STYLE = "icon";

export const CAST = {
  host: { src: "characters/cat_explain", poseFamily: "narrator" as const },
  partner: { src: "characters/cat_mom" },
  police: { src: "characters/cat_police" },
  teacher: { src: "characters/cat_teacher" },
  worker: { src: "characters/cat_worker" },
  politician: { src: "characters/cat_business" },
  minister: { src: "characters/cat_sad" },
  president: { src: "characters/cat_business" },
  mom: { src: "characters/cat_mom" },
};

export const SCENES: LeanAuthoredScene[] = [
  // ── Cold open ────────────────────────────────────────────────────────
  {
    marker: "An einem Samstag im Oktober 2026",
    grammar: "STAT_REVEAL", emotion: "surprise", heroVisual: true,
    purpose: "Hook: half a million marchers in one day.",
    viewerFocus: "550.000",
    slots: { stat: "550.000", anchor: "people/company", who: "characters/cat_surprised", caption: "Marsch · 17. Okt." },
  },
  {
    marker: "Im Netz sah es dagegen aus wie ein Videospiel.",
    grammar: "CHAR_PROP", emotion: "sarcastic",
    purpose: "Online it looked like a game: the cat scrolls the viral clips.",
    viewerFocus: "cat with phone",
    slots: { who: "characters/cat_investor_phone", prop: "props/speech_bubble", label: "Wie ein Spiel?" },
    beats: [
      { text: "als hätte jemand GTA gemoddet", importance: 0.6, kind: "turn", action: "swap_pose", targetSlot: "who", targetAssetId: "characters/cat_sunglasses" },
    ],
  },
  {
    marker: "In einem anderen Clip trinkt ein Paar",
    grammar: "TABLEAU", emotion: "sarcastic",
    purpose: "The couple calmly drinking coffee while the city burns.",
    viewerFocus: "two cats at the café",
    slots: { stage: "assets/scenes/cafe.svg", who: "characters/cat_sunglasses", anchorA: "counter_left", seatB: "partner", anchorB: "counter_right", caption: "Entspanntes WE" },
  },
  {
    marker: "Die Memes sind lustig.",
    grammar: "VISUAL_METAPHOR", emotion: "concern",
    purpose: "Turn from the memes to the real damage.",
    viewerFocus: "memes vs reality",
    slots: { setup: "Memes: lustig", payoff: "Realität: nein", leftAsset: "props/speech_bubble", rightAsset: "warning" },
    beats: [
      { text: "Die Wirklichkeit ist es nicht", importance: 0.7, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Ich bin die Erklär-Katze, und heute geht es",
    grammar: "TABLEAU", emotion: "happy",
    purpose: "Channel ident in the library.",
    viewerFocus: "host with the book",
    slots: { stage: "assets/scenes/library.svg", who: "host", anchorA: "table", prop: "props/book", propPlacement: "right" },
  },

  // ── October 17 ───────────────────────────────────────────────────────
  {
    marker: "Der Zorn begann schon Wochen vorher",
    grammar: "CAUSE_EFFECT", emotion: "concern",
    purpose: "From suburban schools to the streets.",
    viewerFocus: "schools → streets",
    slots: { cause: "Vorortschulen", effect: "Auf der Straße", causeIcon: "props/school", effectIcon: "people/company" },
    beats: [
      { text: "ging er auf die Straße", importance: 0.7, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Gewerkschaften, Studentengruppen",
    grammar: "BUILD_UP", emotion: "neutral",
    purpose: "Who marched, one group per phrase.",
    viewerFocus: "unions, students, farmers, taxis",
    slots: { icons: "worker|props/book|props/clover|people/person", items: "Gewerkschaften|Studenten|Landwirte|Taxifahrer", who: "characters/cat_talk" },
    beats: [
      { text: "Studentengruppen", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "einige Landwirte", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "Taxifahrer", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Der Marsch war vorher angemeldet",
    grammar: "EVIDENCE", emotion: "neutral",
    purpose: "A legal, declared march.",
    viewerFocus: "French law card",
    slots: { title: "FRANZ. RECHT", body: "Märsche angemeldet · Polizei plant Route" },
  },
  {
    marker: "Nach amtlichen Angaben waren landesweit",
    grammar: "COMPARE", emotion: "surprise",
    purpose: "Official count vs peak estimate.",
    viewerFocus: "550.000 vs 800.000",
    slots: { left: "Amtlich 550.000", right: "Spitze ~800.000", leftAsset: "people/company", rightAsset: "finance/chart_up" },
    beats: [
      { text: "Manche Zählungen nennen", importance: 0.6, kind: "number", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Die Behörden hatten ihren üblichen Sicherheitsplan",
    grammar: "TABLEAU", emotion: "neutral",
    purpose: "Routine plan: closing metro stations.",
    viewerFocus: "police on the metro platform",
    slots: { stage: "assets/scenes/subway_platform.svg", who: "police", anchorA: "stand", caption: "25 Stationen zu" },
  },
  {
    marker: "Der Morgen blieb friedlich.",
    grammar: "BUILD_UP", emotion: "urgent",
    purpose: "Calm morning, then masked groups and Marseille.",
    viewerFocus: "calm → masks → looting → city hall",
    slots: { icons: "props/hourglass|warning|finance/loss|finance/bank", items: "Ruhiger Morgen|Vermummte|Plünderung|Rathaus", who: "characters/cat_surprised" },
    beats: [
      { text: "Doch ab etwa Mittag", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
      { text: "In Marseille plünderten sie Geschäfte", importance: 0.6, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "drangen ins Rathaus ein", importance: 0.6, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "In Lyon griffen Randalierer das Tourismusbüro an",
    grammar: "SOLO", emotion: "surprise",
    purpose: "Lyon tourist office set on fire.",
    viewerFocus: "LYON",
    slots: { who: "characters/cat_surprised", keyword: "LYON", prop: "props/fire" },
  },
  {
    marker: "Am Abend war aus der Demonstration",
    grammar: "TABLEAU", emotion: "sad",
    purpose: "Night falls on rioting cities.",
    viewerFocus: "cat on the rooftop at night",
    slots: { stage: "assets/scenes/rooftop_night.svg", who: "characters/cat_sad", anchorA: "stand", prop: "warning", propPlacement: "right", caption: "Aufruhr" },
  },
  {
    marker: "Am dreistesten waren einige",
    grammar: "TABLEAU", emotion: "sarcastic",
    purpose: "Looting luxury stores and calling it justice.",
    viewerFocus: "panicked shop counter",
    slots: { stage: "assets/scenes/shop_counter.svg", who: "characters/cat_investor_panic", anchorA: "counter_left", prop: "finance/money", propPlacement: "right", caption: "Luxusläden" },
  },
  {
    marker: "Paris war das Zentrum der Gewalt",
    grammar: "TABLEAU", emotion: "concern",
    purpose: "Paris street clashes.",
    viewerFocus: "police on a Paris street",
    slots: { stage: "assets/scenes/street.svg", who: "characters/cat_riot_police", anchorA: "sidewalk", prop: "warning", propPlacement: "right", caption: "Gare du Nord" },
  },

  // ── Limoges ──────────────────────────────────────────────────────────
  {
    marker: "Der Höhepunkt aber war der Brand im Rathaus von Limoges",
    grammar: "STAT_REVEAL", emotion: "sad", heroVisual: true,
    purpose: "The 143-year-old city hall burns.",
    viewerFocus: "143 Jahre",
    slots: { stat: "143 Jahre", anchor: "props/fire", who: "characters/cat_sad", caption: "Rathaus Limoges" },
  },
  {
    marker: "Dieser Einsturz wurde zum Bild des Tages.",
    grammar: "CHAR_PROP", emotion: "sad",
    purpose: "The clock tower collapse as the image of the day.",
    viewerFocus: "falling tower",
    slots: { who: "characters/cat_sad", prop: "finance/trending_down", label: "Turm stürzt" },
  },
  {
    marker: "Die Polizei konnte nur die gewalttätigsten Gruppen",
    grammar: "CHAR_PROP", emotion: "concern",
    purpose: "What police could do: push back, tear gas, split crowds.",
    viewerFocus: "police cat",
    slots: { who: "characters/cat_riot_police", prop: "props/thought_bubble", label: "Tränengas" },
  },

  // ── The response ─────────────────────────────────────────────────────
  {
    marker: "Die Regierung rief keinen landesweiten Ausnahmezustand aus",
    grammar: "COMPARE", emotion: "neutral",
    purpose: "No emergency; official marches continue.",
    viewerFocus: "no emergency vs marches go on",
    slots: { left: "Kein Notstand", right: "Märsche laufen", leftAsset: "cross", rightAsset: "people/company" },
    beats: [
      { text: "ließ die offiziellen Demonstrationen weiterlaufen", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Dadurch war die Polizei dünn besetzt",
    grammar: "CAUSE_EFFECT", emotion: "concern",
    purpose: "Thin police → Sunday clashes continue.",
    viewerFocus: "stretched police → clashes",
    slots: { cause: "Polizei knapp", effect: "Weiter Gewalt", causeIcon: "people/person", effectIcon: "warning" },
    beats: [
      { text: "Am Sonntag waren die Krawalle deshalb kleiner", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Normale Menschen gingen an den Trümmern vorbei",
    grammar: "TABLEAU", emotion: "neutral",
    purpose: "Sunday: ordinary life next to the wreckage.",
    viewerFocus: "cat in the park",
    slots: { stage: "assets/scenes/park.svg", who: "characters/cat_shrug", anchorA: "stand", prop: "finance/loss", propPlacement: "right", caption: "Sonntag, Trümmer" },
  },
  {
    marker: "Der schlimmste Clip, den ich gesehen habe",
    grammar: "CHAR_PROP", emotion: "sad",
    purpose: "A young woman begs the looters to stop.",
    viewerFocus: "woman pleading",
    slots: { who: "characters/cat_mom", prop: "props/speech_bubble", label: "Hört auf!" },
    beats: [
      { text: "Zum Glück zog jemand aus der Gruppe sie weg", importance: 0.6, kind: "turn", action: "swap_pose", targetSlot: "who", targetAssetId: "characters/cat_surprised" },
    ],
  },
  {
    marker: "Die Krawalle ebbten erst am Montagabend ab",
    grammar: "EVIDENCE", emotion: "neutral",
    purpose: "Curfews end the rioting.",
    viewerFocus: "curfew card",
    slots: { title: "AUSGANGSSPERREN", body: "Paris · Lyon · Lille · weitere Städte" },
  },
  {
    marker: "Die örtlichen Behörden durften außerdem",
    grammar: "CHAR_PROP", emotion: "neutral",
    purpose: "Bans on unauthorized gatherings, faster prosecutions.",
    viewerFocus: "official with a cross",
    slots: { who: "characters/cat_business", prop: "cross", label: "Demo-Verbote" },
  },
  {
    marker: "Die Regierung räumte ein",
    grammar: "DIALOGUE_QA", emotion: "sad",
    purpose: "The minister offers to resign; Macron refuses.",
    viewerFocus: "minister and president",
    slots: { asker: "minister", answerer: "president", askerText: "Ich trete zurück.", answererText: "Abgelehnt.", stage: "assets/scenes/boardroom.svg", anchorA: "seat_left", anchorB: "seat_right" },
    beats: [
      { text: "doch Präsident Macron lehnte ab", importance: 0.7, kind: "turn", action: "handoff", targetSlot: "answerer" },
    ],
  },

  // ── The damage ───────────────────────────────────────────────────────
  {
    marker: "Bis zur Fertigstellung dieses Videos",
    grammar: "TABLEAU", emotion: "sad",
    purpose: "Injured police, one death.",
    viewerFocus: "police cat in hospital",
    slots: { stage: "assets/scenes/hospital.svg", who: "police", anchorA: "bed", caption: "~1000 Verletzte" },
  },
  {
    marker: "Landesweit wurden etwa 2400 Menschen festgenommen.",
    grammar: "STAT_REVEAL", emotion: "surprise",
    purpose: "Arrest count; Paris record.",
    viewerFocus: "2400 arrests",
    slots: { stat: "2400", anchor: "people/person", who: "characters/cat_police", caption: "Paris-Rekord: 855" },
  },
  {
    marker: "Mehr als 3000 Geschäfte in ganz Frankreich",
    grammar: "PHOTO_EVIDENCE", emotion: "sad", photoTreatment: "full_bleed",
    purpose: "Emptied shelves: the cost to shops.",
    viewerFocus: "empty shelves",
    slots: { photo: "backgrounds/evidence-retail-pexels-4437148.jpg", caption: "3000+ Läden · 1,1 Mrd. €" },
  },
  {
    marker: "Am härtesten traf es den Supermarktriesen Carrefour.",
    grammar: "TABLEAU", emotion: "sad",
    purpose: "Carrefour: 50 stores hit, profit cut.",
    viewerFocus: "manager at the supermarket",
    slots: { stage: "assets/scenes/supermarket.svg", who: "politician", anchorA: "counter", prop: "finance/loss", propPlacement: "right", caption: "50 Märkte getroffen" },
  },
  {
    marker: "Und es ist nicht vorbei.",
    grammar: "CHAR_PROP", emotion: "concern",
    purpose: "More marches already being planned.",
    viewerFocus: "worker with calendar",
    slots: { who: "characters/cat_worker", prop: "props/calendar", label: "Weitere im Nov." },
  },

  // ── The spark: schools ───────────────────────────────────────────────
  {
    marker: "Wo hat das alles angefangen?",
    grammar: "QA_REVEAL", emotion: "curious",
    purpose: "Rewind to September.",
    viewerFocus: "where did it start",
    slots: { q: "Wo fing es an?", a: "Anfang September", who: "characters/cat_think" },
    beats: [
      { text: "Es reicht mehr als einen Monat zurück", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Die wichtigsten Lehrergewerkschaften Frankreichs",
    grammar: "STAT_REVEAL", emotion: "surprise",
    purpose: "Over half of schools short of teachers.",
    viewerFocus: "half of schools",
    slots: { stat: "1 von 2", anchor: "props/school", who: "characters/cat_teacher", caption: "Schulen ohne Lehrer" },
  },
  {
    marker: "Das löste eine Welle aus.",
    grammar: "TABLEAU", emotion: "concern",
    purpose: "The strike at Saint-Exupéry high school.",
    viewerFocus: "teacher at the board",
    slots: { stage: "assets/scenes/classroom.svg", who: "teacher", anchorA: "board", prop: "warning", propPlacement: "right", caption: "Streik · 17. Sept." },
  },
  {
    marker: "Die Schule hat rund 1500 Schüler",
    grammar: "BUILD_UP", emotion: "sad",
    purpose: "What the school was missing.",
    viewerFocus: "1500 students, 13 short, no nurse, no deputy",
    slots: { icons: "people/company|people/person|cross|cross", items: "1500 Schüler|13 fehlen|Kein Pfleger|Kein Vize", who: "characters/cat_child_school" },
    beats: [
      { text: "13 Lehrkräften und Mitarbeitern zu wenig", importance: 0.6, kind: "number", action: "advance", targetSlot: "next" },
      { text: "ohne Krankenpflegekraft", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "nicht einmal mit einem stellvertretenden Schulleiter", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "An anderen Schulen steckte man Erst- und Zweitklässler",
    grammar: "BUILD_UP", emotion: "sad",
    purpose: "Merged classes and broken schools.",
    viewerFocus: "merged classes, no desks, power cuts, no teacher",
    slots: { icons: "plus|cross|warning|people/person", items: "Klassen vereint|Keine Tische|Stromausfall|Kein Lehrer" },
    beats: [
      { text: "Schüler klagten über fehlende Tische", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "Stromausfälle", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "niemand da war, der sie unterrichtet", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Am härtesten trifft das ärmere Gegenden",
    grammar: "COMPARE", emotion: "concern",
    purpose: "Poor areas suffer, rich areas don't.",
    viewerFocus: "poor vs rich schools",
    slots: { left: "Arm: Mangel", right: "Reich: läuft", leftAsset: "finance/wallet", rightAsset: "finance/money" },
    beats: [
      { text: "Schulen in reicheren Vierteln", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Arme Kinder kommen in Schulen",
    grammar: "CHAR_PROP", emotion: "sarcastic",
    purpose: "Cockroaches and rats vs business as usual.",
    viewerFocus: "school kid, then rich kid",
    slots: { who: "characters/cat_child_school", prop: "cross", label: "Ratten, Schaben" },
    beats: [
      { text: "während reiche Kinder weitermachen wie immer", importance: 0.6, kind: "turn", action: "swap_pose", targetSlot: "who", targetAssetId: "characters/cat_sunglasses" },
    ],
  },
  {
    marker: "Auch die Zulassung zur Uni ist ein Problem.",
    grammar: "CHAR_PROP", emotion: "neutral",
    purpose: "Parcoursup, the national platform.",
    viewerFocus: "student on computer",
    slots: { who: "characters/cat_child_girl", prop: "props/computer_desk", label: "Parcoursup" },
  },
  {
    marker: "Dieses Jahr gab es dort etwa eine Million Bewerber.",
    grammar: "STAT_REVEAL", emotion: "sad",
    purpose: "126,000 left without a place.",
    viewerFocus: "126.000",
    slots: { stat: "126.000", anchor: "cross", who: "characters/cat_sad", caption: "Ohne Studienplatz" },
  },

  // ── The movement spreads ─────────────────────────────────────────────
  {
    marker: "Ende September hatte sich die Bewegung ausgebreitet.",
    grammar: "EVIDENCE", emotion: "concern",
    purpose: "180+ schools disrupted.",
    viewerFocus: "Sept 29 card",
    slots: { title: "UM DEN 29. SEPT.", body: "Mindestens 180 Schulen gestört" },
  },
  {
    marker: "Schülervertretungen riefen zu weiteren Schulblockaden auf",
    grammar: "ICON_TRIPLE", emotion: "urgent",
    purpose: "Blockades, then teachers' demands.",
    viewerFocus: "blockades, conditions, money",
    slots: { items: "Blockaden|Bedingungen|Mehr Geld", icons: "cross|worker|finance/money" },
    beats: [
      { text: "Lehrergewerkschaften schlossen sich an", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "mehr Geld für Bildung", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Die Welle zog dann ältere Bewegungen an.",
    grammar: "CHAR_PROP", emotion: "neutral",
    purpose: "The yellow vests return.",
    viewerFocus: "worker with a yellow vest",
    slots: { who: "characters/cat_worker", prop: "props/yellow_vest", label: "Gelbwesten" },
  },
  {
    marker: "Genauso die Bewegung Block Everything",
    grammar: "CHAR_PROP", emotion: "neutral",
    purpose: "Block Everything, organized on social media.",
    viewerFocus: "phone, speech bubble",
    slots: { who: "characters/cat_investor_phone", prop: "props/speech_bubble", label: "Block Everything" },
  },
  {
    marker: "Am gefährlichsten war der Schwarze Block",
    grammar: "SOLO", emotion: "urgent",
    purpose: "The black bloc.",
    viewerFocus: "SCHWARZER BLOCK",
    slots: { who: "characters/cat_surprised", keyword: "SCHWARZER BLOCK", prop: "warning" },
  },
  {
    marker: "Sie verschärften die Krawalle am 17. Oktober",
    grammar: "CAUSE_EFFECT", emotion: "urgent",
    purpose: "Black bloc → escalation.",
    viewerFocus: "black bloc → riots escalate",
    slots: { cause: "Schwarzer Block", effect: "Eskalation", causeIcon: "people/person", effectIcon: "finance/trending_up" },
    beats: [
      { text: "Flaschen, Steine", importance: 0.6, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Deshalb wurde dieser Protest so groß",
    grammar: "ICON_TRIPLE", emotion: "concern",
    purpose: "Three motives: demands, profit, chaos.",
    viewerFocus: "demands, profit, chaos",
    slots: { items: "Forderungen|Profit|Chaos", icons: "props/speech_bubble|finance/money|props/fire" },
    beats: [
      { text: "manche sahen eine Chance auf Profit", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "manche wollten einfach, dass alles brennt", importance: 0.6, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },

  // ── Deeper causes ────────────────────────────────────────────────────
  {
    marker: "Manche argumentieren, die Bildung",
    grammar: "VISUAL_METAPHOR", emotion: "curious",
    purpose: "Education as the last drop.",
    viewerFocus: "trigger vs overflowing glass",
    slots: { setup: "Auslöser: Schule", payoff: "Glas läuft über", leftAsset: "props/school", rightAsset: "finance/trending_up" },
    beats: [
      { text: "der letzte Tropfen in einem Glas", importance: 0.7, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Erstens: die steigenden Lebenshaltungskosten.",
    grammar: "BUILD_UP", emotion: "concern",
    purpose: "Cause one: cost of living.",
    viewerFocus: "costs up, wages lag",
    slots: { icons: "finance/expense|finance/inflation|finance/wallet", items: "Lebenskosten|Energie, Essen|Löhne hinken", who: "characters/cat_worker" },
    beats: [
      { text: "Energie und Lebensmittel werden immer teurer", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "die Löhne halten nicht immer mit", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Laut INSEE, dem französischen Statistikamt",
    grammar: "COMPARE", emotion: "surprise",
    purpose: "Inflation 3.1%, energy 21.3%.",
    viewerFocus: "+3,1% vs +21,3%",
    slots: { left: "Preise +3,1%", right: "Energie +21,3%", leftAsset: "finance/inflation", rightAsset: "finance/trending_up" },
    beats: [
      { text: "Allein die Energiepreise stiegen", importance: 0.7, kind: "number", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Menschen mit niedrigem Einkommen spüren das am stärksten.",
    grammar: "STAT_REVEAL", emotion: "sad",
    purpose: "9.8 million below the poverty line.",
    viewerFocus: "9,8 Mio.",
    slots: { stat: "9,8 Mio.", anchor: "people/person", who: "characters/cat_sad", caption: "Unter Armutsgrenze" },
  },
  {
    marker: "Zweitens: Ungleichheit.",
    grammar: "COMPARE", emotion: "concern",
    purpose: "Top fifth vs bottom fifth.",
    viewerFocus: "38,8% vs 8,4%",
    slots: { left: "Oberes Fünftel 38,8%", right: "Unten: 8,4%", leftAsset: "finance/wallet", rightAsset: "finance/money" },
    beats: [
      { text: "das ärmste Fünftel", importance: 0.7, kind: "number", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Und es geht nicht nur ums Geld.",
    grammar: "TABLEAU", emotion: "sad",
    purpose: "A family that can't get ahead.",
    viewerFocus: "burdened family at the table",
    slots: { stage: "assets/scenes/dinner_table.svg", who: "characters/cat_debt_burden", anchorA: "seat_left", seatB: "mom", anchorB: "seat_right", caption: "Kein Vorankommen" },
  },
  {
    marker: "Drittens: der Vertrauensverlust in die Regierung.",
    grammar: "BUILD_UP", emotion: "concern",
    purpose: "Cause three: fuel tax, pensions, mass protests.",
    viewerFocus: "2018, 2023, protests",
    slots: { icons: "tax|finance/retirement|people/company", items: "2018: Sprit|2023: Rente|Massenproteste", who: "characters/cat_think" },
    beats: [
      { text: "bis zur Rentenreform 2023", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "Welle um Welle von Massenprotesten", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Besonders unbeliebt war die Rentenreform",
    grammar: "STAT_REVEAL", emotion: "concern",
    purpose: "Retirement age 62 to 64.",
    viewerFocus: "62 → 64",
    slots: { stat: "62→64", anchor: "finance/retirement", who: "characters/cat_shrug", caption: "Rentenalter" },
  },
  {
    marker: "Am 17. Oktober nutzte die CGT",
    grammar: "TABLEAU", emotion: "urgent",
    purpose: "The CGT's demands.",
    viewerFocus: "worker in the factory",
    slots: { stage: "assets/scenes/factory.svg", who: "worker", anchorA: "stand", lineA: "Höhere Löhne!", caption: "Gewerkschaft CGT" },
  },
  {
    marker: "Eine frühere Gelbwesten-Demonstrantin sagte",
    grammar: "EVIDENCE", emotion: "neutral",
    purpose: "Quote card: policies that favor the rich.",
    viewerFocus: "AP quote",
    slots: { title: "ZUR AP", body: "Gegen Politik für Reiche" },
  },

  // ── Immigration and memes ────────────────────────────────────────────
  {
    marker: "Aber es gibt ein noch heikleres Thema",
    grammar: "BUILD_UP", emotion: "concern",
    purpose: "Suburban problems.",
    viewerFocus: "unemployment, unequal chances, police tension",
    slots: { icons: "cross|finance/trending_down|warning", items: "Arbeitslos|Wenig Chancen|Polizeikonflikt", who: "characters/cat_think" },
    beats: [
      { text: "ungleichen Chancen", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "Spannungen mit der Polizei", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Diese Probleme werden oft in Debatten",
    grammar: "ICON_TRIPLE", emotion: "concern",
    purpose: "Three debates.",
    viewerFocus: "immigration, religion, identity",
    slots: { items: "Einwanderung|Religion|Identität", icons: "people/person|props/book|props/concept_card" },
    beats: [
      { text: "Religion", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "nationale Identität", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Seit den Krawallen sind die sozialen Medien voll",
    grammar: "CHAR_PROP", emotion: "concern",
    purpose: "Derogatory memes spread.",
    viewerFocus: "cat on phone",
    slots: { who: "characters/cat_investor_phone", prop: "props/speech_bubble", label: "Fiese Memes" },
  },
  {
    marker: "Ich brauchte einen Moment, um das zu verstehen.",
    grammar: "SOLO", emotion: "curious",
    purpose: "Decoding the jab.",
    viewerFocus: "thinking cat",
    slots: { who: "characters/cat_think", keyword: "DER SEITENHIEB", prop: "props/thought_bubble" },
  },
  {
    marker: "Kurz gesagt: Viele Leute achteten",
    grammar: "CHAR_PROP", emotion: "sad",
    purpose: "Attention turned to skin color.",
    viewerFocus: "sad cat",
    slots: { who: "characters/cat_sad", prop: "warning", label: "Hautfarbe" },
  },

  // ── Reactions ────────────────────────────────────────────────────────
  {
    marker: "Wie hat Frankreich also reagiert?",
    grammar: "TABLEAU", emotion: "concern",
    purpose: "Macron's Sunday address.",
    viewerFocus: "president on stage",
    slots: { stage: "assets/scenes/concert_stage.svg", who: "president", anchorA: "stand", lineA: "Wut und Scham", caption: "Ansprache Sonntag" },
  },
  {
    marker: "Er fügte hinzu, friedliche Demonstranten",
    grammar: "COMPARE", emotion: "neutral",
    purpose: "Don't lump peaceful protesters with rioters.",
    viewerFocus: "peaceful vs rioters",
    slots: { left: "Friedlich", right: "Randalierer", leftAsset: "props/speech_bubble", rightAsset: "cross" },
    beats: [
      { text: "die zerstören, plündern", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Wut kann erklären, warum Menschen auf die Straße gehen.",
    grammar: "VISUAL_METAPHOR", emotion: "neutral",
    purpose: "A reason, not an excuse.",
    viewerFocus: "reason vs excuse",
    slots: { setup: "Wut: ein Grund", payoff: "Keine Ausrede", leftAsset: "props/speech_bubble", rightAsset: "cross" },
    beats: [
      { text: "Eine Entschuldigung dafür", importance: 0.7, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Die Regierung sagt auch, dass sie sich bemüht.",
    grammar: "CAUSE_EFFECT", emotion: "sarcastic",
    purpose: "The government's excuse: wars push fuel up.",
    viewerFocus: "wars → fuel up",
    slots: { cause: "Kriege", effect: "Sprit teurer", causeIcon: "warning", effectIcon: "finance/inflation" },
    beats: [
      { text: "die Spritpreise treiben", importance: 0.6, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Aus dem Ausland meldete sich US-Präsident Donald Trump",
    grammar: "FRAMEBOX", emotion: "surprise",
    purpose: "Trump's reaction from abroad.",
    viewerFocus: "world map, cat pointing",
    slots: { content: "backgrounds/evidence-map-01.jpg", caption: "Trump: Grenzen zu", who: "characters/cat_point_left" },
  },
  {
    marker: "Russland wies jede Andeutung",
    grammar: "EVIDENCE", emotion: "neutral",
    purpose: "Russia's reaction.",
    viewerFocus: "Russia card",
    slots: { title: "RUSSLAND", body: "Keine Rolle · Eigene Politik schuld" },
  },
  {
    marker: "Im Inland akzeptieren Gewerkschaften",
    grammar: "CHAR_PROP", emotion: "urgent",
    purpose: "Protesters reject the explanation.",
    viewerFocus: "worker with a cross",
    slots: { who: "characters/cat_worker", prop: "cross", label: "Nicht akzeptiert" },
  },

  // ── 2027 ─────────────────────────────────────────────────────────────
  {
    marker: "Und die Zeit drängt",
    grammar: "STAT_REVEAL", emotion: "neutral",
    purpose: "The 2027 election is six months away.",
    viewerFocus: "2027",
    slots: { stat: "2027", anchor: "props/calendar", who: "characters/cat_talk", caption: "Wahl in 6 Monaten" },
  },
  {
    marker: "Diese letzten Monate könnten die härtesten",
    grammar: "COMPARE", emotion: "surprise",
    purpose: "Approval 15% vs disapproval 82%.",
    viewerFocus: "15% vs 82%",
    slots: { left: "Positiv: 15%", right: "Negativ: 82%", leftAsset: "finance/trending_down", rightAsset: "cross" },
    beats: [
      { text: "82 Prozent negativ", importance: 0.7, kind: "number", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Seine Entscheidung, 2024 vorgezogene Parlamentswahlen",
    grammar: "CHAR_PROP", emotion: "neutral",
    purpose: "A fragmented parliament.",
    viewerFocus: "shrugging cat",
    slots: { who: "characters/cat_shrug", prop: "props/concept_card", label: "Zersplittert" },
  },
  {
    marker: "Gleich nach dem 17. Oktober griff Marine Le Pen",
    grammar: "EVIDENCE", emotion: "neutral",
    purpose: "Le Pen's attack.",
    viewerFocus: "Le Pen card",
    slots: { title: "MARINE LE PEN", body: "Regierung: erschöpft, orientierungslos" },
  },
  {
    marker: "Sie präsentiert sich als diejenige",
    grammar: "STAT_REVEAL", emotion: "surprise",
    purpose: "Le Pen at 37% in round one.",
    viewerFocus: "37%",
    slots: { stat: "37%", anchor: "props/concept_card", who: "characters/cat_surprised", caption: "Le Pen · 1. Runde" },
  },
  {
    marker: "Édouard Philippe, ehemaliger Premierminister",
    grammar: "TABLEAU", emotion: "concern",
    purpose: "Philippe: action, not speeches.",
    viewerFocus: "politician at the desk",
    slots: { stage: "assets/scenes/office_desk.svg", who: "politician", anchorA: "desk", lineA: "Taten statt Reden", caption: "Édouard Philippe" },
  },
  {
    marker: "Auf der Linken sagte Jean-Luc Mélenchon",
    grammar: "CHAR_PROP", emotion: "neutral",
    purpose: "Mélenchon demands Macron listen; also criticized.",
    viewerFocus: "talking cat, then shrug",
    slots: { who: "characters/cat_talk", prop: "props/speech_bubble", label: "Mélenchon" },
    beats: [
      { text: "Er wurde aber auch dafür kritisiert", importance: 0.6, kind: "turn", action: "swap_pose", targetSlot: "who", targetAssetId: "characters/cat_shrug" },
    ],
  },
  {
    marker: "Am Ende müssen die Kandidaten zeigen",
    grammar: "POLICY_LIST", emotion: "neutral",
    purpose: "What candidates must deliver.",
    viewerFocus: "prices, jobs, schools, trust",
    slots: { items: "Preise|Jobs|Schulen|Vertrauen", icons: "finance/inflation|worker|props/school|props/speech_bubble" },
    beats: [
      { text: "Arbeit", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "Bildung", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "und Vertrauen", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },

  // ── Protest culture ──────────────────────────────────────────────────
  {
    marker: "Wenn man herauszoomt",
    grammar: "PHOTO_EVIDENCE", emotion: "neutral", photoTreatment: "full_bleed",
    purpose: "Zoom out to Europe.",
    viewerFocus: "map",
    slots: { photo: "backgrounds/evidence-map-04.jpg", caption: "Eine Macht in Unruhe" },
  },
  {
    marker: "Frankreich ist ein Geburtsort",
    grammar: "TABLEAU", emotion: "curious",
    purpose: "1789 and a culture of protest.",
    viewerFocus: "cat in the courtroom",
    slots: { stage: "assets/scenes/courtroom.svg", who: "characters/cat_think", anchorA: "stand", prop: "props/book", propPlacement: "right", caption: "Seit 1789" },
  },
  {
    marker: "In jüngster Erinnerung gab es 2018 die Gelbwesten",
    grammar: "BUILD_UP", emotion: "neutral",
    purpose: "Recent waves: 2018, 2023, 2026.",
    viewerFocus: "2018, 2023, 2026",
    slots: { icons: "props/yellow_vest|props/fire|props/school", items: "2018: Westen|2023: Krawalle|2026: Schulen", who: "characters/cat_explain" },
    beats: [
      { text: "und 2023 löste", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "Diesmal begann es mit den Schulen", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Fairerweise heißt das nicht",
    grammar: "SOLO", emotion: "sarcastic",
    purpose: "Not a fixed cycle.",
    viewerFocus: "shrugging cat",
    slots: { who: "characters/cat_shrug", keyword: "KEIN KREISLAUF", prop: "props/hourglass" },
  },
  {
    marker: "Aber wenn alte Konflikte ungelöst bleiben",
    grammar: "DIAGRAM", emotion: "concern",
    purpose: "Old conflicts + new crises = worse.",
    viewerFocus: "loop",
    slots: { items: "Alte Konflikte|Neue Krisen|Schlimmer", icons: "props/hourglass|warning|finance/trending_down" },
    beats: [
      { text: "ständig neue Krisen dazukommen", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "wird es nur schlimmer", importance: 0.6, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Auf der anderen Seite: Ja, die politischen Probleme sind echt.",
    grammar: "VISUAL_METAPHOR", emotion: "concern",
    purpose: "Real problems, but cover for violence.",
    viewerFocus: "real problems vs cover",
    slots: { setup: "Echte Probleme", payoff: "Deckung für Gewalt", leftAsset: "props/concept_card", rightAsset: "warning" },
    beats: [
      { text: "Aber Proteste und Streiks", importance: 0.7, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Das französische Recht gibt den Menschen das Recht",
    grammar: "TABLEAU", emotion: "neutral",
    purpose: "The right to strike; a rail strike upends travel.",
    viewerFocus: "stranded commuter on a train",
    slots: { stage: "assets/scenes/train_interior.svg", who: "characters/cat_worker", anchorA: "seat_left", caption: "Bahnstreik" },
  },
  {
    marker: "Neue Politik gefällt dir nicht?",
    grammar: "BUILD_UP", emotion: "sarcastic",
    purpose: "The escalating joke.",
    viewerFocus: "policy, pensions, fuel",
    slots: { icons: "props/concept_card|finance/retirement|finance/inflation", items: "Neue Politik?|Rentenreform?|Sprit teurer?", who: "characters/cat_shrug" },
    beats: [
      { text: "Gegen die Rentenreform?", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "Spritpreise gestiegen?", importance: 0.6, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Wenn manche Märsche immer wieder in Krawalle umschlagen",
    grammar: "BUILD_UP", emotion: "sad",
    purpose: "The bill, item by item.",
    viewerFocus: "shops, repairs, police, wages, state",
    slots: { icons: "finance/loss|finance/bank|people/person|finance/wallet|finance/expense", items: "Läden zu|Reparaturen|Polizei am Limit|Lohnausfall|Staat zahlt" },
    beats: [
      { text: "öffentliche Gebäude müssen repariert werden", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "die Polizei arbeitet unter Dauerbelastung", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "Beschäftigte verlieren Einkommen", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "der Staat zahlt", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Und im Kern ist es eine Vertrauenskrise.",
    grammar: "SOLO", emotion: "sad",
    purpose: "The real crisis: trust.",
    viewerFocus: "VERTRAUEN",
    slots: { who: "characters/cat_sad", keyword: "VERTRAUEN", prop: "warning" },
  },

  // ── What next ────────────────────────────────────────────────────────
  {
    marker: "Wird Frankreich also noch mehr solche",
    grammar: "QA_REVEAL", emotion: "curious",
    purpose: "Will it happen again?",
    viewerFocus: "question and answer",
    slots: { q: "Wieder Chaos?", a: "Wohl ja", who: "characters/cat_think" },
    beats: [
      { text: "Ich denke, es gibt gute Gründe", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Wenn die Lebenshaltungskosten hoch bleiben",
    grammar: "ICON_TRIPLE", emotion: "concern",
    purpose: "Three conditions for more anger.",
    viewerFocus: "costs, jobs, inequality",
    slots: { items: "Hohe Kosten|Wacklige Jobs|Ungleichheit", icons: "finance/inflation|worker|finance/money" },
    beats: [
      { text: "die Jobaussichten junger Leute", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "die Ungleichheit nicht sinkt", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Kurzfristig müssen Gebäude repariert werden",
    grammar: "TABLEAU", emotion: "neutral",
    purpose: "Repairs and trials.",
    viewerFocus: "worker at the construction site",
    slots: { stage: "assets/scenes/construction.svg", who: "worker", anchorA: "stand", prop: "finance/expense", propPlacement: "right", caption: "Aufbau, dann Prozesse" },
  },
  {
    marker: "Die größte Herausforderung aber ist politisch.",
    grammar: "STAT_REVEAL", emotion: "neutral",
    purpose: "Election dates.",
    viewerFocus: "18. April",
    slots: { stat: "18. Apr.", anchor: "props/calendar", who: "characters/cat_explain", caption: "Stichwahl: 2. Mai" },
  },

  // ── Close ────────────────────────────────────────────────────────────
  {
    marker: "Am Ende sind Krawalle nie etwas Gutes.",
    grammar: "TABLEAU", emotion: "sad",
    purpose: "Riots are bad — at least PSG won.",
    viewerFocus: "cat at the stadium",
    slots: { stage: "assets/scenes/stadium.svg", who: "characters/cat_sad", anchorA: "stand", caption: "PSG gewann immerhin" },
    beats: [
      { text: "Immerhin hat Paris Saint-Germain", importance: 0.6, kind: "turn", action: "swap_pose", targetSlot: "who", targetAssetId: "characters/cat_happy" },
    ],
  },
  {
    marker: "Die echten Probleme bleiben",
    grammar: "POLICY_LIST", emotion: "concern",
    purpose: "The problems that remain.",
    viewerFocus: "prices, schools, inequality, trust",
    slots: { items: "Preise|Schulen|Ungleichheit|Vertrauen", icons: "finance/inflation|props/book|finance/money|warning" },
    beats: [
      { text: "unterfinanzierte Schulen", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "Ungleichheit", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "Vertrauen in die Regierung", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Im Netz sah es aus wie ein Videospiel.",
    grammar: "CHAR_PROP", emotion: "neutral",
    purpose: "Close the loop: no reset button.",
    viewerFocus: "cat with phone, then explaining",
    slots: { who: "characters/cat_investor_phone", prop: "props/speech_bubble", label: "Kein Reset-Knopf" },
    beats: [
      { text: "Wie Frankreich das löst", importance: 0.6, kind: "turn", action: "swap_pose", targetSlot: "who", targetAssetId: "characters/cat_explain" },
    ],
  },
];
