import type { HTMLAttributes, ReactNode } from "react";
import styles from "./Alert.module.css";

export interface AlertProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  tone?: "info" | "success" | "warning" | "danger";
  title?: ReactNode;
  /** Renders a dismiss button and calls this on click. */
  onDismiss?: () => void;
  children?: ReactNode;
}

/** Inline message banner. `info` uses the brand petrol blue. */
export function Alert({
  tone = "info",
  title,
  onDismiss,
  className,
  children,
  ...rest
}: AlertProps) {
  return (
    <div
      role="status"
      className={[styles.alert, styles[tone], className].filter(Boolean).join(" ")}
      {...rest}
    >
      <div className={styles.content}>
        {title && <span className={styles.title}>{title}</span>}
        {children && <span className={styles.body}>{children}</span>}
      </div>
      {onDismiss && (
        <button type="button" aria-label="Chiudi" className={styles.dismiss} onClick={onDismiss}>
          ×
        </button>
      )}
    </div>
  );
}
