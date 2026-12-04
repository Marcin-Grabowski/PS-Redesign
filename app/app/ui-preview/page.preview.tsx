import type { Metadata } from "next"

import { BadgeSpecimens } from "./_specimens/badges"
import { ButtonSpecimens } from "./_specimens/buttons"
import { CardSpecimens } from "./_specimens/cards"
import { DisclosureSpecimens } from "./_specimens/disclosure"
import { FormControlSpecimens } from "./_specimens/form-controls"
import { OverlaySpecimens } from "./_specimens/overlays"
import { RatingSpecimens } from "./_specimens/rating"
import { TextNavSpecimens } from "./_specimens/text-nav"

// Test-only preview of the UI components: every accepted variant, size and state, for visual comparison
// with Figma and for interaction tests. Not part of a normal build (see next.config.ts).

export const metadata: Metadata = {
  title: "Komponenty UI (widok testowy)",
  robots: { index: false, follow: false },
}

export default function UiPreviewPage() {
  return (
    <main className="mx-auto flex w-full max-w-site flex-col gap-16 px-(--padding-section-x) py-12">
      <header className="flex flex-col gap-2">
        <h1 className="text-h2 font-semibold">Komponenty UI</h1>
        <p className="text-body-md">Widok testowy. Nie jest częścią strony i nie trafia do zwykłego buildu.</p>
      </header>
      <section id="button" className="flex flex-col gap-6">
        <h2 className="text-h3 font-semibold">Button</h2>
        <ButtonSpecimens />
      </section>
      <section id="badge" className="flex flex-col gap-6">
        <h2 className="text-h3 font-semibold">Badge</h2>
        <BadgeSpecimens />
      </section>
      <section id="card" className="flex flex-col gap-6">
        <h2 className="text-h3 font-semibold">Card</h2>
        <CardSpecimens />
      </section>
      <section id="form" className="flex flex-col gap-6">
        <h2 className="text-h3 font-semibold">Pola formularza</h2>
        <FormControlSpecimens />
      </section>
      <section id="disclosure" className="flex flex-col gap-6">
        <h2 className="text-h3 font-semibold">Accordion i Tabs</h2>
        <DisclosureSpecimens />
      </section>
      <section id="text-nav" className="flex flex-col gap-6">
        <h2 className="text-h3 font-semibold">Breadcrumb, TextLink, List, Separator</h2>
        <TextNavSpecimens />
      </section>
      <section id="rating" className="flex flex-col gap-6">
        <h2 className="text-h3 font-semibold">Rating</h2>
        <RatingSpecimens />
      </section>
      <section id="overlays" className="flex flex-col gap-6">
        <h2 className="text-h3 font-semibold">Dialog, Sheet, NavigationMenu</h2>
        <OverlaySpecimens />
      </section>
    </main>
  )
}
