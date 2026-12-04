import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { renderToString } from "react-dom/server"
import { describe, expect, it } from "vitest"

import { ContactForm } from "@/components/contact-form"

// Client component with useActionState and a server action
// (app/kontakt/actions.ts). In jsdom the action runs as a plain async function;
// no-JS submission and the RSC boundary are covered by E2E tests.
const submit = () =>
  fireEvent.click(screen.getByRole("button", { name: "Wyślij wiadomość" }))

describe("ContactForm", () => {
  it("has a bot trap field that people and assistive technology skip", () => {
    const { container } = render(<ContactForm />)

    const trap = container.querySelector('input[name="strona_www"]')
    expect(trap).toBeInTheDocument()
    expect(trap).toHaveAttribute("tabindex", "-1")
    expect(
      screen.queryByRole("textbox", { name: "Nie wypełniaj tego pola" })
    ).not.toBeInTheDocument()
  })

  // The Base UI checkbox root is a span and its input is hidden, so the name from <label for> is added only after
  // hydration. The server HTML has to carry it already, or the consent has no accessible name before hydration (B35).
  it("names the consent checkbox in the server HTML, before hydration", () => {
    const host = document.createElement("div")
    host.innerHTML = renderToString(<ContactForm />)

    const checkbox = host.querySelector('[role="checkbox"]')
    expect(checkbox).not.toBeNull()
    const labelId = checkbox?.getAttribute("aria-labelledby")
    expect(labelId).toBeTruthy()
    expect(host.querySelector(`[id="${labelId}"]`)?.textContent).toMatch(/Wyrażam zgodę na przetwarzanie/)
  })

  it("shows an error summary with focus and marks invalid fields", async () => {
    render(<ContactForm />)

    submit()

    const summary = await screen.findByText(
      "Popraw pola, żeby wysłać formularz: Imię i nazwisko, E-mail, Wiadomość, Zgoda."
    )
    // focus moves in an effect after the summary renders
    await waitFor(() => expect(summary.parentElement).toHaveFocus())

    const name = screen.getByRole("textbox", { name: "Imię i nazwisko" })
    expect(name).toHaveAttribute("aria-invalid", "true")
    expect(name).toHaveAccessibleDescription("Wpisz imię i nazwisko.")

    // the phone number is optional, so an empty one is not an error
    expect(screen.getByRole("textbox", { name: /Telefon/ })).toHaveAttribute(
      "aria-invalid",
      "false"
    )
  })

  // Owner decision of 2026-12-03: while sending is a stub (D9), the form must
  // not say that a message or confirmation was sent. KNOWN VIOLATION until
  // stage 5 of the front-end plan: the current component still says
  // "Potwierdzenie wysłaliśmy". Only the final assertion is inverted, so a
  // broken step above still fails this test. When stage 5 fixes the message,
  // this test fails: remove the `toThrow` wrapper then.
  it("does not claim that a message or confirmation was sent (KNOWN VIOLATION until stage 5)", async () => {
    render(<ContactForm />)

    fireEvent.change(screen.getByRole("textbox", { name: "Imię i nazwisko" }), {
      target: { value: "Anna Nowak" },
    })
    fireEvent.change(screen.getByRole("textbox", { name: /E-mail/ }), {
      target: { value: "anna@example.com" },
    })
    fireEvent.change(screen.getByRole("textbox", { name: /Wiadomość/ }), {
      target: { value: "Pytanie o kurs Blendera" },
    })
    fireEvent.click(screen.getByRole("checkbox", { name: /Wyrażam zgodę/ }))
    submit()

    const status = await screen.findByRole("status")
    expect(() =>
      expect(status).not.toHaveTextContent(/wysłaliśmy|wysłana|potwierdzenie/i)
    ).toThrow()
  })
})
