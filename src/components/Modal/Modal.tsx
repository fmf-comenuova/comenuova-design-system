import { useEffect } from "react";
import type { ReactNode } from "react";
import { Button } from "../Button/Button";
import styles from "./Modal.module.css";

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: ReactNode;
  children?: ReactNode;
  /** Footer actions; defaults to a single "chiudi" button. */
  footer?: ReactNode;
}

/** Centered dialog with a backdrop. Closes on Escape and backdrop click. */
export function Modal({ open, onClose, title, children, footer }: ModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className={styles.backdrop} onClick={onClose}>
      <div
        className={styles.dialog}
        role="dialog"
        aria-modal="true"
        aria-label={typeof title === "string" ? title : undefined}
        onClick={(e) => e.stopPropagation()}
      >
        {title && (
          <div className={styles.header}>
            <span className={styles.title}>{title}</span>
            <button type="button" aria-label="Chiudi" className={styles.close} onClick={onClose}>
              ×
            </button>
          </div>
        )}
        <div className={styles.body}>{children}</div>
        <div className={styles.footer}>
          {footer ?? (
            <Button size="sm" onClick={onClose}>
              chiudi
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
