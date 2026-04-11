function cx(...classes) {
  return classes.filter(Boolean).join(" ");
}

export function Input({ className = "", ...props }) {
  return (
    <input
      className={cx(
        "flex h-10 w-full rounded-xl border border-input bg-background px-3 py-2 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:ring-2 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    />
  );
}
