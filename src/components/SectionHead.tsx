import type { ReactNode } from "react";
import Reveal from "./Reveal";
import styles from "./SectionHead.module.css";

type Props = {
  code: string;
  title: ReactNode;
  children?: ReactNode;
  align?: "split" | "stack";
};

export default function SectionHead({ code, title, children, align = "split" }: Props) {
  return (
    <Reveal className={`${styles.head} ${align === "stack" ? styles.stack : ""}`}>
      <div>
        <p className="eyebrow">{code}</p>
        <h2 className={`display ${styles.title}`}>{title}</h2>
      </div>
      {children && <div className={styles.copy}>{children}</div>}
    </Reveal>
  );
}
