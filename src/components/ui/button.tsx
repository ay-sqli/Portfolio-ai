import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
    "inline-flex items-center justify-center whitespace-nowrap rounded-[2rem] text-sm font-medium ring-offset-background disabled:pointer-events-none disabled:opacity-50 overflow-hidden relative group transition-all duration-300 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] hover:scale-[1.03] active:scale-[0.98]",
    {
        variants: {
            variant: {
                default: "bg-icyWhite text-onyx shadow-[0_0_15px_rgba(248,249,250,0.1)] hover:shadow-[0_0_25px_rgba(248,249,250,0.3)]",
                destructive: "bg-red-500 text-icyWhite hover:bg-red-600",
                outline: "border border-icyWhite/20 bg-transparent text-icyWhite hover:border-icyWhite/40 hover:bg-icyWhite/5",
                secondary: "bg-charcoal text-icyWhite border border-icyWhite/10 hover:bg-charcoal/80",
                ghost: "hover:bg-icyWhite/5 text-icyWhite",
                link: "text-cyberCyan underline-offset-4 hover:underline hover:scale-100 active:scale-100",
            },
            size: {
                default: "h-10 px-6 py-2",
                sm: "h-9 rounded-[2rem] px-4",
                lg: "h-11 rounded-[2rem] px-8",
                icon: "h-10 w-10 rounded-full",
            },
        },
        defaultVariants: {
            variant: "default",
            size: "default",
        },
    },
)

export interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
    asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant, size, asChild = false, ...props }, ref) => {
        const Comp = asChild ? Slot : "button"
        return (
            <Comp
                className={cn(buttonVariants({ variant, size, className }))}
                ref={ref}
                {...props}
            />
        )
    },
)
Button.displayName = "Button"

export { Button, buttonVariants }
