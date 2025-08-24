import { PropsWithChildren } from "react";
import styles from "@/app/ui/likeButton/likeButton.module.css";

export const LikeButton = ({ children }: PropsWithChildren) => {
  return (
    <button className={styles.likeButton}>
      <span className="material-symbols-outlined" style={{ fontSize: "16px" }}>
        favorite
      </span>{" "}
      {children}
    </button>
  );
};
