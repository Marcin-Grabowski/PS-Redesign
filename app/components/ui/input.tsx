import type { ComponentProps } from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"
import { cn } from "@/lib/utils"

// Figma: Input 6726:45029 and Textarea 6726:45074 (decision D1). Field: radius/md 6, padding 12 × 8
// (minus the 1 px border, which Figma draws inside), body/md, min-height component/input/min-height
// (32 desktop → 40 px with content, 48 mobile). Border component/input/border; hover and filled
// (value present) component/input/border-hover; invalid color/border/error with a 3 px halo
// component/alert/error/border. Focus: the Button ring (2 px color/ring, 2 px gap) per D1; Figma has no
// focus variant for Input. Disabled: 50% opacity.
export const fieldControlClasses =
  "w-full min-w-0 min-h-(--component-input-min-height) rounded-md border border-(--component-input-border) bg-background px-[calc(--spacing(3)-1px)] py-[calc(--spacing(2)-1px)] text-body-md text-foreground transition-colors outline-none placeholder:text-muted-foreground not-aria-invalid:hover:border-(--component-input-border-hover) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-(--color-border-error) aria-invalid:ring-3 aria-invalid:ring-(--component-alert-error-border)"

// Native fields look filled (border-hover) once they hold a value. :placeholder-shown is the only CSS signal for
// "empty", and it needs a placeholder, so a field without one gets a blank one; otherwise an empty field with
// no placeholder would look filled. Select triggers are buttons and use data-placeholder instead.
export const nativeFieldClasses = "not-aria-invalid:not-placeholder-shown:border-(--component-input-border-hover)"
export const blankPlaceholder = " "

function Input({ className, type, placeholder, ...props }: ComponentProps<"input">) {
  return (
    <InputPrimitive
      type={type}
      placeholder={placeholder || blankPlaceholder}
      data-slot="input"
      className={cn(fieldControlClasses, nativeFieldClasses, className)}
      {...props}
    />
  )
}

export { Input }
