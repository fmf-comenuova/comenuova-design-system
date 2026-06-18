import type { HTMLAttributes, ReactNode } from "react";
import styles from "./Card.module.css";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  /** `elevated` casts a shadow; `outlined` uses a border; `filled` tints. */
  variant?: "elevated" | "outlined" | "filled";
  padding?: "sm" | "md" | "lg";
  children?: ReactNode;
}

/** Surface container for grouping related content. */
export function Card({
  variant = "elevated",
  padding = "md",
  className,
  children,
  ...rest
}: CardProps) {
  return (
    <div
      className={[styles.card, styles[variant], styles[`pad-${padding}`], className]
        .filter(Boolean)
        .join(" ")}
      {...rest}
    >
      {children}
    </div>
  );
}

export function CardHeader({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={[styles.header, className].filter(Boolean).join(" ")} {...rest} />;
}

export function CardBody({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={[styles.body, className].filter(Boolean).join(" ")} {...rest} />;
}

export function CardFooter({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={[styles.footer, className].filter(Boolean).join(" ")} {...rest} />;
}
