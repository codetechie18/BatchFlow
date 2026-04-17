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
import { useAuth } from "@/context/AuthContext"; // 1. AuthContext import kiya

export function TopNavbar() {
  const { profile } = useCoaching();
  const { logout } = useAuth(); // 2. Logout function nikal liya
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

  // 3. Logout Handle karne ke liye function
  const handleLogout = () => {
    setDropdownOpen(false);
    logout(); // Ye localStorage clear karega aur state null kar dega
  };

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

      {/* Right: profile section */}
      <div className="flex items-center gap-3">
        <div ref={dropdownRef} className="relative">
          <button
            id="navbar-coaching-btn"
            onClick={() => setDropdownOpen((p) => !p)}
            className="flex items-center gap-2 rounded-xl border border-border bg-secondary/60 px-3 py-1.5 transition-all hover:bg-secondary hover:border-primary/30 group"
          >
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

            <span className="hidden max-w-[140px] truncate text-sm font-semibold text-foreground md:block transition-colors group-hover:text-primary">
              {displayName}
            </span>

            <ChevronDown
              className={`h-3.5 w-3.5 text-muted-foreground transition-transform duration-200 ${dropdownOpen ? "rotate-180" : ""}`}
            />
          </button>

          {dropdownOpen && (
            <div
              className="absolute right-0 top-[calc(100%+8px)] z-50 w-52 rounded-xl border border-border bg-card shadow-xl overflow-hidden"
              style={{ animation: "dropIn 0.15s ease-out" }}
            >
              {profile.name && (
                <div className="flex items-center gap-2.5 px-4 py-3 border-b border-border bg-secondary/40">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary text-xs font-bold text-primary-foreground">
                    {initials}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-foreground">{profile.name}</p>
                    <p className="truncate text-[10px] uppercase font-bold text-muted-foreground tracking-wider">Admin</p>
                  </div>
                </div>
              )}

              <ul className="py-1">
                <DropdownItem
                  icon={Building2}
                  label="View Profile"
                  onClick={() => { navigate("/coaching-profile"); setDropdownOpen(false); }}
                />
                <DropdownItem
                  icon={Settings}
                  label="Settings"
                  onClick={() => { navigate("/settings"); setDropdownOpen(false); }}
                />
                <li className="my-1 border-t border-border" />
                {/* 4. Yahan Logout Function call kiya */}
                <DropdownItem
                  icon={LogOut}
                  label="Sign Out"
                  danger
                  onClick={handleLogout}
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

function DropdownItem({ icon: Icon, label, onClick, danger }) {
  return (
    <li>
      <button
        onClick={onClick}
        className={`flex w-full items-center gap-2.5 px-4 py-2.5 text-sm transition-colors ${danger
            ? "text-red-500 hover:bg-red-50/10"
            : "text-foreground hover:bg-secondary"
          }`}
      >
        <Icon className="h-4 w-4 shrink-0" />
        <span className="font-medium">{label}</span>
      </button>
    </li>
  );
}