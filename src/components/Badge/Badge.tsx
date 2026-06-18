import type { HTMLAttributes, ReactNode } from "react";
import styles from "./Badge.module.css";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: "primary" | "secondary" | "neutral" | "success" | "danger";
  variant?: "solid" | "soft";
  children?: ReactNode;
}

/** Small status / category label. */
export function Badge({
  tone = "primary",
  variant = "soft",
  className,
  children,
  ...rest
}: BadgeProps) {
  return (
    <span
      className={[styles.badge, styles[`${variant}-${tone}`], className].filter(Boolean).join(" ")}
      {...rest}
    >
      {children}
    </span>
  );
}
