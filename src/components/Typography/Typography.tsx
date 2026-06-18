import type { ElementType, HTMLAttributes } from "react";
import styles from "./Typography.module.css";

type HeadingLevel = 1 | 2 | 3 | 4;

export interface HeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  /** Visual + semantic level. 1 = page title, 4 = small heading. */
  level?: HeadingLevel;
  /** Render as a different element while keeping the visual size. */
  as?: ElementType;
}

/**
 * Brand heading. Per the guidelines, prefer lowercase initial letters to echo
 * the logo. Rendered in the slab-serif brand face at Bold weight.
 */
export function Heading({ level = 1, as, className, ...rest }: HeadingProps) {
  const Tag = (as ?? (`h${level}` as ElementType)) as ElementType;
  return (
    <Tag
      className={[styles.heading, styles[`h${level}`], className].filter(Boolean).join(" ")}
      {...rest}
    />
  );
}

export interface TextProps extends HTMLAttributes<HTMLElement> {
  size?: "sm" | "md" | "lg";
  /** Body copy uses Light; lead/subtitles use Regular. */
  weight?: "light" | "regular" | "semibold" | "bold";
  muted?: boolean;
  as?: ElementType;
}

/** Body text in the brand face. Defaults to Light weight per guidelines. */
export function Text({
  size = "md",
  weight = "light",
  muted = false,
  as,
  className,
  ...rest
}: TextProps) {
  const Tag = (as ?? "p") as ElementType;
  return (
    <Tag
      className={[
        styles.text,
        styles[`size-${size}`],
        styles[`weight-${weight}`],
        muted ? styles.muted : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...rest}
    />
  );
}
