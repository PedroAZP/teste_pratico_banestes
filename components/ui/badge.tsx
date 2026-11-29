import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors",
  {
    variants: {
      variant: {
        default: "bg-slate-100 text-slate-800",
        emerald: "bg-emerald-50 text-emerald-700 border border-emerald-200/60 font-semibold",
        blue: "bg-sky-50 text-sky-700 border border-sky-200/60 font-medium",
        indigo: "bg-indigo-50 text-indigo-700 border border-indigo-200/60 font-medium",
        purple: "bg-purple-50 text-purple-700 border border-purple-200/60 font-medium",
        red: "bg-red-50 text-red-700 border border-red-200 font-medium",
        outline: "text-slate-600 border border-slate-200",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
