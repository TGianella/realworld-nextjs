import { PostMetadata } from "@/app/ui/postMetadata/postMetadata";
import { LikeButton } from "@/app/ui/likeButton/likeButton";
import { PostTitle } from "@/app/ui/postTitle/postTitle";
import { PostTags } from "@/app/ui/postTags/postTags";

import styles from "@/app/ui/postSummary/postSummary.module.css";

type Post = {
  author: string;
  date: string;
  title: string;
  subtitle: string;
  tags: string[];
  slug: string;
};

export const PostSummary = ({ post }: { post: Post }) => {
  const { author, date, title, subtitle, slug, tags } = post;

  return (
    <article className={styles.postSummary}>
      <div className={styles.postSummaryRow}>
        <PostMetadata authorName={author} date={date} />
        <LikeButton>10</LikeButton>
      </div>
      <PostTitle title={title} subtitle={subtitle} slug={slug} />
      <div className={styles.postSummaryRow}>
        <a className={styles.readMore} href={`/article/${slug}`}>
          Read more...
        </a>
        <PostTags tags={tags} />
      </div>
    </article>
  );
};
