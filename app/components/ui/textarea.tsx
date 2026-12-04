import type { ComponentProps } from "react"
import { blankPlaceholder, fieldControlClasses, nativeFieldClasses } from "@/components/ui/input"
import { cn } from "@/lib/utils"

// Figma: Textarea 6726:45074. Same field as Input (D1), at least 96 px high, grows with its content
// (no resize handle, as in Figma).
function Textarea({ className, placeholder, ...props }: ComponentProps<"textarea">) {
  return (
    <textarea
      placeholder={placeholder || blankPlaceholder}
      data-slot="textarea"
      className={cn(fieldControlClasses, nativeFieldClasses, "field-sizing-content min-h-24 resize-none", className)}
      {...props}
    />
  )
}

export { Textarea }
