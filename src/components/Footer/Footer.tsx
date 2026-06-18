import type { HTMLAttributes } from "react";
import { Logo } from "../Logo/Logo";
import styles from "./Footer.module.css";

export interface FooterColumn {
  title: string;
  links: { label: string; href?: string }[];
}

export interface FooterProps extends HTMLAttributes<HTMLElement> {
  columns?: FooterColumn[];
  /** Bottom legal/copyright line. */
  legal?: string;
}

/** Brand footer on the petrol-blue surface. */
export function Footer({
  columns = [],
  legal = "© comenuova srl — comenuova.com",
  className,
  ...rest
}: FooterProps) {
  return (
    <footer className={[styles.footer, className].filter(Boolean).join(" ")} {...rest}>
      <div className={styles.top}>
        <Logo height={36} color="white" />
        <div className={styles.columns}>
          {columns.map((col) => (
            <div key={col.title} className={styles.column}>
              <span className={styles.colTitle}>{col.title}</span>
              {col.links.map((l) => (
                <a key={l.label} href={l.href ?? "#"} className={styles.link}>
                  {l.label}
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className={styles.legal}>{legal}</div>
    </footer>
  );
}
