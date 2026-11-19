import type { ReactNode } from "react";
import styles from "./devices.module.css";

type Props = {
  children: ReactNode;
  url?: string;
  className?: string;
};

export default function BrowserMockup({ children, url = "", className = "" }: Props) {
  return (
    <div className={`${styles.browser} ${className}`}>
      <div className={styles.chrome}>
        <span className={styles.lights} aria-hidden>
          <i />
          <i />
          <i />
        </span>
        <span className={styles.url}>{url}</span>
        <span className={styles.chromeSpacer} />
      </div>
      <div className={styles.viewport}>{children}</div>
    </div>
  );
}
