function cx(...classes) {
  return classes.filter(Boolean).join(" ");
}

export function Avatar({ className = "", ...props }) {
  return (
    <div
      className={cx(
        "relative flex shrink-0 overflow-hidden rounded-full",
        className
      )}
      {...props}
    />
  );
}

export function AvatarFallback({ className = "", ...props }) {
  return (
    <div
      className={cx(
        "flex h-full w-full items-center justify-center rounded-full bg-muted",
        className
      )}
      {...props}
    />
  );
}
