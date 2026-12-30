import * as React from "react";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean;
  variant?: "default" | "accent" | "outline" | "ghost";
  size?: "default" | "sm" | "lg";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, asChild, variant = "default", size = "default", ...props }, ref) => {
    const baseStyles =
      "inline-flex items-center justify-center gap-2 font-semibold transition-all duration-150 focus-visible:outline-none disabled:opacity-50 disabled:pointer-events-none cursor-pointer whitespace-nowrap";

    const variants = {
      default: "btn-amber-cta",
      accent: "btn-cyan-solid",
      outline: "btn-cyan-outline",
      ghost:
        "rounded-lg text-[#F1F4F9]/80 hover:text-white hover:bg-[#192038] border border-transparent",
    };

    const sizes = {
      default: "h-10 px-4 text-[13px] rounded-[10px]",
      sm: "h-8 px-3 text-xs rounded-lg",
      lg: "h-11 px-6 text-sm rounded-[10px]",
    };

    const classes = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className || ""}`;

    if (asChild && React.isValidElement(props.children)) {
      const child = props.children as React.ReactElement<
        { className?: string; children?: React.ReactNode } & Record<string, unknown>
      >;
      return React.cloneElement(child, {
        className: `${classes} ${child.props.className || ""}`,
        ref,
        ...props,
        children: child.props.children,
      });
    }

    return <button className={classes} ref={ref} {...props} />;
  }
);
Button.displayName = "Button";
