"use client"

import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Specimen, SpecimenGroup } from "./specimen"

// Figma Input 6726:45029, Textarea 6726:45074, Select 6274:42782, Checkbox 6511:62798 (type checkbox and
// radio). Widths as in the Figma sets. Hover and focus-visible are triggered by the tests.
function EmailField({ id, state }: { id: string; state: "default" | "filled" | "invalid" | "disabled" }) {
  const invalid = state === "invalid"
  return (
    <Field data-invalid={invalid || undefined}>
      <FieldLabel htmlFor={id}>E-mail</FieldLabel>
      <Input
        id={id}
        type="email"
        placeholder="np. anna@przyklad.pl"
        defaultValue={state === "filled" ? "anna@przyklad.pl" : undefined}
        disabled={state === "disabled"}
        aria-invalid={invalid || undefined}
        aria-describedby={`${id}-help`}
      />
      {invalid ? (
        <FieldError id={`${id}-help`}>Podaj poprawny adres e-mail.</FieldError>
      ) : (
        <FieldDescription id={`${id}-help`}>Na ten adres wyślemy odpowiedź.</FieldDescription>
      )}
    </Field>
  )
}

const COURSES = [
  { value: "3d", label: "Grafika 3D" },
  { value: "web", label: "Web Designer UI/UX" },
  { value: "dtp", label: "Grafika i DTP" },
]

// The four options of Figma Select / Content 6274:42804 (default, selected, highlighted, default).
const FIGMA_LIST = [
  { value: "3d", label: "Grafika 3D" },
  { value: "dtp", label: "Grafika DTP" },
  { value: "web", label: "Web Designer UI/UX" },
  { value: "designer", label: "Graphic Designer" },
]

const COURSES_WITH_DISABLED = [
  { value: "3d", label: "Grafika 3D", disabled: false },
  { value: "web", label: "Web Designer UI/UX", disabled: false },
  { value: "2d", label: "Grafika 2D (nabór zakończony)", disabled: true },
]

export function FormControlSpecimens() {
  return (
    <div className="flex flex-col gap-8">
      <SpecimenGroup title="Input (D1) · default · filled · invalid · disabled">
        {(["default", "filled", "invalid", "disabled"] as const).map((state) => (
          <Specimen key={state} id={`input/${state}`} label={state} className={state === "filled" ? "w-[195px] max-w-full" : "w-[231px] max-w-full"}>
            <EmailField id={`input-${state}`} state={state} />
          </Specimen>
        ))}
        <Specimen id="input/no-placeholder" label="bez placeholdera (pusty = wygląd domyślny)" className="w-[231px] max-w-full">
          <Field>
            <FieldLabel htmlFor="input-no-placeholder">Imię</FieldLabel>
            <Input id="input-no-placeholder" autoComplete="given-name" />
          </Field>
        </Specimen>
      </SpecimenGroup>
      <SpecimenGroup title="Textarea (D1) · default · invalid · disabled">
        {(["default", "invalid", "disabled"] as const).map((state) => (
          <Specimen key={state} id={`textarea/${state}`} label={state} className="w-[530px] max-w-full">
            <Field>
              <FieldLabel htmlFor={`textarea-${state}`}>Wiadomość</FieldLabel>
              <Textarea
                id={`textarea-${state}`}
                placeholder="Napisz, w czym możemy pomóc"
                aria-invalid={state === "invalid" || undefined}
                disabled={state === "disabled"}
              />
              <FieldDescription>Odpowiemy w 2 dni robocze z zakresem i ceną.</FieldDescription>
            </Field>
          </Specimen>
        ))}
      </SpecimenGroup>
      <SpecimenGroup title="Select (pole D1) · default · invalid · disabled · z wyborem">
        {(["default", "invalid", "disabled", "selected"] as const).map((state) => (
          <Specimen key={state} id={`select/${state}`} label={state} className="w-[372px] max-w-full">
            <Field>
              <FieldLabel htmlFor={`select-${state}`}>Kurs</FieldLabel>
              <Select items={COURSES} defaultValue={state === "selected" ? "3d" : undefined} disabled={state === "disabled"}>
                <SelectTrigger id={`select-${state}`} aria-invalid={state === "invalid" || undefined}>
                  <SelectValue placeholder="Wybierz kurs" />
                </SelectTrigger>
                <SelectContent>
                  {COURSES.map((course) => (
                    <SelectItem key={course.value} value={course.value}>
                      {course.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
          </Specimen>
        ))}
        <Specimen id="select/figma-content" label="lista otwierana jak Select / Content (Figma 6274:42804)" className="h-[260px] w-[374px] max-w-full">
          <Field>
            <FieldLabel>Kurs</FieldLabel>
            <Select items={FIGMA_LIST} defaultValue="dtp">
              <SelectTrigger aria-label="Kurs (lista jak w Figmie)">
                <SelectValue placeholder="Wybierz kurs" />
              </SelectTrigger>
              <SelectContent alignItemWithTrigger={false}>
                {FIGMA_LIST.map((course) => (
                  <SelectItem key={course.value} value={course.value}>
                    {course.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
        </Specimen>
        <Specimen id="select/with-disabled-item" label="lista otwierana: opcja nieaktywna (Select / Item disabled)" className="w-[374px] max-w-full">
          <Field>
            <FieldLabel>Kurs</FieldLabel>
            <Select items={COURSES_WITH_DISABLED}>
              <SelectTrigger aria-label="Kurs z opcją nieaktywną">
                <SelectValue placeholder="Wybierz kurs" />
              </SelectTrigger>
              <SelectContent>
                {COURSES_WITH_DISABLED.map((course) => (
                  <SelectItem key={course.value} value={course.value} disabled={course.disabled}>
                    {course.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
        </Specimen>
      </SpecimenGroup>
      <SpecimenGroup title="Checkbox · false · true · indeterminate · invalid · disabled">
        {(
          [
            ["false", {}],
            ["true", { defaultChecked: true }],
            ["indeterminate", { indeterminate: true }],
            ["invalid", { "aria-invalid": true }],
            ["disabled", { disabled: true }],
            ["true-disabled", { defaultChecked: true, disabled: true }],
            ["true-invalid", { defaultChecked: true, "aria-invalid": true }],
            ["indeterminate-invalid", { indeterminate: true, "aria-invalid": true }],
            ["indeterminate-disabled", { indeterminate: true, disabled: true }],
          ] as const
        ).map(([name, props]) => (
          <Specimen key={name} id={`checkbox/${name}`} label={name} className="w-[186px] max-w-full">
            <Field orientation="horizontal">
              <Checkbox id={`checkbox-${name}`} {...props} />
              <FieldLabel htmlFor={`checkbox-${name}`}>Akceptuję regulamin</FieldLabel>
            </Field>
          </Specimen>
        ))}
      </SpecimenGroup>
      <SpecimenGroup title="Radio (Checkbox type=radio) · false · true · disabled · grupa">
        <Specimen id="radio/false" label="false" className="w-[186px] max-w-full">
          <RadioGroup aria-label="Przykład">
            <Field orientation="horizontal">
              <RadioGroupItem id="radio-false" value="a" />
              <FieldLabel htmlFor="radio-false">Akceptuję regulamin</FieldLabel>
            </Field>
          </RadioGroup>
        </Specimen>
        <Specimen id="radio/true" label="true" className="w-[186px] max-w-full">
          <RadioGroup aria-label="Przykład zaznaczony" defaultValue="a">
            <Field orientation="horizontal">
              <RadioGroupItem id="radio-true" value="a" />
              <FieldLabel htmlFor="radio-true">Akceptuję regulamin</FieldLabel>
            </Field>
          </RadioGroup>
        </Specimen>
        <Specimen id="radio/invalid" label="invalid" className="w-[186px] max-w-full">
          <RadioGroup aria-label="Przykład z błędem">
            <Field orientation="horizontal">
              <RadioGroupItem id="radio-invalid" value="a" aria-invalid />
              <FieldLabel htmlFor="radio-invalid">Akceptuję regulamin</FieldLabel>
            </Field>
          </RadioGroup>
        </Specimen>
        <Specimen id="radio/true-invalid" label="true · invalid" className="w-[186px] max-w-full">
          <RadioGroup aria-label="Przykład zaznaczony z błędem" defaultValue="a">
            <Field orientation="horizontal">
              <RadioGroupItem id="radio-true-invalid" value="a" aria-invalid />
              <FieldLabel htmlFor="radio-true-invalid">Akceptuję regulamin</FieldLabel>
            </Field>
          </RadioGroup>
        </Specimen>
        <Specimen id="radio/true-disabled" label="true · disabled" className="w-[186px] max-w-full">
          <RadioGroup aria-label="Przykład zaznaczony wyłączony" defaultValue="a" disabled>
            <Field orientation="horizontal">
              <RadioGroupItem id="radio-true-disabled" value="a" />
              <FieldLabel htmlFor="radio-true-disabled">Akceptuję regulamin</FieldLabel>
            </Field>
          </RadioGroup>
        </Specimen>
        <Specimen id="radio/disabled" label="disabled" className="w-[186px] max-w-full">
          <RadioGroup aria-label="Przykład wyłączony" disabled>
            <Field orientation="horizontal">
              <RadioGroupItem id="radio-disabled" value="a" />
              <FieldLabel htmlFor="radio-disabled">Akceptuję regulamin</FieldLabel>
            </Field>
          </RadioGroup>
        </Specimen>
        <Specimen id="radio/group" label="grupa (strzałki zmieniają wybór)" className="w-[220px] max-w-full">
          <RadioGroup aria-label="Tryb zajęć" defaultValue="online">
            {[
              ["online", "Online"],
              ["krakow", "W Krakowie"],
              ["hybryda", "Hybrydowo"],
            ].map(([value, label]) => (
              <Field key={value} orientation="horizontal">
                <RadioGroupItem id={`mode-${value}`} value={value} />
                <FieldLabel htmlFor={`mode-${value}`}>{label}</FieldLabel>
              </Field>
            ))}
          </RadioGroup>
        </Specimen>
      </SpecimenGroup>
      <SpecimenGroup title="Pola · przypadki brzegowe">
        <Specimen id="field/long-label" label="długa etykieta i błąd w wąskim polu" className="w-[240px] max-w-full">
          <Field data-invalid>
            <FieldLabel htmlFor="long">Nazwa firmy lub instytucji zgłaszającej pracowników na szkolenie</FieldLabel>
            <Input id="long" aria-invalid aria-describedby="long-error" defaultValue="Konstantynopolitańczykowianeczka sp. z o.o." />
            <FieldError id="long-error">To pole jest wymagane, jeśli zgłaszasz więcej niż jedną osobę.</FieldError>
          </Field>
        </Specimen>
      </SpecimenGroup>
    </div>
  )
}
