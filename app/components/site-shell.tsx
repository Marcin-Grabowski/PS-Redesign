import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"

/** Nagłówek + treść + stopka dla podstron (jak w layoutcie kontaktu). */
export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-svh flex-col">
      <SiteHeader />
      <main id="main" className="flex-1">
        {children}
      </main>
      <SiteFooter />
    </div>
  )
}
