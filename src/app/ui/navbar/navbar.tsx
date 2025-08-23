import Link from "next/link";

import styles from "@/app/ui/navbar/navbar.module.css";
import { Logo } from "@/app/ui/logo/logo";

export const Navbar = () => {
  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        <Logo />
        <div className={styles.navGroup}>
          <Link href="/public">Home</Link>
          <Link href="/login">Sign in</Link>
          <Link href="/register">Sign up</Link>
        </div>
      </nav>
    </header>
  );
};
