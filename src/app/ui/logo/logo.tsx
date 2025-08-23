import Link from "next/link";
import clsx from "clsx";
import { titilliumWeb } from "@/app/ui/fonts";
import styles from "@/app/ui/logo/logo.module.css";

export const Logo = ({ className }: { className?: string }) => {
  return (
    <Link
      className={clsx(titilliumWeb.className, styles.logo, className)}
      href="/public"
    >
      conduit
    </Link>
  );
};
