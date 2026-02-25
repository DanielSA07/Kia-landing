"use client";
import styles from "./TermsModal.module.css";

interface ModalProps {
  title: string;
  children: React.ReactNode;
  onClose: () => void;
}

export default function TermsModal({ title, children, onClose }: ModalProps) {
  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <h2 className={styles.title}>{title}</h2>
        <div className={styles.body}>
          {children}
        </div>
        <button className={styles.closeBtn} onClick={onClose}>Entendido</button>
      </div>
    </div>
  );
}