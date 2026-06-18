import type { HTMLAttributes, ReactNode } from "react";
import { Logo } from "../Logo/Logo";
import styles from "./Header.module.css";

export interface HeaderProps extends HTMLAttributes<HTMLElement> {
  /** Navigation links rendered in the center/left. */
  links?: { label: string; href?: string; active?: boolean }[];
  /** Right-aligned content, e.g. a Button. */
  actions?: ReactNode;
  /** `light` for use on the brand background, `primary` for the petrol bar. */
  tone?: "light" | "primary";
}

/** Top navigation bar with the brand logo, links and actions. */
export function Header({ links = [], actions, tone = "light", className, ...rest }: HeaderProps) {
  return (
    <header
      className={[styles.header, styles[tone], className].filter(Boolean).join(" ")}
      {...rest}
    >
      <Logo height={28} color={tone === "primary" ? "white" : "primary"} />
      <nav className={styles.nav}>
        {links.map((l) => (
          <a
            key={l.label}
            href={l.href ?? "#"}
            className={[styles.link, l.active ? styles.active : ""].filter(Boolean).join(" ")}
            aria-current={l.active ? "page" : undefined}
          >
            {l.label}
          </a>
        ))}
      </nav>
      {actions && <div className={styles.actions}>{actions}</div>}
    </header>
  );
}
