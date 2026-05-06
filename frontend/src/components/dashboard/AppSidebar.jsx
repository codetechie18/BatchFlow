import {
  LayoutDashboard,
  Users,
  CalendarCheck,
  DollarSign,
  FileText,
  Megaphone,
  BarChart3,
  Settings,
  GraduationCap,
  Layers,
  Building2,
  UserPlus,
} from "lucide-react";

import { NavLink } from "@/components/NavLink";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  useSidebar,
} from "@/components/ui/sidebar";

const menuItems = [
  { title: "Dashboard",        url: "/",                 icon: LayoutDashboard },
  { title: "User Management",  url: "/users",            icon: UserPlus },
  { title: "Students",         url: "/students",         icon: Users },
  { title: "Batches",          url: "/batches",          icon: Layers },
  { title: "Attendance",       url: "/attendance",       icon: CalendarCheck },
  { title: "Fees",             url: "/fees",             icon: DollarSign },
  { title: "Exams",            url: "/exams",            icon: FileText },
  { title: "Announcements",    url: "/announcements",    icon: Megaphone },
  { title: "Analytics",        url: "/analytics",        icon: BarChart3 },
  { title: "Coaching Profile", url: "/coaching-profile", icon: Building2 },
  { title: "Settings",         url: "/settings",         icon: Settings },
];

export function AppSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="p-4 border-b border-sidebar-border">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <GraduationCap className="w-5 h-5 text-primary-foreground" />
          </div>
          {!collapsed && (
            <span className="text-lg font-bold text-foreground tracking-tight">
              ClassMate
            </span>
          )}
        </div>
      </SidebarHeader>

      <SidebarContent className="pt-2">
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink
                      to={item.url}
                      end={item.url === "/"}
                      className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors"
                      activeClassName="bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                    >
                      <item.icon className="w-5 h-5 shrink-0" />
                      {!collapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}