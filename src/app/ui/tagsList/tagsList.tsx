import { Pill } from "@/app/ui/pill/pill";
import styles from "@/app/ui/tagsList/postsList.module.css";

export const TagsList = async () => {
  const response = await fetch("https://api.realworld.show/api/tags");
  const { tags } = await response.json();

  return (
    <div className={styles.tagsList}>
      <p>Popular tags</p>
      {tags.map((tag: string) => (
        <Pill key={tag}>{tag}</Pill>
      ))}
    </div>
  );
};
