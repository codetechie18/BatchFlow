import { NavLink as RouterNavLink } from "react-router-dom";

export function NavLink({ className = "", activeClassName = "", ...props }) {
  return (
    <RouterNavLink
      {...props}
      className={({ isActive }) =>
        [className, isActive ? activeClassName : ""].filter(Boolean).join(" ")
      }
    />
  );
}
