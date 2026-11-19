import type { ReactNode } from "react";
import styles from "./devices.module.css";

type Props = {
  children: ReactNode;
  variant?: "modern" | "retro";
  /** Small text printed on the retro bezel, e.g. "PLAYER 1" */
  bezelLabel?: string;
  className?: string;
};

/**
 * Pure-CSS smartphone. Supplies frame, bezel, rounded corners,
 * camera island, side buttons, shadow and screen clipping.
 * Put an <img> (or <MediaSlot>) inside — it fills the screen.
 */
export default function PhoneMockup({ children, variant = "modern", bezelLabel = "Player 1", className = "" }: Props) {
  if (variant === "retro") {
    return (
      <div className={`${styles.device} ${className}`}>
        <div className={styles.retro}>
          <div className={styles.retroTop}>
            <span className={styles.retroLed} />
            <span className={styles.retroGrille} />
          </div>
          <div className={styles.retroScreen}>
            {children}
            <span className={styles.scanlines} aria-hidden />
          </div>
          <div className={styles.retroBottom}>{bezelLabel}</div>
        </div>
      </div>
    );
  }

  return (
    <div className={`${styles.device} ${className}`}>
      <div className={styles.phone}>
        <span className={styles.btnAction} aria-hidden />
        <span className={styles.btnVolUp} aria-hidden />
        <span className={styles.btnVolDown} aria-hidden />
        <span className={styles.btnPower} aria-hidden />
        <div className={styles.screen}>
          {children}
          <span className={styles.island} aria-hidden>
            <span className={styles.lens} />
          </span>
          <span className={styles.glare} aria-hidden />
        </div>
      </div>
    </div>
  );
}
