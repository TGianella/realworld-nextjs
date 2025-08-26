import styles from "./page.module.css";
import { Hero } from "@/app/ui/hero/hero";
import { PostsList } from "@/app/ui/postsList/postsList";
import { TagsList } from "@/app/ui/tagsList/tagsList";

export default function Home() {
  return (
    <div className={styles.page}>
      <Hero />
      <main className={styles.homePage}>
        <PostsList />
        <TagsList />
      </main>
    </div>
  );
}
