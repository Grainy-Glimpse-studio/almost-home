import { forwardRef, type InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, id, ...props }, ref) => {
    const inputId = id || props.name;

    return (
      <div className="flex flex-col gap-2">
        {label && (
          <label
            htmlFor={inputId}
            className="font-pixel text-sm text-gray-600 uppercase"
          >
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          className={cn(
            "pixel-input w-full",
            error && "border-error",
            className
          )}
          {...props}
        />
        {error && (
          <span className="text-sm text-error font-body">{error}</span>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";

export { Input };
