import styles from "@/app/ui/pill/pill.module.css";
import clsx from "clsx";
import { PropsWithChildren } from "react";

export const Pill = ({
  children,
  ghost = false,
}: PropsWithChildren<{
  ghost?: boolean;
}>) => {
  return (
    <span className={clsx(styles.pill, { [styles.isGhost]: ghost })}>
      {children}
    </span>
  );
};
