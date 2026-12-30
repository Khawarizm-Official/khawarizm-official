import type { ComponentProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/* Palette buttons: gold primary (navy label), navy/blue secondary, white surface. */
const buttonVariants = cva(
  "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2.5 rounded-[14px] border-2 border-transparent font-heading text-base leading-6 font-bold whitespace-nowrap transition-[background-color,color,border-color,transform] duration-200 outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        /** The single call to action: gold with a navy edge so it never melts into a cream or sand band. */
        primary: "border-navy bg-brand text-brand-foreground hover:bg-surface active:bg-brand-pressed",
        /** White with a navy edge; fills navy on hover. */
        secondary: "border-navy bg-surface text-foreground hover:bg-navy hover:text-navy-foreground",
        ghost: "text-foreground hover:bg-sand",
        outline: "border-brand-ink text-brand-ink hover:bg-brand-ink hover:text-surface",
        surface: "border-navy bg-surface text-foreground hover:bg-brand",
        /** For navy bands: solid white, turns gold. */
        light: "border-surface bg-surface text-navy hover:border-brand hover:bg-brand",
        dark: "border-navy bg-navy text-navy-foreground hover:bg-brand hover:text-brand-foreground",
      },
      size: {
        sm: "h-9 px-4 text-sm",
        md: "h-11 px-5",
        lg: "h-14 px-8 text-[17px]",
        icon: "size-11",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

type ButtonProps = ComponentProps<"button"> & VariantProps<typeof buttonVariants>;

function Button({ className, variant, size, ...props }: ButtonProps) {
  return (
    <button
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

// buttonVariants is intentionally colocated with Button (shadcn-style factory for rendering <Link>/<a> with identical styling).
// eslint-disable-next-line react-refresh/only-export-components
export { Button, buttonVariants, type ButtonProps };
