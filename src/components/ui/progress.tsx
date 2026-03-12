import { type HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface ProgressProps extends HTMLAttributes<HTMLDivElement> {
  value: number;
  max?: number;
  variant?: "default" | "success" | "warning" | "error";
  showLabel?: boolean;
}

const Progress = ({
  className,
  value,
  max = 100,
  variant = "default",
  showLabel = false,
  ...props
}: ProgressProps) => {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));

  const variantStyles = {
    default: "from-mint-300 via-mint-400 to-mint-300",
    success: "from-mint-300 via-mint-400 to-mint-300",
    warning: "from-warning via-yellow-500 to-warning",
    error: "from-error via-red-500 to-error",
  };

  return (
    <div className={cn("w-full", className)} {...props}>
      {showLabel && (
        <div className="flex justify-between mb-2">
          <span className="font-pixel text-xs text-gray-600 uppercase">
            Progress
          </span>
          <span className="font-pixel text-xs text-gray-600">
            {Math.round(percentage)}%
          </span>
        </div>
      )}
      <div className="pixel-progress">
        <div
          className={cn(
            "pixel-progress-fill bg-gradient-to-b",
            variantStyles[variant]
          )}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};

export { Progress };
