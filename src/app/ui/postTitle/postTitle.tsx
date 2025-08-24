import styles from "@/app/ui/postTitle/postTitle.module.css";

export const PostTitle = ({
  title,
  subtitle,
  slug,
}: {
  title: string;
  subtitle: string;
  slug: string;
}) => {
  return (
    <div>
      <a href={`/article/${slug}`}>
        <h2 className={styles.title}>{title}</h2>
      </a>
      <p className={styles.subtitle}>{subtitle}</p>
    </div>
  );
};
