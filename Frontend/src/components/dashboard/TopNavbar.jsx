import { useState, useRef, useEffect } from "react";
import {
  Search, Bell, GraduationCap, User, Settings, LogOut,
  ChevronDown, Building2,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { useCoaching } from "@/context/CoachingContext";
import { useNavigate } from "react-router-dom";

export function TopNavbar() {
  const { profile } = useCoaching();
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown on outside click
  useEffect(() => {
    function onOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", onOutside);
    return () => document.removeEventListener("mousedown", onOutside);
  }, []);

  const displayName = profile.name || "ClassMate";
  const initials = profile.name
    ? profile.name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase()
    : "CM";

  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b border-border bg-card px-6">
      {/* Left: sidebar trigger + search */}
      <div className="flex items-center gap-4">
        <SidebarTrigger className="text-muted-foreground" />
        <div className="relative hidden w-72 md:block">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search students, courses..."
            className="h-9 border-0 bg-secondary pl-9"
          />
        </div>
      </div>

      {/* Right: notification bell + coaching profile section */}
      <div className="flex items-center gap-3">
        {/* Bell */}
        <button className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground">
          <Bell className="h-5 w-5" />
        </button>

        {/* Coaching profile pill w/ dropdown */}
        <div ref={dropdownRef} className="relative">
          <button
            id="navbar-coaching-btn"
            onClick={() => setDropdownOpen((p) => !p)}
            className="flex items-center gap-2 rounded-xl border border-border bg-secondary/60 px-3 py-1.5 transition-all hover:bg-secondary hover:border-primary/30 group"
            aria-expanded={dropdownOpen}
          >
            {/* Logo / avatar */}
            {profile.logo ? (
              <img
                src={profile.logo}
                alt="logo"
                className="h-7 w-7 rounded-lg object-cover ring-1 ring-primary/20"
              />
            ) : (
              <Avatar className="h-7 w-7">
                <AvatarFallback className="rounded-lg bg-primary text-xs font-bold text-primary-foreground">
                  {initials}
                </AvatarFallback>
              </Avatar>
            )}

            {/* Name */}
            <span className="hidden max-w-[140px] truncate text-sm font-semibold text-foreground md:block transition-colors group-hover:text-primary">
              {displayName}
            </span>

            <ChevronDown
              className={`h-3.5 w-3.5 text-muted-foreground transition-transform duration-200 ${dropdownOpen ? "rotate-180" : ""}`}
            />
          </button>

          {/* Dropdown */}
          {dropdownOpen && (
            <div
              className="absolute right-0 top-[calc(100%+8px)] z-50 w-52 rounded-xl border border-border bg-card shadow-xl overflow-hidden"
              style={{ animation: "dropIn 0.15s ease-out" }}
            >
              {/* Profile info header */}
              {profile.name && (
                <div className="flex items-center gap-2.5 px-4 py-3 border-b border-border bg-secondary/40">
                  {profile.logo ? (
                    <img
                      src={profile.logo}
                      alt="logo"
                      className="h-8 w-8 rounded-lg object-cover shrink-0"
                    />
                  ) : (
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary text-xs font-bold text-primary-foreground">
                      {initials}
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-foreground">{profile.name}</p>
                    <p className="truncate text-xs text-muted-foreground">{profile.owner || "Admin"}</p>
                  </div>
                </div>
              )}

              <ul className="py-1">
                <DropdownItem
                  icon={Building2}
                  label="View Profile"
                  id="dd-view-profile"
                  onClick={() => { navigate("/coaching-profile"); setDropdownOpen(false); }}
                />
                <DropdownItem
                  icon={Settings}
                  label="Settings"
                  id="dd-settings"
                  onClick={() => { navigate("/settings"); setDropdownOpen(false); }}
                />
                <li className="my-1 border-t border-border" />
                <DropdownItem
                  icon={LogOut}
                  label="Logout"
                  id="dd-logout"
                  danger
                  onClick={() => setDropdownOpen(false)}
                />
              </ul>
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes dropIn {
          from { opacity: 0; transform: translateY(-6px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0)    scale(1);    }
        }
      `}</style>
    </header>
  );
}

function DropdownItem({ icon: Icon, label, id, onClick, danger }) {
  return (
    <li>
      <button
        id={id}
        onClick={onClick}
        className={`flex w-full items-center gap-2.5 px-4 py-2 text-sm transition-colors ${
          danger
            ? "text-destructive hover:bg-destructive/10"
            : "text-foreground hover:bg-secondary"
        }`}
      >
        <Icon className="h-4 w-4 shrink-0" />
        {label}
      </button>
    </li>
  );
}
