"use client";

import { forwardRef, type InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: string;
}

const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, label, id, ...props }, ref) => {
    const checkboxId = id || props.name;

    return (
      <label
        htmlFor={checkboxId}
        className={cn(
          "flex items-center gap-3 cursor-pointer select-none",
          props.disabled && "opacity-50 cursor-not-allowed",
          className
        )}
      >
        <div className="relative">
          <input
            ref={ref}
            type="checkbox"
            id={checkboxId}
            className="peer sr-only"
            {...props}
          />
          <div
            className={cn(
              "w-6 h-6 border-4 border-gray-600 bg-white",
              "peer-focus:ring-4 peer-focus:ring-pink-200",
              "peer-checked:bg-mint-300",
              "flex items-center justify-center"
            )}
          >
            <svg
              className="w-4 h-4 text-gray-600 hidden peer-checked:block"
              viewBox="0 0 16 16"
              fill="currentColor"
            >
              <rect x="2" y="6" width="4" height="4" />
              <rect x="6" y="10" width="4" height="4" />
              <rect x="10" y="2" width="4" height="4" />
              <rect x="6" y="6" width="4" height="4" />
              <rect x="10" y="6" width="4" height="4" />
            </svg>
          </div>
          {/* Pixel checkmark shown when checked */}
          <div className="absolute inset-0 hidden peer-checked:flex items-center justify-center pointer-events-none">
            <div className="w-3 h-3 bg-gray-600" style={{
              clipPath: "polygon(20% 50%, 40% 70%, 80% 30%, 80% 50%, 40% 90%, 0% 50%)"
            }} />
          </div>
        </div>
        {label && (
          <span className="font-body text-gray-600">{label}</span>
        )}
      </label>
    );
  }
);

Checkbox.displayName = "Checkbox";

export { Checkbox };
