"use client"

import { Radio as RadioPrimitive } from "@base-ui/react/radio"
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group"
import { cn } from "@/lib/utils"

// Figma: Checkbox 6511:62798, type=radio (one family with the checkbox; Radio 6274:41354 has no uses on
// screens). 20 px circle, component/input/border; hover color/bg/accent fill with control-checked border;
// checked: control-checked border and a 6 px dot. Focus, invalid and disabled as Checkbox. Arrow keys move the
// selection (Base UI RadioGroup).
function RadioGroup({ className, ...props }: RadioGroupPrimitive.Props) {
  return <RadioGroupPrimitive data-slot="radio-group" className={cn("flex flex-col gap-3", className)} {...props} />
}

function RadioGroupItem({ className, ...props }: RadioPrimitive.Root.Props) {
  return (
    <RadioPrimitive.Root
      data-slot="radio-group-item"
      className={cn(
        "peer relative inline-flex size-5 shrink-0 cursor-pointer items-center justify-center rounded-full border border-(--component-input-border) bg-background transition-colors outline-none after:absolute after:-inset-3 hover:border-(--component-input-control-checked) hover:bg-(--color-bg-accent) data-checked:border-(--component-input-control-checked) focus-visible:border-(--component-input-control-checked) focus-visible:ring-2 focus-visible:ring-ring data-disabled:cursor-not-allowed data-disabled:opacity-50 aria-invalid:border-(--color-border-error) aria-invalid:ring-2 aria-invalid:ring-(--component-alert-error-border) aria-invalid:focus-visible:ring-ring",
        className,
      )}
      {...props}
    >
      <RadioPrimitive.Indicator data-slot="radio-group-indicator" className="size-1.5 rounded-full bg-(--component-input-control-checked)" />
    </RadioPrimitive.Root>
  )
}

export { RadioGroup, RadioGroupItem }
