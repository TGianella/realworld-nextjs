import { Logo } from "@/app/ui/logo/logo";
import styles from "@/app/ui/footer/footer.module.css";

export const Footer = () => {
  return (
    <footer className={styles.footer}>
      <Logo />
      <span>
        © 2025. An interactive learning project from
        <a href="https://github.com/gothinkster/realworld">
          RealWorld OSS Project
        </a>
        . Code licensed under MIT.
      </span>
    </footer>
  );
};
