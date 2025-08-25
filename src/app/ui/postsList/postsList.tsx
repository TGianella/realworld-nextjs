import { Post, PostSummary } from "@/app/ui/postSummary/postSummary";
import styles from "@/app/ui/postsList/postsList.module.css";

export const PostsList = async () => {
  const response = await fetch("https://api.realworld.show/api/articles");
  const { articles } = await response.json();

  return (
    <ul className={styles.postsList}>
      {articles.map((post: Post) => (
        <li key={post.slug}>
          <PostSummary post={post} />
        </li>
      ))}
    </ul>
  );
};
