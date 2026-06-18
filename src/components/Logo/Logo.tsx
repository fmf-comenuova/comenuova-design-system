import type { CSSProperties } from "react";
import logoSvg from "../../assets/logo.svg?raw";
import monogramSvg from "../../assets/monogram.svg?raw";

export type LogoVariant = "wordmark" | "monogram";
export type LogoColor = "primary" | "secondary" | "black" | "white" | "current";

const COLOR_MAP: Record<LogoColor, string> = {
  primary: "var(--cn-color-primary)",
  secondary: "var(--cn-color-secondary)",
  black: "var(--cn-color-black)",
  white: "var(--cn-color-white)",
  current: "currentColor",
};

export interface LogoProps {
  /** Full "come nuova" wordmark, or the square `cn` monogram. */
  variant?: LogoVariant;
  /** Brand color to render the monochrome mark in. */
  color?: LogoColor;
  /** Rendered height in pixels. Guidelines: wordmark ≥ 21px, monogram ≥ 8mm. */
  height?: number;
  /** Accessible label; defaults to the brand name. */
  title?: string;
  className?: string;
  style?: CSSProperties;
}

/**
 * Come Nuova logo. Renders the official vector mark recolored to any brand
 * color via `currentColor`. Below the wordmark's minimum scale, switch to the
 * `monogram` variant per the brand guidelines.
 */
export function Logo({
  variant = "wordmark",
  color = "primary",
  height = 48,
  title = "Come Nuova",
  className,
  style,
}: LogoProps) {
  const svg = variant === "monogram" ? monogramSvg : logoSvg;
  return (
    <span
      role="img"
      aria-label={title}
      className={className}
      style={{
        display: "inline-flex",
        color: COLOR_MAP[color],
        height,
        lineHeight: 0,
        ...style,
      }}
      // The SVG is the brand's real vector art; height auto-scales width.
      dangerouslySetInnerHTML={{
        __html: svg.replace(
          /<svg /,
          `<svg style="height:${height}px;width:auto;display:block" `
        ),
      }}
    />
  );
}
