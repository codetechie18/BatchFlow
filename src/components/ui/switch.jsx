import { useId } from "react";

export function Switch({ defaultChecked = false, className = "", ...props }) {
  const id = useId();

  return (
    <label className={["relative inline-flex cursor-pointer items-center", className].filter(Boolean).join(" ")}>
      <input id={id} type="checkbox" defaultChecked={defaultChecked} className="peer sr-only" {...props} />
      <span className="h-6 w-11 rounded-full bg-muted transition-colors peer-checked:bg-primary" />
      <span className="pointer-events-none absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform peer-checked:translate-x-5" />
    </label>
  );
}
