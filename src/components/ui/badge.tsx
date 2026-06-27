import type * as React from "react";
import { cn } from "@/lib/utils";

type BadgeVariant = "default" | "accent" | "gold" | "violet" | "danger";

const variants: Record<BadgeVariant, string> = {
  default: "border-white/10 bg-white/[.06] text-muted-foreground",
  accent: "border-accent/30 bg-accent/12 text-accent",
  gold: "border-gold/30 bg-gold/12 text-gold",
  violet: "border-violet/30 bg-violet/12 text-violet",
  danger: "border-danger/30 bg-danger/12 text-danger"
};

export function Badge({
  className,
  variant = "default",
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & { variant?: BadgeVariant }) {
  return (
    <span
      className={cn(
        "inline-flex min-h-7 items-center rounded-full border px-3 py-1 text-xs font-medium",
        variants[variant],
        className
      )}
      {...props}
    />
  );
}
