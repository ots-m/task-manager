import type { ReactNode } from "react";
import styles from "./Modal.module.scss";

interface Props {
  title: string;
  onClose: () => void;
  children: ReactNode;
}

export function Modal({ title, onClose, children }: Props) {
  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <h2 className={styles.heading}>{title}</h2>
        {children}
      </div>
    </div>
  );
}
