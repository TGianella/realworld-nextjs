import styles from "./page.module.css";
import { Hero } from "@/app/ui/hero/hero";
import { PostSummary } from "@/app/ui/postSummary/postSummary";

export default function Home() {
  return (
    <div className={styles.page}>
      <Hero />
      <PostSummary
        post={{
          author: "toto",
          date: "January 14, 1765",
          tags: ["react", "angular", "vue"],
          title: "How to Learn JavaScript Efficiently",
          subtitle:
            "A comprehensive guide to mastering JavaScript from beginner to advanced level",
          slug: "how-to-learn-javascript-efficiently",
        }}
      />
    </div>
  );
}
