import Link from "next/link";
import type { ComponentProps } from "react";

type ButtonLinkProps = ComponentProps<typeof Link> & {
  variant?: "solid" | "outline";
};

export function ButtonLink({ variant = "solid", className = "", ...props }: ButtonLinkProps) {
  return <Link {...props} className={`button button--${variant} ${className}`} />;
}
