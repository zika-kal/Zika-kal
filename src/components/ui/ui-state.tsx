import { useId, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import styles from "./ui-state.module.css";

type FeedbackKind =
  | "loading"
  | "empty"
  | "error"
  | "success"
  | "permissionDenied"
  | "comingSoon"
  | "blocked";

type FeedbackStateProps = {
  title?: ReactNode;
  description?: ReactNode;
  className?: string;
};

const messageKeys = {
  loading: { title: "loading.title", description: "loading.description" },
  empty: { title: "empty.title", description: "empty.description" },
  error: { title: "error.title", description: "error.description" },
  success: { title: "success.title", description: "success.description" },
  permissionDenied: {
    title: "permissionDenied.title",
    description: "permissionDenied.description",
  },
  comingSoon: {
    title: "comingSoon.title",
    description: "comingSoon.description",
  },
  blocked: { title: "blocked.title", description: "blocked.description" },
} satisfies Record<FeedbackKind, { title: string; description: string }>;

function FeedbackState({
  kind,
  title,
  description,
  className,
}: FeedbackStateProps & { kind: FeedbackKind }) {
  const t = useTranslations("UIStates");
  const id = useId();
  const copy = messageKeys[kind];
  const resolvedDescription =
    description === undefined ? t(copy.description) : description;
  const classNames = [styles.state, styles[kind], className]
    .filter(Boolean)
    .join(" ");

  return (
    <section
      className={classNames}
      data-state={kind}
      role={kind === "error" ? "alert" : "status"}
      aria-live={kind === "error" ? "assertive" : "polite"}
      aria-atomic="true"
      aria-busy={kind === "loading" ? true : undefined}
      aria-labelledby={`${id}-title`}
      aria-describedby={
        resolvedDescription === null ? undefined : `${id}-description`
      }
    >
      {kind === "loading" && (
        <span className={styles.spinner} aria-hidden="true" />
      )}
      <div className={styles.content}>
        <h2 id={`${id}-title`} className={styles.title}>
          {title ?? t(copy.title)}
        </h2>
        {resolvedDescription !== null && (
          <p id={`${id}-description`} className={styles.description}>
            {resolvedDescription}
          </p>
        )}
      </div>
    </section>
  );
}

export function LoadingState(props: FeedbackStateProps) {
  return <FeedbackState kind="loading" {...props} />;
}

export function EmptyState(props: FeedbackStateProps) {
  return <FeedbackState kind="empty" {...props} />;
}

export function ErrorState(props: FeedbackStateProps) {
  return <FeedbackState kind="error" {...props} />;
}

export function SuccessState(props: FeedbackStateProps) {
  return <FeedbackState kind="success" {...props} />;
}

export function PermissionDeniedState(props: FeedbackStateProps) {
  return <FeedbackState kind="permissionDenied" {...props} />;
}

export function ComingSoonState(props: FeedbackStateProps) {
  return <FeedbackState kind="comingSoon" {...props} />;
}

export function BlockedState(props: FeedbackStateProps) {
  return <FeedbackState kind="blocked" {...props} />;
}

type DisabledStateProps = {
  children: ReactNode;
  description?: ReactNode;
  className?: string;
};

export function DisabledState({
  children,
  description,
  className,
}: DisabledStateProps) {
  const t = useTranslations("UIStates");
  const id = useId();

  return (
    <fieldset
      className={[styles.disabled, className].filter(Boolean).join(" ")}
      disabled
      aria-labelledby={`${id}-title`}
      aria-describedby={`${id}-description`}
    >
      <legend id={`${id}-title`} className={styles.disabledTitle}>
        {t("disabled.title")}
      </legend>
      {children}
      <p id={`${id}-description`} className={styles.description}>
        {description ?? t("disabled.description")}
      </p>
    </fieldset>
  );
}
