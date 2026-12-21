
"use client";

import Link from "next/link";
import styles from "./admin.module.css";

export default function BackToDashboard() {
  return (
    <Link href="/admin" className={styles.backButton}>
      <span aria-hidden="true">←</span>
      Voltar ao painel
    </Link>
  );
}
