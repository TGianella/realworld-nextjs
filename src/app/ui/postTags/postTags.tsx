import { Pill } from "@/app/ui/pill/pill";
import styles from "@/app/ui/postTags/postTags.module.css";

export const PostTags = ({ tags }: { tags: string[] }) => {
  return (
    <div className={styles.postTags}>
      {tags.map((tag: string) => (
        <Pill ghost key={tag}>
          {tag}
        </Pill>
      ))}
    </div>
  );
};
