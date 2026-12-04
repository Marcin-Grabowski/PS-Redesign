import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"

import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"

describe("Input and Textarea (D1)", () => {
  it("take the field metrics from tokens: min-height, radius 6, body-md, 12 × 8 padding", () => {
    render(<Input aria-label="E-mail" />)
    const input = screen.getByRole("textbox", { name: "E-mail" })
    for (const cls of ["min-h-(--component-input-min-height)", "rounded-md", "text-body-md", "border-(--component-input-border)"]) {
      expect(input.className).toContain(cls)
    }
  })

  it("show the invalid state from aria-invalid (error border and 3 px halo)", () => {
    render(<Textarea aria-label="Wiadomość" aria-invalid />)
    const textarea = screen.getByRole("textbox", { name: "Wiadomość" })
    expect(textarea.className).toContain("aria-invalid:border-(--color-border-error)")
    expect(textarea.className).toContain("aria-invalid:ring-3")
    expect(textarea.className).toContain("min-h-24")
  })

  // :placeholder-shown is the only CSS signal for "empty"; without a placeholder an empty field would look filled.
  it("give a field without placeholder a blank one, and keep a real placeholder", () => {
    render(
      <>
        <Input aria-label="Imię" />
        <Input aria-label="Nazwisko" placeholder="" />
        <Textarea aria-label="Wiadomość" />
        <Input aria-label="E-mail" placeholder="np. anna@przyklad.pl" />
      </>,
    )
    expect(screen.getByRole("textbox", { name: "Imię" })).toHaveAttribute("placeholder", " ")
    expect(screen.getByRole("textbox", { name: "Nazwisko" })).toHaveAttribute("placeholder", " ")
    expect(screen.getByRole("textbox", { name: "Wiadomość" })).toHaveAttribute("placeholder", " ")
    expect(screen.getByRole("textbox", { name: "E-mail" })).toHaveAttribute("placeholder", "np. anna@przyklad.pl")
  })

  it("look filled (border-hover) only through :placeholder-shown, not for Select triggers", () => {
    render(
      <>
        <Input aria-label="Imię" />
        <Select>
          <SelectTrigger aria-label="Kurs">
            <SelectValue placeholder="Wybierz kurs" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="3d">Grafika 3D</SelectItem>
          </SelectContent>
        </Select>
      </>,
    )
    expect(screen.getByRole("textbox", { name: "Imię" }).className).toContain("not-placeholder-shown:border-(--component-input-border-hover)")
    const trigger = screen.getByRole("combobox", { name: "Kurs" })
    expect(trigger.className).not.toContain("not-placeholder-shown")
    expect(trigger.className).toContain("not-data-placeholder:border-(--component-input-border-hover)")
  })

  it("accept typing and keep the focus ring of the Button (D1)", async () => {
    const user = userEvent.setup()
    render(<Input aria-label="Imię" />)
    const input = screen.getByRole("textbox", { name: "Imię" })
    await user.type(input, "Anna")
    expect(input).toHaveValue("Anna")
    expect(input.className).toContain("focus-visible:outline-ring")
  })
})

describe("Field", () => {
  it("connects the label, the helper text and the error to the control", () => {
    render(
      <Field data-invalid>
        <FieldLabel htmlFor="email">E-mail</FieldLabel>
        <Input id="email" aria-invalid aria-describedby="email-help email-error" />
        <FieldDescription id="email-help">Na ten adres wyślemy odpowiedź</FieldDescription>
        <FieldError id="email-error">Podaj poprawny adres e-mail.</FieldError>
      </Field>,
    )
    const input = screen.getByLabelText("E-mail")
    expect(input).toHaveAccessibleDescription("Na ten adres wyślemy odpowiedź Podaj poprawny adres e-mail.")
    expect(screen.getByText("E-mail").className).toContain("text-caption")
    expect(screen.getByText("Podaj poprawny adres e-mail.").className).toContain("text-caption")
  })
})

describe("Checkbox", () => {
  it("toggles with the mouse, the label and the Space key", async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(
      <Field orientation="horizontal">
        <Checkbox id="zgoda" onCheckedChange={onChange} />
        <FieldLabel htmlFor="zgoda">Akceptuję regulamin</FieldLabel>
      </Field>,
    )
    const box = screen.getByRole("checkbox", { name: "Akceptuję regulamin" })
    await user.click(box)
    expect(box).toHaveAttribute("aria-checked", "true")
    await user.click(screen.getByText("Akceptuję regulamin"))
    expect(box).toHaveAttribute("aria-checked", "false")
    box.focus()
    await user.keyboard(" ")
    expect(box).toHaveAttribute("aria-checked", "true")
    expect(onChange).toHaveBeenCalledTimes(3)
  })

  it("is a 20 px outlined box with a brand-coloured check (Figma Checkbox 6511:62798)", () => {
    render(<Checkbox aria-label="Zgoda" defaultChecked />)
    const box = screen.getByRole("checkbox", { name: "Zgoda" })
    expect(box.className).toContain("size-5")
    expect(box.className).toContain("data-checked:border-(--component-input-control-checked)")
    expect(box.className).toContain("text-(--color-icon-brand)")
  })
})

describe("RadioGroup", () => {
  it("selects one option and moves with the arrow keys", async () => {
    const user = userEvent.setup()
    render(
      <RadioGroup aria-label="Tryb" defaultValue="online">
        <Field orientation="horizontal">
          <RadioGroupItem id="online" value="online" />
          <FieldLabel htmlFor="online">Online</FieldLabel>
        </Field>
        <Field orientation="horizontal">
          <RadioGroupItem id="krakow" value="krakow" />
          <FieldLabel htmlFor="krakow">W Krakowie</FieldLabel>
        </Field>
      </RadioGroup>,
    )
    const online = screen.getByRole("radio", { name: "Online" })
    const krakow = screen.getByRole("radio", { name: "W Krakowie" })
    expect(online).toHaveAttribute("aria-checked", "true")
    online.focus()
    await user.keyboard("{ArrowDown}")
    expect(krakow).toHaveAttribute("aria-checked", "true")
    expect(krakow).toHaveFocus()
    expect(online).toHaveAttribute("aria-checked", "false")
    expect(krakow.className).toContain("rounded-full")
  })
})

describe("Select", () => {
  it("has a trigger with the field metrics of D1 and a Material chevron", () => {
    render(
      <Select>
        <SelectTrigger aria-label="Kurs">
          <SelectValue placeholder="Wybierz kurs" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="3d">Grafika 3D</SelectItem>
        </SelectContent>
      </Select>,
    )
    const trigger = screen.getByRole("combobox", { name: "Kurs" })
    expect(trigger.className).toContain("min-h-(--component-input-min-height)")
    expect(trigger.className).toContain("rounded-md")
    expect(trigger.querySelector("svg path")).not.toBeNull()
    expect(trigger.querySelector("svg.lucide")).toBeNull()
  })
})
