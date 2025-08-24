import { Avatar } from "@/app/ui/avatar/avatar";
import styles from "@/app/ui/postMetadata/postMetadata.module.css";

export const PostMetadata = ({
  authorName,
  date,
}: {
  authorName: string;
  date: string;
}) => {
  return (
    <div className={styles.postMetadata}>
      <Avatar profileId={authorName} />
      <a className={styles.author} href={`/profile/${authorName}`}>
        {authorName}
      </a>
      <span className={styles.date}>{date}</span>
    </div>
  );
};
