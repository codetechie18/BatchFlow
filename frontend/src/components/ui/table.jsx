function cx(...classes) {
  return classes.filter(Boolean).join(" ");
}

export function Table({ className = "", ...props }) {
  return (
    <div className="w-full overflow-auto">
      <table className={cx("w-full caption-bottom text-sm", className)} {...props} />
    </div>
  );
}

export function TableHeader(props) {
  return <thead className="[&_tr]:border-b" {...props} />;
}

export function TableBody(props) {
  return <tbody className="[&_tr:last-child]:border-0" {...props} />;
}

export function TableRow({ className = "", ...props }) {
  return (
    <tr
      className={cx(
        "border-b border-border transition-colors",
        className
      )}
      {...props}
    />
  );
}

export function TableHead({ className = "", ...props }) {
  return (
    <th
      className={cx(
        "h-12 px-4 text-left align-middle font-medium text-muted-foreground",
        className
      )}
      {...props}
    />
  );
}

export function TableCell({ className = "", ...props }) {
  return <td className={cx("p-4 align-middle", className)} {...props} />;
}
