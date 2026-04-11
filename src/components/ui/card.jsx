function cx(...classes) {
  return classes.filter(Boolean).join(" ");
}

export function Card({ className = "", ...props }) {
  return (
    <div
      className={cx(
        "rounded-2xl border border-border bg-card text-card-foreground",
        className
      )}
      {...props}
    />
  );
}

export function CardHeader({ className = "", ...props }) {
  return <div className={cx("flex flex-col space-y-1.5 p-6", className)} {...props} />;
}

export function CardTitle({ className = "", ...props }) {
  return <h3 className={cx("font-semibold leading-none tracking-tight", className)} {...props} />;
}

export function CardContent({ className = "", ...props }) {
  return <div className={cx("p-6 pt-0", className)} {...props} />;
}
