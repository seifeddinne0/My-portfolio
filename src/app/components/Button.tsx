import type { AnchorHTMLAttributes, ReactNode } from "react";

type ButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode;
  href: string;
  variant?: "default" | "primary";
  small?: boolean;
};

export default function Button({
  children,
  className = "",
  variant = "default",
  small = false,
  ...props
}: ButtonProps) {
  const classes = ["btn", variant === "primary" ? "p" : "", small ? "sm" : "", className]
    .filter(Boolean)
    .join(" ");

  return (
    <a className={classes} {...props}>
      {children}
    </a>
  );
}
