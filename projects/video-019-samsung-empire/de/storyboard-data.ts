// Lean — Samsung-Imperium, deutsche Fassung von video-019-samsung-empire.
// Script: /translate-video aus dem vietnamesischen Original + Faktencheck (translation-notes.de.md);
// gesprochen von Edge de-DE-ConradNeural (--voice de-DE-ConradNeural --lang de).
// Bild: VISUAL_STYLE "icon", jede Bühne einmal, das Hook-Bild (Mini-Chip statt TV) kehrt am Ende zurück.

import type { LeanAuthoredScene } from "../../../src/types/storyboard";

export const QUALITY_PROFILE = "lean";
export const VISUAL_STYLE = "icon";

export const CAST = {
  host: { src: "characters/cat_talk", poseFamily: "narrator" as const },
  lee: { src: "characters/cat_business" },
  park: { src: "characters/cat_police" },
  mom: { src: "characters/cat_mom" },
};

export const SCENES: LeanAuthoredScene[] = [
  // ── Cold open ────────────────────────────────────────────────────────
  {
    marker: "Im zweiten Quartal 2026 hat Samsung mehr",
    grammar: "STAT_REVEAL", emotion: "surprise", heroVisual: true,
    purpose: "Hook: ein Quartal schlägt ein ganzes Jahr.",
    viewerFocus: "Q2 2026",
    slots: { stat: "Q2 2026", anchor: "finance/profit", who: "characters/cat_surprised", caption: "Schlägt 2025" },
  },
  {
    marker: "Dein Handy, dein Fernseher, dein Kühlschrank",
    grammar: "TABLEAU", emotion: "curious",
    purpose: "Samsung ist überall im Haushalt.",
    viewerFocus: "Katze mit Handy in der Küche",
    slots: { stage: "assets/scenes/kitchen.svg", who: "characters/cat_investor_phone", anchorA: "counter_left", caption: "Von Samsung?" },
  },
  {
    marker: "Aber dorthin gebracht hat Samsung kein Fernseher.",
    grammar: "VISUAL_METAPHOR", emotion: "curious",
    purpose: "Kein Fernseher, sondern ein Mini-Chip in KI-Servern.",
    viewerFocus: "TV gegen Chip",
    slots: { setup: "Kein Fernseher", payoff: "Ein Mini-Chip", leftAsset: "props/tv", rightAsset: "props/chip" },
    beats: [
      { text: "Sondern ein kleines Stück Silizium", importance: 0.7, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Ich bin die Erklär-Katze, und heute geht es um Samsung.",
    grammar: "TABLEAU", emotion: "happy",
    purpose: "Kanal-Intro in der Bibliothek; Hinweis: keine Anlageberatung.",
    viewerFocus: "Host mit Buch",
    slots: { stage: "assets/scenes/library.svg", who: "host", anchorA: "table", prop: "props/book", propPlacement: "right" },
  },

  // ── 1938: Trockenfisch ───────────────────────────────────────────────
  {
    marker: "Anders als Nvidia oder SpaceX hat Samsung nicht",
    grammar: "TABLEAU", emotion: "curious",
    purpose: "Samsung begann mit Lebensmitteln, nicht mit Technik.",
    viewerFocus: "Katze auf dem Feld",
    slots: { stage: "assets/scenes/farm_field.svg", who: "characters/cat_worker", anchorA: "stand", prop: "props/fish", propPlacement: "right", caption: "Trockenfisch" },
  },
  {
    marker: "Am 1. März 1938 eröffnete ein Mann",
    grammar: "TABLEAU", emotion: "neutral",
    purpose: "Der Gründer eröffnet einen kleinen Laden in Daegu.",
    viewerFocus: "Gründer am Ladentisch",
    slots: { stage: "assets/scenes/shop_counter.svg", who: "lee", anchorA: "counter_right", caption: "Daegu · 1938" },
  },
  {
    marker: "Das Geschäft war einfach.",
    grammar: "TABLEAU", emotion: "neutral",
    purpose: "Lebensmittel gehen in die Mandschurei und nach Peking.",
    viewerFocus: "Gründer im Zug",
    slots: { stage: "assets/scenes/train_interior.svg", who: "lee", anchorA: "seat_left", caption: "Nach Peking" },
  },
  {
    marker: "Dann, im Jahr 1950, machte der Koreakrieg",
    grammar: "STAT_REVEAL", emotion: "sad",
    purpose: "Der Krieg zerstört das Geschäft.",
    viewerFocus: "1950",
    slots: { stat: "1950", anchor: "warning", who: "characters/cat_sad", caption: "Koreakrieg" },
  },
  {
    marker: "Doch in den Trümmern sah Lee eine Chance.",
    grammar: "TABLEAU", emotion: "hopeful",
    purpose: "Zwei neue Firmen: Zucker und Textilien.",
    viewerFocus: "Arbeiter in der Fabrik",
    slots: { stage: "assets/scenes/factory.svg", who: "characters/cat_worker", anchorA: "stand", prop: "props/marshmallow", propPlacement: "right", caption: "Zucker + Stoff" },
  },
  {
    marker: "In einem vom Krieg zerrissenen Land",
    grammar: "COMPARE", emotion: "curious",
    purpose: "Woher kam das Geld? US-Hilfe und Staatskredit.",
    viewerFocus: "Hilfe gegen Kredit",
    slots: { left: "600 Tsd. $", right: "+ 58,3 Mio.", leftAsset: "finance/money", rightAsset: "finance/loan" },
    beats: [
      { text: "dazu ein Kredit über 58,3 Millionen", importance: 0.7, kind: "number", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Das war der erste Zug, der Samsung prägte.",
    grammar: "CAUSE_EFFECT", emotion: "neutral",
    purpose: "Knappheit + wenig Konkurrenz = schnelles Wachstum.",
    viewerFocus: "Mangel → Wachstum",
    slots: { cause: "Hunger, Mangel", effect: "Schnell groß", causeIcon: "warning", effectIcon: "finance/trending_up" },
    beats: [
      { text: "Also wuchs Samsung schnell", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Sechshunderttausend Dollar waren 1950 eine riesige Summe.",
    grammar: "CHAR_PROP", emotion: "sarcastic",
    purpose: "Riesige Summe; der Staat wählte Samsung aus.",
    viewerFocus: "Katze zuckt mit Geld",
    slots: { who: "characters/cat_shrug", prop: "finance/money", label: "Auserwählt" },
    beats: [
      { text: "Aber Samsung gehörte zu den Firmen", importance: 0.5, kind: "turn", action: "swap_pose", targetSlot: "who", targetAssetId: "characters/cat_business" },
    ],
  },
  {
    marker: "Lees Eltern waren schon reiche Grundbesitzer.",
    grammar: "TABLEAU", emotion: "neutral",
    purpose: "Altes Geld und politische Kontakte.",
    viewerFocus: "nachdenkliche Katze auf dem Balkon",
    slots: { stage: "assets/scenes/balcony.svg", who: "characters/cat_think", anchorA: "stand", caption: "Altes Geld" },
  },
  {
    marker: "In diesem Jahrzehnt stiegen Samsungs Schulden",
    grammar: "STAT_REVEAL", emotion: "surprise",
    purpose: "Viertgrößter Schuldner im Land.",
    viewerFocus: "5,3 Mrd.",
    slots: { stat: "5,3 Mrd.", anchor: "finance/debt", who: "characters/cat_surprised", caption: "Schulden Nr. 4" },
  },
  {
    marker: "Mit dem Geld aus Zucker und Textilien",
    grammar: "TABLEAU", emotion: "happy",
    purpose: "Ein Berg Geld kauft eine Bank und eine Versicherung.",
    viewerFocus: "Katze am Bankschalter",
    slots: { stage: "assets/scenes/bank_interior.svg", who: "characters/cat_happy", anchorA: "counter_right", prop: "finance/money", propPlacement: "left", caption: "Ganze Bank!" },
  },
  {
    marker: "Hightech-Produkte hatte Samsung trotzdem noch keine.",
    grammar: "SOLO", emotion: "neutral",
    purpose: "Noch kein Hightech, weder bei Samsung noch in Korea.",
    viewerFocus: "KEIN HIGHTECH",
    slots: { who: "characters/cat_shrug", keyword: "Kein Hightech", prop: "cross" },
  },

  // ── Park Chung-hee ───────────────────────────────────────────────────
  {
    marker: "1961 putschte sich General Park Chung-hee",
    grammar: "CHAR_PROP", emotion: "concern",
    purpose: "Putsch und Drohung gegen die Reichen — dann das Gegenteil.",
    viewerFocus: "General mit Warnung",
    slots: { who: "characters/cat_police", prop: "warning", label: "Putsch · 1961" },
    beats: [
      { text: "Das klang wie ein Albtraum für Samsung", importance: 0.6, kind: "turn", action: "swap_pose", targetSlot: "who", targetAssetId: "characters/cat_surprised" },
    ],
  },
  {
    marker: "Statt die Chaebol zu zerschlagen",
    grammar: "DIALOGUE_QA", emotion: "neutral",
    purpose: "Park gibt den Chaebol die Exportmission.",
    viewerFocus: "General und Gründer",
    slots: { asker: "park", answerer: "lee", askerText: "Verkauft in die Welt.", answererText: "Abgemacht.", stage: "assets/scenes/boardroom.svg", anchorA: "seat_left", anchorB: "seat_right" },
    beats: [
      { text: "Waren aus Korea in die ganze Welt verkaufen", importance: 0.7, kind: "turn", action: "handoff", targetSlot: "answerer" },
    ],
  },
  {
    marker: "Im Gegenzug bekamen sie vom Staat",
    grammar: "POLICY_LIST", emotion: "happy",
    purpose: "Was der Staat dafür gab.",
    viewerFocus: "vier Vorteile",
    slots: { items: "Billiger Stahl|Subventionen|Billige Kredite|Steuervorteile", icons: "worker|finance/money|finance/loan|tax" },
    beats: [
      { text: "Subventionen", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "günstige Kredite", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "große Steuervorteile", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },

  // ── Elektronik ───────────────────────────────────────────────────────
  {
    marker: "Mitten in diesem Wirtschaftswunder",
    grammar: "STAT_REVEAL", emotion: "happy",
    purpose: "Samsung Electronics entsteht.",
    viewerFocus: "1969",
    slots: { stat: "1969", anchor: "props/tv", who: "characters/cat_happy", caption: "Elektronik" },
  },
  {
    marker: "Die Firma stellte ihre ersten 137 Auszubildenden ein",
    grammar: "TABLEAU", emotion: "curious",
    purpose: "Azubis lernen Elektronik in Japan.",
    viewerFocus: "Schülerin im Klassenzimmer",
    slots: { stage: "assets/scenes/classroom.svg", who: "characters/cat_child_school", anchorA: "desk", caption: "137 → Japan" },
  },
  {
    marker: "Nur drei Jahre später, 1972",
    grammar: "TABLEAU", emotion: "happy",
    purpose: "Eigener Schwarz-Weiß-Fernseher.",
    viewerFocus: "Katze auf dem Sofa mit Gerät",
    slots: { stage: "assets/scenes/living_room.svg", who: "characters/cat_happy", anchorA: "sofa_left", prop: "props/tv", propPlacement: "right", caption: "TV · 1972" },
  },
  {
    marker: "Fairerweise muss man sagen",
    grammar: "ICON_TRIPLE", emotion: "neutral",
    purpose: "Das Gemeinschaftsunternehmen hinter den ersten Fernsehern.",
    viewerFocus: "Samsung + Sanyo + Sumitomo",
    slots: { items: "Samsung|+ Sanyo|+ Sumitomo", icons: "company|finance/exchange|props/book" },
    beats: [
      { text: "Sanyo Denki", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "Sumitomo", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Der erste Samsung-Fernseher war also",
    grammar: "VISUAL_METAPHOR", emotion: "sarcastic",
    purpose: "Japanische Technik mit Samsung-Logo.",
    viewerFocus: "Technik gegen Logo",
    slots: { setup: "Japan-Technik", payoff: "Samsung-Logo", leftAsset: "props/brain", rightAsset: "company" },
    beats: [
      { text: "mit Samsung-Logo", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },

  // ── Die Chip-Wette ───────────────────────────────────────────────────
  {
    marker: "Doch nichts boomte so wie die Wette auf Halbleiter.",
    grammar: "SOLO", emotion: "urgent",
    purpose: "Wende zur Chip-Wette.",
    viewerFocus: "DIE CHIP-WETTE",
    slots: { who: "characters/cat_sunglasses", keyword: "Die Chip-Wette", prop: "props/chip" },
  },
  {
    marker: "1974 zahlte Lee Kun-hee",
    grammar: "STAT_REVEAL", emotion: "surprise",
    purpose: "Der Erbe kauft mit eigenem Geld eine halbe Chipfirma.",
    viewerFocus: "500 Tsd. $",
    slots: { stat: "500 Tsd. $", anchor: "finance/wallet", who: "characters/cat_business", caption: "Eigenes Geld" },
  },
  {
    marker: "Zuerst ging Samsung nicht gleich in die Produktion.",
    grammar: "TABLEAU", emotion: "curious",
    purpose: "Geld in die DRAM-Forschung.",
    viewerFocus: "Katze am Schreibtisch",
    slots: { stage: "assets/scenes/office_desk.svg", who: "characters/cat_think", anchorA: "desk", prop: "props/chip", propPlacement: "right", caption: "DRAM-Forschung" },
  },
  {
    marker: "Damals wirkte das leichtsinnig.",
    grammar: "BUILD_UP", emotion: "concern",
    purpose: "Drei Gründe, warum es leichtsinnig wirkte.",
    viewerFocus: "teuer, schwierig, Japan führt",
    slots: { icons: "finance/money|props/chip|people/company", items: "Teuer|Schwierig|Japan führt", who: "characters/cat_shrug" },
    beats: [
      { text: "Die Technik war für ein Entwicklungsland", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "Und japanische Firmen wie Toshiba", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Doch 1992 zahlte sich die Wette aus.",
    grammar: "STAT_REVEAL", emotion: "happy", heroVisual: true,
    purpose: "Weltweit Nr. 1 bei DRAM; der Schüler überholt den Lehrer.",
    viewerFocus: "Nr. 1 DRAM",
    slots: { stat: "Nr. 1 DRAM", anchor: "props/trophy", who: "characters/cat_happy", caption: "1992" },
  },
  {
    marker: "1995 baute Samsung seinen ersten LCD-Bildschirm",
    grammar: "COMPARE", emotion: "happy",
    purpose: "LCD-Spitze, dann Anycall-Handys.",
    viewerFocus: "LCD gegen Anycall",
    slots: { left: "LCD · 1995", right: "Anycall", leftAsset: "props/tv", rightAsset: "props/smartphone" },
    beats: [
      { text: "Ebenfalls in den Neunzigerjahren", importance: 0.5, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },

  // ── 1997 ─────────────────────────────────────────────────────────────
  {
    marker: "Dann kam die Asienkrise von 1997.",
    grammar: "TABLEAU", emotion: "sad",
    purpose: "Die Nacht bricht herein: Krise 1997.",
    viewerFocus: "Katze nachts auf dem Dach",
    slots: { stage: "assets/scenes/rooftop_night.svg", who: "characters/cat_sad", anchorA: "stand", prop: "warning", propPlacement: "right", caption: "Krise 1997" },
  },
  {
    marker: "Die Krise zeigte, wie überdehnt die Chaebol waren.",
    grammar: "STAT_REVEAL", emotion: "surprise",
    purpose: "Schulden fünfmal so hoch wie das Eigenkapital.",
    viewerFocus: "Schulden x5",
    slots: { stat: "Schulden x5", anchor: "finance/debt", who: "characters/cat_surprised", caption: "Top-30-Gruppen" },
  },
  {
    marker: "Das war der Preis einer Wirtschaft",
    grammar: "DIAGRAM", emotion: "urgent",
    purpose: "Wenige Wetten → Kredite → Wachstum um jeden Preis.",
    viewerFocus: "der Schuldenkreislauf",
    slots: { items: "Wenige Wetten|Mehr Kredit|Expandieren", icons: "people/company|finance/loan|finance/trending_up" },
    beats: [
      { text: "mit Krediten vollpumpte", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "um jeden Preis wachsen ließ", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Daewoo, einer der größten Chaebol",
    grammar: "CHAR_PROP", emotion: "sad",
    purpose: "Daewoo bricht zusammen; auch Samsung getroffen.",
    viewerFocus: "panische Katze mit Verlust",
    slots: { who: "characters/cat_investor_panic", prop: "finance/loss", label: "Daewoo fällt" },
  },
  {
    marker: "Die Autosparte Samsung Motors",
    grammar: "TABLEAU", emotion: "sad",
    purpose: "Samsung Motors startet in die Krise, landet bei Renault.",
    viewerFocus: "Katze im Auto",
    slots: { stage: "assets/scenes/car_interior.svg", who: "characters/cat_sad", anchorA: "driver", caption: "→ Renault" },
    beats: [
      { text: "Es war eine der wenigen Wetten", importance: 0.5, kind: "turn", action: "swap_pose", targetSlot: "who", targetAssetId: "characters/cat_shrug" },
    ],
  },

  // ── Galaxy ───────────────────────────────────────────────────────────
  {
    marker: "Im 21. Jahrhundert setzte Samsung erneut richtig",
    grammar: "TABLEAU", emotion: "happy",
    purpose: "Galaxy-S-Start; Samsung überholt Nokia.",
    viewerFocus: "Katze mit Handy auf der Bühne",
    slots: { stage: "assets/scenes/concert_stage.svg", who: "characters/cat_investor_phone", anchorA: "stand", caption: "Galaxy S · 2010" },
    beats: [
      { text: "überholte Samsung Nokia", importance: 0.6, kind: "turn", action: "swap_pose", targetSlot: "who", targetAssetId: "characters/cat_happy" },
    ],
  },
  {
    marker: "Diese Rangliste zählt jedes verkaufte Handy",
    grammar: "COMPARE", emotion: "neutral",
    purpose: "Stückzahl zählt alle Handys; Apple verkauft nur Smartphones.",
    viewerFocus: "alle Handys gegen nur Smartphones",
    slots: { left: "Alle Handys", right: "Nur Smartphone", leftAsset: "people/company", rightAsset: "props/smartphone" },
    beats: [
      { text: "Apple hat immer nur Smartphones verkauft", importance: 0.5, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Misst man aber in Geld, dreht sich die Geschichte.",
    grammar: "BUILD_UP", emotion: "surprise",
    purpose: "Apples Anteil an Umsatz und Gewinn gegen Stückzahl.",
    viewerFocus: "40% / 75% / 9%",
    slots: { icons: "finance/revenue|finance/profit|props/smartphone", items: "40% Umsatz|75% Gewinn|9% der Handys", who: "characters/cat_surprised" },
    beats: [
      { text: "zeitweise etwa 75 Prozent", importance: 0.6, kind: "number", action: "advance", targetSlot: "next" },
      { text: "Und das mit nur etwa 9 Prozent", importance: 0.6, kind: "number", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Trotzdem lief für Samsung fast alles perfekt.",
    grammar: "STAT_REVEAL", emotion: "happy",
    purpose: "Der Umsatz schießt hoch.",
    viewerFocus: "~200 Mrd. $",
    slots: { stat: "~200 Mrd. $", anchor: "finance/trending_up", who: "characters/cat_happy", caption: "Von 134 Mrd. $" },
  },
  {
    marker: "Dann kam die größte Krise, die die Handybranche",
    grammar: "CHAR_PROP", emotion: "urgent", heroVisual: true,
    purpose: "Note-7-Akkus fangen Feuer.",
    viewerFocus: "panische Katze, Warnung",
    slots: { who: "characters/cat_investor_panic", prop: "props/fire", label: "Note 7 brennt" },
  },
  {
    marker: "Der erste Rückruf von 2,5 Millionen Geräten",
    grammar: "STAT_REVEAL", emotion: "sad",
    purpose: "Der erste Rückruf.",
    viewerFocus: "2,5 Mio.",
    slots: { stat: "2,5 Mio.", anchor: "finance/expense", who: "characters/cat_sad", caption: "Erster Rückruf" },
  },
  {
    marker: "Doch die Lage geriet außer Kontrolle.",
    grammar: "SOLO", emotion: "sad",
    purpose: "Samsung stellt das Flaggschiff ein.",
    viewerFocus: "EINGESTELLT",
    slots: { who: "characters/cat_sad", keyword: "Eingestellt", prop: "cross" },
  },
  {
    marker: "Samsung selbst schätzte den Schaden",
    grammar: "STAT_REVEAL", emotion: "sad",
    purpose: "Was das Note 7 gekostet hat.",
    viewerFocus: "-5,3 Mrd. $",
    slots: { stat: "-5,3 Mrd. $", anchor: "finance/loss", who: "characters/cat_debt_burden", caption: "Gewinn weg" },
  },
  {
    marker: "Zum Vergleich: In seinem Rekordjahr 2013",
    grammar: "COMPARE", emotion: "neutral",
    purpose: "Note-7-Kosten gegen ein Rekordjahr.",
    viewerFocus: "35 Mrd. $ gegen -15%",
    slots: { left: "2013: 35 Mrd. $", right: "Note 7: -15%", leftAsset: "finance/profit", rightAsset: "finance/loss" },
    beats: [
      { text: "Das Note 7 vernichtete also", importance: 0.6, kind: "number", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Und trotzdem stieg Samsungs Gewinn vor Steuern",
    grammar: "TABLEAU", emotion: "happy",
    purpose: "Chips tragen das Handygeschäft.",
    viewerFocus: "starke Katze im Fitnessstudio",
    slots: { stage: "assets/scenes/gym.svg", who: "characters/cat_happy", anchorA: "stand", prop: "props/muscle_arm", propPlacement: "right", caption: "Gewinn +17%" },
  },

  // ── Wie Samsung Geld verdient ────────────────────────────────────────
  {
    marker: "Nach dem Handyboom begann für Samsung",
    grammar: "CHAR_PROP", emotion: "neutral",
    purpose: "Neuer Zyklus: Halbleiter.",
    viewerFocus: "Katze mit Chip",
    slots: { who: "characters/cat_point_left", prop: "finance/chart_up", label: "Chip-Zyklus" },
  },
  {
    marker: "Samsung Electronics ist das größte börsennotierte",
    grammar: "CHAR_PROP", emotion: "neutral",
    purpose: "Sparte eins: DS, das Chipgeschäft.",
    viewerFocus: "Lehrerin mit Chip",
    slots: { who: "characters/cat_teacher", prop: "props/chip", label: "DS = Chips" },
  },
  {
    marker: "Sie hat drei Teile.",
    grammar: "ICON_TRIPLE", emotion: "neutral",
    purpose: "Memory, System LSI, Foundry.",
    viewerFocus: "drei Chip-Einheiten",
    slots: { items: "Memory · HBM|System LSI|Foundry", icons: "props/chip|props/brain|worker" },
    beats: [
      { text: "System LSI entwickelt Prozessoren", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "Und Foundry fertigt Chips", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Die zweite Sparte ist Samsung Display",
    grammar: "BUILD_UP", emotion: "neutral",
    purpose: "Display- und Handysparte.",
    viewerFocus: "Display, Handys",
    slots: { icons: "props/tv|props/smartphone", items: "Display|Galaxy-Handys", who: "characters/cat_point_left" },
    beats: [
      { text: "Die dritte ist MX und Networks", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Die vierte ist Visual Display und Digital Appliances",
    grammar: "BUILD_UP", emotion: "neutral",
    purpose: "Fernseher und Haushaltsgeräte, dazu Harman.",
    viewerFocus: "TV, Harman",
    slots: { icons: "props/tv|props/speech_bubble", items: "TV, Haushalt|Harman Audio", carry: "yes" },
    beats: [
      { text: "Fernseher, Kühlschränke, Waschmaschinen", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "Dazu kommt Harman", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Jetzt wird es spannend.",
    grammar: "COMPARE", emotion: "curious",
    purpose: "Der meiste Umsatz ist nicht der meiste Gewinn.",
    viewerFocus: "Umsatz gegen Gewinn",
    slots: { left: "Mehr Umsatz", right: "≠ mehr Gewinn", leftAsset: "finance/revenue", rightAsset: "finance/profit" },
    beats: [
      { text: "ist nicht immer die mit dem meisten Gewinn", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Nimm das letzte Quartal 2025.",
    grammar: "STAT_REVEAL", emotion: "neutral",
    purpose: "Konzernumsatz im vierten Quartal 2025.",
    viewerFocus: "94 Bio. ₩",
    slots: { stat: "94 Bio. ₩", anchor: "finance/revenue", who: "characters/cat_talk", caption: "Umsatz Q4 2025" },
  },
  {
    marker: "Galaxy-Geräte brachten den meisten Umsatz.",
    grammar: "COMPARE", emotion: "concern",
    purpose: "Geräte: Top-Umsatz, dünner Gewinn, dann Verlust.",
    viewerFocus: "Top-Umsatz gegen 1,3 Bio.",
    slots: { left: "Top-Umsatz", right: "Nur 1,3 Bio. ₩", leftAsset: "finance/revenue", rightAsset: "finance/loss" },
    beats: [
      { text: "Doch die ganze Gerätesparte", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Chips dagegen lieferten den Großteil",
    grammar: "CHAR_PROP", emotion: "happy",
    purpose: "Chips bringen fast den ganzen Gewinn.",
    viewerFocus: "fröhliche Katze mit Gewinn",
    slots: { who: "characters/cat_happy", prop: "finance/profit", label: "Chips = Gewinn" },
  },
  {
    marker: "Und jetzt der Clou.",
    grammar: "STAT_REVEAL", emotion: "sad",
    purpose: "Chips verloren Anfang 2023 Milliarden.",
    viewerFocus: "-3,4 Mrd. $",
    slots: { stat: "-3,4 Mrd. $", anchor: "finance/trending_down", who: "characters/cat_sad", caption: "Chips · Q1 2023" },
  },
  {
    marker: "Firmen wie Google oder Amazon",
    grammar: "CHAR_PROP", emotion: "neutral",
    purpose: "Abo-Geschäfte sind stabil.",
    viewerFocus: "Handy und Kalender",
    slots: { who: "characters/cat_investor_phone", prop: "props/calendar", label: "Stabile Abos" },
  },
  {
    marker: "Samsung funktioniert anders.",
    grammar: "BUILD_UP", emotion: "neutral",
    purpose: "Massenproduktion zu Marktpreisen.",
    viewerFocus: "Massenware, Marktpreis",
    slots: { icons: "worker|finance/exchange", items: "Massenware|Marktpreis", who: "characters/cat_worker" },
    beats: [
      { text: "Dann verkauft es sie zu Marktpreisen", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Die Preise können sich in einem Quartal verdoppeln",
    grammar: "COMPARE", emotion: "urgent",
    purpose: "Rohstoffpreise schwanken in beide Richtungen.",
    viewerFocus: "x2 x3 gegen unter Kosten",
    slots: { left: "x2, x3", right: "Unter Kosten", leftAsset: "finance/trending_up", rightAsset: "finance/trending_down" },
    beats: [
      { text: "oder in wenigen Monaten unter die Herstellungskosten", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },

  // ── Die Klage ────────────────────────────────────────────────────────
  {
    marker: "Aber ist das wirklich alles?",
    grammar: "CHAR_PROP", emotion: "curious",
    purpose: "Nur der Markt? Dann die Klage.",
    viewerFocus: "Katze mit Gesetzbuch",
    slots: { who: "characters/cat_think", prop: "props/book", label: "Klage · 2026" },
    beats: [
      { text: "Ende Juni 2026", importance: 0.7, kind: "turn", action: "swap_pose", targetSlot: "who", targetAssetId: "characters/cat_surprised" },
    ],
  },
  {
    marker: "Sie werfen den dreien vor",
    grammar: "STAT_REVEAL", emotion: "surprise",
    purpose: "Angeblich +700 Prozent bei älterem RAM.",
    viewerFocus: "+700%?",
    slots: { stat: "+700%?", anchor: "finance/trending_up", who: "characters/cat_surprised", caption: "RAM-Preise" },
  },
  {
    marker: "Die Firmen sagen, sie hätten nur ihre Strategie geändert.",
    grammar: "CHAR_PROP", emotion: "neutral",
    purpose: "Ihre Verteidigung: Umstieg auf HBM. Noch kein Urteil.",
    viewerFocus: "Geschäftskatze spricht",
    slots: { who: "characters/cat_business", prop: "props/speech_bubble", label: "Nur Strategie" },
    beats: [
      { text: "Ein Gericht hat bisher nicht entschieden", importance: 0.5, kind: "turn", action: "swap_pose", targetSlot: "who", targetAssetId: "characters/cat_shrug" },
    ],
  },
  {
    marker: "Ob richtig oder falsch, entscheidend ist Folgendes",
    grammar: "CHAR_PROP", emotion: "neutral",
    purpose: "Viele kleine Anbieter können den Preis nicht bewegen.",
    viewerFocus: "Lehrerin mit Firmen-Icon",
    slots: { who: "characters/cat_teacher", prop: "people/company", label: "Viele Anbieter" },
  },
  {
    marker: "Doch DRAM ist sehr konzentriert.",
    grammar: "STAT_REVEAL", emotion: "surprise",
    purpose: "Drei Firmen, 90 Prozent.",
    viewerFocus: "90%",
    slots: { stat: "90%", anchor: "people/company", who: "characters/cat_surprised", caption: "3 Firmen" },
  },
  {
    marker: "So oder so: Höhere RAM-Preise",
    grammar: "STAT_REVEAL", emotion: "happy", heroVisual: true,
    purpose: "Q1-2026-Gewinn schlägt schon ganz 2025.",
    viewerFocus: "57 Bio. ₩",
    slots: { stat: "57 Bio. ₩", anchor: "finance/profit", who: "characters/cat_happy", caption: "≈ 39 Mrd. $" },
  },
  {
    marker: "Und der Boom ist nicht vorbei.",
    grammar: "BUILD_UP", emotion: "urgent",
    purpose: "Schon Aufträge für 2027; Angst vor Mangel.",
    viewerFocus: "Aufträge, Mangel",
    slots: { icons: "props/calendar|warning", items: "Aufträge 2027|Mangel", who: "characters/cat_business" },
    beats: [
      { text: "aus Angst, dass der Mangel anhält", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },

  // ── Foundry ──────────────────────────────────────────────────────────
  {
    marker: "Speicher ist ein riesiger Erfolg.",
    grammar: "COMPARE", emotion: "concern",
    purpose: "Speicher gewinnt; Foundry ist die Schwachstelle.",
    viewerFocus: "Speicher gegen Foundry",
    slots: { left: "Speicher: top", right: "Foundry: Lücke", leftAsset: "props/trophy", rightAsset: "warning" },
    beats: [
      { text: "Doch Samsung hat noch eine Schwachstelle", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Chipentwickler wie Qualcomm, Nvidia oder Tesla",
    grammar: "STAT_REVEAL", emotion: "neutral",
    purpose: "Samsung + TSMC beherrschen den Foundry-Markt.",
    viewerFocus: "~80%",
    slots: { stat: "~80%", anchor: "people/company", who: "characters/cat_point_left", caption: "Samsung + TSMC" },
  },
  {
    marker: "Das funktioniert ähnlich wie in der Modebranche.",
    grammar: "CAUSE_EFFECT", emotion: "neutral",
    purpose: "Marken entwerfen, Fabriken fertigen — Samsung macht das für Chips.",
    viewerFocus: "Entwurf → Fabrik",
    slots: { cause: "Marke entwirft", effect: "Fabrik baut", causeIcon: "props/brain", effectIcon: "worker" },
    beats: [
      { text: "und Fabriken in Ländern wie Vietnam", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Doch der Abstand zu TSMC ist groß.",
    grammar: "STAT_REVEAL", emotion: "sad",
    purpose: "TSMC beherrscht die modernsten Chips.",
    viewerFocus: ">70%",
    slots: { stat: ">70%", anchor: "props/trophy", who: "characters/cat_sad", caption: "TSMC · <5 nm" },
  },
  {
    marker: "In einer Branche mit gigantischen Investitionen",
    grammar: "SOLO", emotion: "sad",
    purpose: "Platz zwei heißt Verluste.",
    viewerFocus: "NR. 2 = VERLUST",
    slots: { who: "characters/cat_debt_burden", keyword: "Nr. 2 = Verlust", prop: "finance/loss" },
  },
  {
    marker: "Im zweiten Quartal 2025 machte die gesamte Chipsparte",
    grammar: "COMPARE", emotion: "sad",
    purpose: "Tatsächlicher Chipgewinn gegen Erwartung.",
    viewerFocus: "0,4 gegen 2,7 Bio.",
    slots: { left: "Ist: 0,4 Bio.", right: "Soll: 2,7 Bio.", leftAsset: "finance/loss", rightAsset: "finance/profit" },
    beats: [
      { text: "weit unter den rund 2,7 Billionen", importance: 0.6, kind: "number", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "In diesem Geschäft gilt",
    grammar: "DIAGRAM", emotion: "urgent",
    purpose: "Investieren ohne Kunden → größere Verluste.",
    viewerFocus: "investieren → leere Fabriken → Verlust",
    slots: { items: "Investieren|Leere Fabriken|Mehr Verlust", icons: "finance/investment|cross|finance/loss" },
    beats: [
      { text: "ohne genug Kunden für deine Fabriken", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "desto mehr verlierst du", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Eine Chance gibt es aber: die Geopolitik.",
    grammar: "CHAR_PROP", emotion: "hopeful",
    purpose: "Big Tech will einen zweiten Lieferanten.",
    viewerFocus: "nachdenkliche Katze mit Kleeblatt",
    slots: { who: "characters/cat_think", prop: "props/clover", label: "Zweitlieferant" },
  },
  {
    marker: "TSMC sitzt in Taiwan",
    grammar: "CHAR_PROP", emotion: "concern",
    purpose: "Spannungen um Taiwan.",
    viewerFocus: "besorgte Katze, Warnung",
    slots: { who: "characters/cat_think", prop: "warning", label: "Taiwan" },
  },
  {
    marker: "Firmen, die früher nur mit TSMC gearbeitet haben",
    grammar: "TABLEAU", emotion: "hopeful",
    purpose: "Samsung als Absicherung — ein langer Aufstieg.",
    viewerFocus: "Katze auf dem Bergpfad",
    slots: { stage: "assets/scenes/mountain.svg", who: "characters/cat_worker", anchorA: "stand", caption: "Langer Weg" },
  },

  // ── Handys und Fabriken ──────────────────────────────────────────────
  {
    marker: "Und was ist mit den Handys, Tablets und Uhren",
    grammar: "STAT_REVEAL", emotion: "concern",
    purpose: "Dünne Handy-Marge.",
    viewerFocus: "~7%",
    slots: { stat: "~7%", anchor: "finance/profit", who: "characters/cat_investor_phone", caption: "Handy-Marge" },
  },
  {
    marker: "Das ist die Folge eines brutalen Wettbewerbs.",
    grammar: "COMPARE", emotion: "neutral",
    purpose: "Gefangen in der Mitte: nicht am billigsten, nicht am edelsten.",
    viewerFocus: "billig gegen edel",
    slots: { left: "Nicht billig", right: "Nicht edel", leftAsset: "finance/wallet", rightAsset: "props/trophy" },
    beats: [
      { text: "noch so edel wie Apple", importance: 0.5, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Der eigentliche Unterschied zwischen Samsung und Apple",
    grammar: "CHAR_PROP", emotion: "curious",
    purpose: "Wie sie produzieren; äußerlich ähnlich.",
    viewerFocus: "nachdenkliche Katze mit Arbeiter-Icon",
    slots: { who: "characters/cat_think", prop: "worker", label: "Wie man baut" },
    beats: [
      { text: "Auf den ersten Blick ähneln sie sich", importance: 0.5, kind: "turn", action: "swap_pose", targetSlot: "who", targetAssetId: "characters/cat_talk" },
    ],
  },
  {
    marker: "Doch Apple lagert fast 100 Prozent der Montage",
    grammar: "COMPARE", emotion: "neutral",
    purpose: "Apple lagert aus; Samsung hat eigene Fabriken.",
    viewerFocus: "Partner gegen eigen",
    slots: { left: "Apple: Partner", right: "Samsung: eigen", leftAsset: "people/company", rightAsset: "worker" },
    beats: [
      { text: "Samsung betreibt eigene Fabriken", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Bis Ende 2025 hatte Samsung rund 24 Milliarden",
    grammar: "STAT_REVEAL", emotion: "neutral",
    purpose: "Investitionen in Vietnam.",
    viewerFocus: "24 Mrd. $",
    slots: { stat: "24 Mrd. $", anchor: "finance/investment", who: "characters/cat_business", caption: "In Vietnam" },
  },
  {
    marker: "2025 erwirtschafteten Samsungs Firmen dort",
    grammar: "BUILD_UP", emotion: "surprise",
    purpose: "Umsatz in Vietnam gegen dessen BIP.",
    viewerFocus: "62 Mrd. $, 12% des BIP",
    slots: { icons: "finance/revenue|finance/bank", items: "62 Mrd. $|12% des BIP", who: "characters/cat_happy" },
    beats: [
      { text: "Das sind rund 12 Prozent", importance: 0.6, kind: "number", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Der Unterschied zeigt sich in der Bilanz.",
    grammar: "STAT_REVEAL", emotion: "neutral",
    purpose: "Anteil des Anlagevermögens.",
    viewerFocus: "30%",
    slots: { stat: "30%", anchor: "worker", who: "characters/cat_teacher", caption: "Anlagevermögen" },
  },
  {
    marker: "Für einen reinen Hersteller ist das eher wenig.",
    grammar: "COMPARE", emotion: "neutral",
    purpose: "Stahlkonzern ~die Hälfte gegen Apple 13 Prozent.",
    viewerFocus: "Stahl gegen Apple",
    slots: { left: "Stahl: ~50%", right: "Apple: 13%", leftAsset: "worker", rightAsset: "people/company" },
    beats: [
      { text: "Apple dagegen, das die Montage", importance: 0.6, kind: "number", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Trotzdem lässt Samsung seit 2019",
    grammar: "CAUSE_EFFECT", emotion: "neutral",
    purpose: "Billighandys gehen an chinesische ODMs.",
    viewerFocus: "Billighandys → China",
    slots: { cause: "Billighandys", effect: "Made in China", causeIcon: "finance/wallet", effectIcon: "worker" },
    beats: [
      { text: "In diesem Modell, ODM genannt", importance: 0.5, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "2024 kam etwa ein Fünftel bis ein Viertel",
    grammar: "STAT_REVEAL", emotion: "neutral",
    purpose: "Anteil der von ODMs gebauten Handys.",
    viewerFocus: "20–25%",
    slots: { stat: "20–25%", anchor: "props/smartphone", who: "characters/cat_think", caption: "Galaxy A · ODM" },
  },
  {
    marker: "Ein aufschlussreiches Detail.",
    grammar: "CHAR_PROP", emotion: "curious",
    purpose: "Samsung übernimmt Apples Sparlogik.",
    viewerFocus: "nachdenkliche Katze mit Budget",
    slots: { who: "characters/cat_think", prop: "finance/budget", label: "Apples Logik" },
  },

  // ── An den Rivalen verkaufen ─────────────────────────────────────────
  {
    marker: "Lernt Apple auch etwas von Samsung?",
    grammar: "VISUAL_METAPHOR", emotion: "sarcastic",
    purpose: "Apple lernt nicht — es kauft.",
    viewerFocus: "lernen gegen kaufen",
    slots: { setup: "Lernen?", payoff: "Einfach kaufen", leftAsset: "props/book", rightAsset: "finance/wallet" },
    beats: [
      { text: "Es kauft einfach", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Samsung Display ist weltweit führend bei OLED-Panels.",
    grammar: "COMPARE", emotion: "neutral",
    purpose: "OLED-Spitze, die das iPhone beliefert.",
    viewerFocus: "Spitze gegen Lieferant",
    slots: { left: "OLED-Spitze", right: "Liefert Apple", leftAsset: "props/trophy", rightAsset: "props/smartphone" },
    beats: [
      { text: "Seit Jahren ist es ein Hauptlieferant", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Ich frage mich",
    grammar: "TABLEAU", emotion: "curious",
    purpose: "Was, wenn Samsung Apple schlechtere Bildschirme verkaufte?",
    viewerFocus: "nachdenkliche Katze im Café",
    slots: { stage: "assets/scenes/cafe.svg", who: "characters/cat_think", anchorA: "counter_left", prop: "props/thought_bubble", propPlacement: "right", caption: "Absichtlich?" },
  },
  {
    marker: "Samsungs Display-Umsatz liegt bei etwa 7,5 Billionen Won",
    grammar: "CHAR_PROP", emotion: "curious",
    purpose: "Würden Galaxy-Gewinne die Apple-Aufträge ersetzen? Frage an die Zuschauer.",
    viewerFocus: "7,5 Bio. ₩?",
    slots: { who: "characters/cat_shrug", prop: "finance/money", label: "7,5 Bio. ₩?" },
    beats: [
      { text: "Was meinst du?", importance: 0.6, kind: "turn", action: "swap_pose", targetSlot: "who", targetAssetId: "characters/cat_think" },
    ],
  },
  {
    marker: "So oder so: Weil Samsung fast jedes Bauteil",
    grammar: "COMPARE", emotion: "happy",
    purpose: "Verdient an beiden Enden.",
    viewerFocus: "eigene Geräte gegen Zulieferer",
    slots: { left: "Eigene Geräte", right: "Zulieferer", leftAsset: "props/smartphone", rightAsset: "finance/exchange" },
    beats: [
      { text: "und mit Bauteilen für die Konkurrenz", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Harman, das Audiogeschäft, ist im Vergleich klein",
    grammar: "SOLO", emotion: "neutral",
    purpose: "Harman auslassen.",
    viewerFocus: "OHNE HARMAN",
    slots: { who: "characters/cat_shrug", keyword: "Ohne Harman", prop: "props/speech_bubble" },
  },

  // ── Samsung in Korea ─────────────────────────────────────────────────
  {
    marker: "Und wie groß ist Samsung zu Hause in Korea?",
    grammar: "STAT_REVEAL", emotion: "surprise", heroVisual: true,
    purpose: "Die Hälfte von Koreas Wachstum 2024.",
    viewerFocus: "½",
    slots: { stat: "½", anchor: "finance/trending_up", who: "characters/cat_surprised", caption: "Wachstum 2024" },
  },
  {
    marker: "Dieses Gewicht reicht in jede Ecke",
    grammar: "TABLEAU", emotion: "neutral",
    purpose: "Handys, Versicherung: Samsung im Alltag.",
    viewerFocus: "Katze mit Handy im Supermarkt",
    slots: { stage: "assets/scenes/supermarket.svg", who: "characters/cat_investor_phone", anchorA: "counter", caption: "Samsung Life" },
  },
  {
    marker: "Wer mit der Fähre fährt",
    grammar: "TABLEAU", emotion: "happy",
    purpose: "Fähren, Freizeitparks.",
    viewerFocus: "Katze im Park",
    slots: { stage: "assets/scenes/park.svg", who: "characters/cat_happy", anchorA: "stand", prop: "props/ship", propPlacement: "right", caption: "Schiffe · Parks" },
  },
  {
    marker: "Das passiert, wenn eine Gruppe seit fast 90 Jahren",
    grammar: "BUILD_UP", emotion: "neutral",
    purpose: "Fast 90 Jahre in allen Schlüsselbranchen.",
    viewerFocus: "vier Branchen",
    slots: { icons: "worker|props/ship|finance/bank|props/chip", items: "Bau|Schiffe|Finanzen|Chips", who: "characters/cat_point_left" },
    beats: [
      { text: "Schiffbau", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "Finanzen und natürlich", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "Elektronik und Chips", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Daraus ist etwas entstanden",
    grammar: "SOLO", emotion: "happy",
    purpose: "Der Traum vom Samsung-Mann.",
    viewerFocus: "SAMSUNG-MANN",
    slots: { who: "characters/cat_business", keyword: "Samsung-Mann", prop: "props/trophy" },
  },
  {
    marker: "Für junge Koreaner, und vor allem für ihre Eltern",
    grammar: "TABLEAU", emotion: "hopeful",
    purpose: "Traum der Eltern; über 200.000 Bewerber.",
    viewerFocus: "Eltern am Esstisch",
    slots: { stage: "assets/scenes/dinner_table.svg", who: "characters/cat_dad", anchorA: "seat_left", seatB: "mom", anchorB: "seat_right", caption: "200.000+" },
  },
  {
    marker: "Wer es nicht schafft, steigt eine unausgesprochene Karriereleiter hinab",
    grammar: "BUILD_UP", emotion: "neutral",
    purpose: "Die unausgesprochene Karriereleiter.",
    viewerFocus: "Samsung → Hyundai, LG",
    slots: { icons: "props/trophy|company", items: "Samsung|Hyundai · LG", who: "characters/cat_worker" },
    beats: [
      { text: "Danach kommen kleinere Chaebol", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Darunter stehen kleine und mittlere Firmen.",
    grammar: "TABLEAU", emotion: "sad",
    purpose: "Kleine Firmen gelten als Scheitern.",
    viewerFocus: "traurige Katze im Schlafzimmer",
    slots: { stage: "assets/scenes/bedroom.svg", who: "characters/cat_sad", anchorA: "bed", caption: "Als Scheitern" },
  },

  // ── Über dem Gesetz ──────────────────────────────────────────────────
  {
    marker: "Und Chaebol-Macht über dem Gesetz",
    grammar: "CHAR_PROP", emotion: "concern",
    purpose: "Ein Merkmal des ganzen Systems.",
    viewerFocus: "Geschäftskatze mit Buch",
    slots: { who: "characters/cat_business", prop: "props/book", label: "Unantastbar?" },
  },
  {
    marker: "2014 bekam Korean-Air-Vizepräsidentin Cho Hyun-ah",
    grammar: "TABLEAU", emotion: "sarcastic",
    purpose: "Die Nuss-Affäre.",
    viewerFocus: "Managerin am Flughafen",
    slots: { stage: "assets/scenes/airport.svg", who: "characters/cat_investor_panic", anchorA: "stand", caption: "Nuss-Wut · 2014" },
  },
  {
    marker: "Sie zwang ein startbereites Flugzeug",
    grammar: "CHAR_PROP", emotion: "surprise",
    purpose: "Flugzeug zurück zum Gate.",
    viewerFocus: "überraschte Katze, Kreuz",
    slots: { who: "characters/cat_surprised", prop: "cross", label: "Umkehren!" },
  },
  {
    marker: "Die Öffentlichkeit war empört",
    grammar: "TABLEAU", emotion: "concern",
    purpose: "Volkszorn über Chaebol-Privilegien.",
    viewerFocus: "Katze auf der Straße",
    slots: { stage: "assets/scenes/street.svg", who: "characters/cat_surprised", anchorA: "sidewalk", prop: "warning", propPlacement: "right", caption: "Volkszorn" },
  },
  {
    marker: "Für den schwersten Vorwurf drohten ihr",
    grammar: "COMPARE", emotion: "sarcastic",
    purpose: "Höchststrafe gegen tatsächliche Haft.",
    viewerFocus: "10 Jahre gegen 5 Monate",
    slots: { left: "Bis 10 Jahre", right: "~5 Monate", leftAsset: "props/hourglass", rightAsset: "props/calendar" },
    beats: [
      { text: "Sie bekam ein Jahr", importance: 0.6, kind: "number", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Noch viel schwerer wog das Fährunglück der Sewol",
    grammar: "STAT_REVEAL", emotion: "sad",
    purpose: "Sewol: 476 an Bord, über 300 Tote.",
    viewerFocus: "300+",
    slots: { stat: "300+", anchor: "props/ship", who: "characters/cat_sad", caption: "Sewol · 2014" },
  },
  {
    marker: "Die Überladung war eine Entscheidung für den Profit",
    grammar: "CAUSE_EFFECT", emotion: "sad",
    purpose: "Profit zuerst, bestochene Kontrollen.",
    viewerFocus: "Profit → Bestechung",
    slots: { cause: "Profit zuerst", effect: "Bestechung", causeIcon: "finance/profit", effectIcon: "finance/money" },
    beats: [
      { text: "Später kam heraus", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Keine der beiden Geschichten handelt von Samsung.",
    grammar: "CHAR_PROP", emotion: "concern",
    purpose: "Das System, nicht ein einzelner Mensch.",
    viewerFocus: "Lehrerin mit Warnung",
    slots: { who: "characters/cat_teacher", prop: "warning", label: "Das System" },
  },
  {
    marker: "2017 wurde Samsungs Vizechef Lee Jae-yong",
    grammar: "TABLEAU", emotion: "sarcastic",
    purpose: "Fünf Jahre, halbiert und zur Bewährung.",
    viewerFocus: "Manager im Gericht",
    slots: { stage: "assets/scenes/courtroom.svg", who: "characters/cat_business", anchorA: "stand", caption: "5 Jahre → halb" },
    beats: [
      { text: "Nur ein Jahr später", importance: 0.6, kind: "turn", action: "swap_pose", targetSlot: "who", targetAssetId: "characters/cat_sunglasses" },
    ],
  },
  {
    marker: "Selbst der frühere Präsident Moon Jae-in",
    grammar: "CHAR_PROP", emotion: "sad",
    purpose: "Moon bittet in der Flaute 2018 die Chaebol um Hilfe.",
    viewerFocus: "zuckende Katze, Trend nach unten",
    slots: { who: "characters/cat_shrug", prop: "finance/trending_down", label: "Flaute 2018" },
  },
  {
    marker: "Der Ärger in der Bevölkerung wächst",
    grammar: "TABLEAU", emotion: "concern",
    purpose: "Junge Leute sind wütender.",
    viewerFocus: "junge Katze am Bahnsteig",
    slots: { stage: "assets/scenes/subway_platform.svg", who: "characters/cat_sad", anchorA: "stand", caption: "Junge Wut" },
  },
  {
    marker: "Trotzdem stellen die meisten Koreaner",
    grammar: "STAT_REVEAL", emotion: "surprise",
    purpose: "70 Prozent für eine Begnadigung.",
    viewerFocus: "70%",
    slots: { stat: "70%", anchor: "success", who: "characters/cat_surprised", caption: "Begnadigung" },
  },
  {
    marker: "Die Leute sehen vielleicht ungern",
    grammar: "VISUAL_METAPHOR", emotion: "neutral",
    purpose: "Die Tat verachten, aber Samsung = Korea.",
    viewerFocus: "Tat gegen Stabilität",
    slots: { setup: "Tat verachten", payoff: "Samsung = Korea", leftAsset: "cross", rightAsset: "success" },
    beats: [
      { text: "Aber sie glauben", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Zwei Präsidenten wollten diesen Kreislauf durchbrechen",
    grammar: "COMPARE", emotion: "neutral",
    purpose: "Park und Moon versuchten es beide.",
    viewerFocus: "Park gegen Moon",
    slots: { left: "Park · 2012", right: "Moon Jae-in", leftAsset: "cross", rightAsset: "cross" },
    beats: [
      { text: "und Moon Jae-in nach dem Skandal", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Doch fast ein Jahrhundert nachdem Lee Byung-chul",
    grammar: "CHAR_PROP", emotion: "neutral",
    purpose: "Fast ein Jahrhundert später ist das System intakt.",
    viewerFocus: "Gründer mit Sanduhr",
    slots: { who: "characters/cat_business", prop: "props/hourglass", label: "Unverändert" },
  },
  {
    marker: "Samsung ist nicht nur ein koreanisches Unternehmen.",
    grammar: "DIAGRAM", emotion: "concern",
    purpose: "Regierung, Gerichte, Öffentlichkeit folgen einer Regel.",
    viewerFocus: "drei Institutionen",
    slots: { items: "Regierung|Gerichte|Öffentlichkeit", icons: "finance/bank|props/book|people/company" },
    beats: [
      { text: "Gerichte und", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
      { text: "Öffentlichkeit folgen", importance: 0.5, kind: "keyword", action: "advance", targetSlot: "next" },
    ],
  },

  // ── Finanzen ─────────────────────────────────────────────────────────
  {
    marker: "Gibt es Probleme in Samsungs Finanzen?",
    grammar: "CHAR_PROP", emotion: "curious",
    purpose: "Warnsignale? Blick auf die Schulden.",
    viewerFocus: "Katze mit Schulden-Icon",
    slots: { who: "characters/cat_think", prop: "finance/debt", label: "Schulden?" },
  },
  {
    marker: "Mitte 2026 hatte Samsung Electronics",
    grammar: "STAT_REVEAL", emotion: "surprise", heroVisual: true,
    purpose: "Verschuldungsquote 0,04.",
    viewerFocus: "0,04",
    slots: { stat: "0,04", anchor: "finance/debt", who: "characters/cat_surprised", caption: "Verschuldung" },
  },
  {
    marker: "Die kurzfristigen Schulden lagen bei etwa 9,75 Milliarden",
    grammar: "EVIDENCE", emotion: "neutral",
    purpose: "Die Bilanzzahlen.",
    viewerFocus: "Schulden-Karte",
    slots: { title: "MITTE 2026", body: "Schulden: 9,75 + 4,9 Mrd. $ · EK: 369 Mrd. $" },
  },
  {
    marker: "In den letzten zehn Jahren lag der Median",
    grammar: "COMPARE", emotion: "surprise",
    purpose: "Samsung gegen die Hardware-Branche.",
    viewerFocus: "0,06 gegen 0,28",
    slots: { left: "Samsung: 0,06", right: "Branche: 0,28", leftAsset: "finance/savings", rightAsset: "finance/debt" },
    beats: [
      { text: "Bei Hardware-Tech-Firmen weltweit", importance: 0.6, kind: "number", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Große Chiphersteller wie Intel und Micron",
    grammar: "COMPARE", emotion: "neutral",
    purpose: "Rivalen leihen; Samsung zahlt bar.",
    viewerFocus: "Kredit gegen bar",
    slots: { left: "Rivalen: Kredit", right: "Samsung: bar", leftAsset: "finance/loan", rightAsset: "finance/savings" },
    beats: [
      { text: "Samsung bezahlt fast jede Erweiterung", importance: 0.6, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Erinnerst du dich an die Krise von 1997?",
    grammar: "STAT_REVEAL", emotion: "sad",
    purpose: "Rückgriff: 519 Prozent im Jahr 1997.",
    viewerFocus: "519%",
    slots: { stat: "519%", anchor: "finance/debt", who: "characters/cat_debt_burden", caption: "Quote 1997" },
  },
  {
    marker: "Unter dem Druck des IWF-Rettungspakets",
    grammar: "VISUAL_METAPHOR", emotion: "neutral",
    purpose: "Binnen zwei Jahren auf 200 Prozent gedrückt.",
    viewerFocus: "519% → 200%",
    slots: { setup: "519%", payoff: "200%", leftAsset: "finance/trending_up", rightAsset: "finance/trending_down" },
    beats: [
      { text: "auf 200 Prozent zu senken", importance: 0.6, kind: "number", action: "advance", targetSlot: "next" },
    ],
  },
  {
    marker: "Diese von außen auferlegte Disziplin",
    grammar: "CHAR_PROP", emotion: "neutral",
    purpose: "Disziplin wird Kultur.",
    viewerFocus: "Lehrerin mit Buch",
    slots: { who: "characters/cat_teacher", prop: "props/book", label: "Disziplin" },
  },
  {
    marker: "Deshalb überstand Samsung die Chipflaute 2023",
    grammar: "CHAR_PROP", emotion: "happy",
    purpose: "Die Flaute ohne Notverkauf überstanden.",
    viewerFocus: "coole Katze, starker Arm",
    slots: { who: "characters/cat_sunglasses", prop: "props/muscle_arm", label: "Kein Ausverkauf" },
  },
  {
    marker: "Und als der Zyklus drehte",
    grammar: "TABLEAU", emotion: "happy",
    purpose: "Einer der größten Gewinner.",
    viewerFocus: "Katze im Stadion mit Pokal",
    slots: { stage: "assets/scenes/stadium.svg", who: "characters/cat_happy", anchorA: "stand", prop: "props/trophy", propPlacement: "right", caption: "Großer Gewinner" },
  },
  {
    marker: "Von einem Laden für Trockenfisch im Jahr 1938",
    grammar: "VISUAL_METAPHOR", emotion: "happy",
    purpose: "Kreis schließen: vom Trockenfisch zu KI-Chips.",
    viewerFocus: "Fischladen → Chip",
    slots: { setup: "Fischladen 1938", payoff: "KI-Chips · 2026", leftAsset: "props/fish", rightAsset: "props/chip" },
    beats: [
      { text: "bis zu den winzigen Chips in KI-Servern", importance: 0.7, kind: "turn", action: "advance", targetSlot: "next" },
    ],
  },
];
