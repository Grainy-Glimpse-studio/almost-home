"use client";

import { forwardRef, type InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: string;
}

const Radio = forwardRef<HTMLInputElement, RadioProps>(
  ({ className, label, id, ...props }, ref) => {
    const radioId = id || `${props.name}-${props.value}`;

    return (
      <label
        htmlFor={radioId}
        className={cn(
          "flex items-center gap-3 cursor-pointer select-none",
          props.disabled && "opacity-50 cursor-not-allowed",
          className
        )}
      >
        <div className="relative">
          <input
            ref={ref}
            type="radio"
            id={radioId}
            className="peer sr-only"
            {...props}
          />
          <div
            className={cn(
              "w-6 h-6 border-4 border-gray-600 bg-white",
              "peer-focus:ring-4 peer-focus:ring-pink-200",
              "peer-checked:bg-mint-300"
            )}
          />
          {/* Inner pixel dot */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-gray-600 hidden peer-checked:block" />
        </div>
        {label && (
          <span className="font-body text-gray-600">{label}</span>
        )}
      </label>
    );
  }
);

Radio.displayName = "Radio";

export interface RadioGroupProps {
  name: string;
  options: { value: string; label: string }[];
  value?: string;
  onChange?: (value: string) => void;
  className?: string;
  direction?: "horizontal" | "vertical";
}

const RadioGroup = ({
  name,
  options,
  value,
  onChange,
  className,
  direction = "vertical",
}: RadioGroupProps) => {
  return (
    <div
      className={cn(
        "flex gap-4",
        direction === "vertical" ? "flex-col" : "flex-row flex-wrap",
        className
      )}
    >
      {options.map((option) => (
        <Radio
          key={option.value}
          name={name}
          value={option.value}
          label={option.label}
          checked={value === option.value}
          onChange={(e) => onChange?.(e.target.value)}
        />
      ))}
    </div>
  );
};

export { Radio, RadioGroup };
