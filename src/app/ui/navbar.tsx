import Link from "next/link";
import { titilliumWeb } from "@/app/ui/fonts";
import clsx from "clsx";

import styles from "@/app/ui/navbar.module.css";

export const Navbar = () => {
  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        <Link className={clsx(titilliumWeb.className, styles.logo)} href="/">
          conduit
        </Link>
        <div className={styles.navGroup}>
          <Link href="/">Home</Link>
          <Link href="/login">Sign in</Link>
          <Link href="/register">Sign up</Link>
        </div>
      </nav>
    </header>
  );
};
