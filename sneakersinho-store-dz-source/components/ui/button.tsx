import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
const buttonVariants = cva("inline-flex items-center justify-center gap-2 rounded-full text-sm font-extrabold transition-all focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50", { variants: { variant: { default: "bg-gold text-ink hover:bg-white", outline: "border border-white/20 bg-white/5 text-white hover:border-gold hover:text-gold", ghost: "text-white hover:text-gold" }, size: { default: "h-12 px-6", sm: "h-10 px-4 text-xs", lg: "h-14 px-8" } }, defaultVariants: { variant: "default", size: "default" } });
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> { asChild?: boolean }
const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(({ className, variant, size, asChild = false, ...props }, ref) => { const Comp = asChild ? Slot : "button"; return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />; }); Button.displayName = "Button";
export { Button, buttonVariants };
