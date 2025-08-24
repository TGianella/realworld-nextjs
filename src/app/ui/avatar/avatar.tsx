import styles from "@/app/ui/avatar/avatar.module.css";

export const Avatar = ({ profileId }: { profileId: string }) => {
  return (
    <a href={`/profile/${profileId}`}>
      <img className={styles.avatar} src="/smiley-cyrus.png" />
    </a>
  );
};
