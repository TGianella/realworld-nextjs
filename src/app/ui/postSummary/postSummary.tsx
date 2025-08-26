import { PostMetadata } from "@/app/ui/postMetadata/postMetadata";
import { LikeButton } from "@/app/ui/likeButton/likeButton";
import { PostTitle } from "@/app/ui/postTitle/postTitle";
import { PostTags } from "@/app/ui/postTags/postTags";

import styles from "@/app/ui/postSummary/postSummary.module.css";

export type Post = {
  author: {
    username: string;
  };
  createdAt: string;
  title: string;
  description: string;
  tagList: string[];
  slug: string;
  favoritesCount: number;
};

export const PostSummary = ({ post }: { post: Post }) => {
  const {
    author,
    createdAt,
    title,
    description,
    slug,
    tagList,
    favoritesCount,
  } = post;
  const date = new Date(createdAt);

  console.log("### postSummary.tsx:20 - PostSummary -", { post, tagList });

  return (
    <article className={styles.postSummary}>
      <div className={styles.postSummaryRow}>
        <PostMetadata
          authorName={author.username}
          date={date.toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        />
        <LikeButton>{favoritesCount}</LikeButton>
      </div>
      <PostTitle title={title} subtitle={description} slug={slug} />
      <div className={styles.postSummaryRow}>
        <a className={styles.readMore} href={`/article/${slug}`}>
          Read more...
        </a>
        <PostTags tags={tagList} />
      </div>
    </article>
  );
};
