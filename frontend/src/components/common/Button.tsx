import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost";
  iconOnly?: boolean;
};

export function Button({
  children,
  className = "",
  variant = "primary",
  iconOnly = false,
  type = "button",
  ...props
}: ButtonProps) {
  const iconClass = iconOnly ? " ui-button-icon" : "";
  return (
    <button
      type={type}
      className={`ui-button ui-button-${variant}${iconClass} ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  );
}

export function TooltipButton({
  children,
  tooltip,
  ...props
}: ButtonProps & { children: ReactNode; tooltip: string }) {
  return (
    <Button
      {...props}
      className={`ui-tooltip ${props.className ?? ""}`.trim()}
      aria-label={props["aria-label"] ?? tooltip}
      data-tooltip={tooltip}
    >
      {children}
    </Button>
  );
}
