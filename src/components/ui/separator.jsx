export function Separator({ className = "", ...props }) {
  return <div className={["h-px w-full bg-border", className].filter(Boolean).join(" ")} {...props} />;
}
