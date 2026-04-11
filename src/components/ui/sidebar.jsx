import { createContext, useContext, useMemo, useState } from "react";
import { PanelLeftClose, PanelLeftOpen } from "lucide-react";

const SidebarContext = createContext(null);

function cx(...classes) {
  return classes.filter(Boolean).join(" ");
}

export function SidebarProvider({ children }) {
  const [state, setState] = useState("expanded");

  const value = useMemo(
    () => ({
      state,
      toggleSidebar() {
        setState((current) =>
          current === "expanded" ? "collapsed" : "expanded"
        );
      },
    }),
    [state]
  );

  return <SidebarContext.Provider value={value}>{children}</SidebarContext.Provider>;
}

export function useSidebar() {
  const context = useContext(SidebarContext);

  if (!context) {
    throw new Error("useSidebar must be used within a SidebarProvider");
  }

  return context;
}

export function SidebarTrigger({ className = "", ...props }) {
  const { state, toggleSidebar } = useSidebar();
  const Icon = state === "collapsed" ? PanelLeftOpen : PanelLeftClose;

  return (
    <button
      type="button"
      onClick={toggleSidebar}
      className={cx("inline-flex h-9 w-9 items-center justify-center rounded-lg hover:bg-muted", className)}
      {...props}
    >
      <Icon className="h-4 w-4" />
    </button>
  );
}

export function Sidebar({ className = "", ...props }) {
  const { state } = useSidebar();

  return (
    <aside
      className={cx(
        "border-r border-sidebar-border bg-sidebar-background text-sidebar-foreground transition-all duration-200",
        state === "collapsed" ? "w-20" : "w-72",
        className
      )}
      {...props}
    />
  );
}

export function SidebarHeader({ className = "", ...props }) {
  return <div className={cx(className)} {...props} />;
}

export function SidebarContent({ className = "", ...props }) {
  return <div className={cx("flex flex-1 flex-col", className)} {...props} />;
}

export function SidebarGroup({ className = "", ...props }) {
  return <div className={cx("px-3 py-2", className)} {...props} />;
}

export function SidebarGroupContent({ className = "", ...props }) {
  return <div className={cx(className)} {...props} />;
}

export function SidebarMenu({ className = "", ...props }) {
  return <div className={cx("space-y-1", className)} {...props} />;
}

export function SidebarMenuItem({ className = "", ...props }) {
  return <div className={cx(className)} {...props} />;
}

export function SidebarMenuButton({ asChild = false, className = "", children, ...props }) {
  if (asChild && children) {
    return children;
  }

  return (
    <button
      type="button"
      className={cx("w-full", className)}
      {...props}
    >
      {children}
    </button>
  );
}
