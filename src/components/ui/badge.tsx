import { type HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "success" | "warning" | "error" | "info";
}

const Badge = ({
  className,
  variant = "default",
  children,
  ...props
}: BadgeProps) => {
  const variantStyles = {
    default: "bg-gray-200 text-gray-600",
    success: "bg-mint-200 text-gray-600",
    warning: "bg-warning text-gray-600",
    error: "bg-error text-white",
    info: "bg-blue-200 text-gray-600",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center px-3 py-1",
        "font-pixel text-xs uppercase",
        "border-2 border-gray-600",
        variantStyles[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
};

export { Badge };
