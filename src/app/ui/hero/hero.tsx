import { Logo } from "@/app/ui/logo/logo";
import styles from "@/app/ui/hero/hero.module.css";

export const Hero = () => {
  return (
    <div className={styles.hero}>
      <Logo className={styles.title} />
      <p>A place to share your NextJS knowledge</p>
    </div>
  );
};
