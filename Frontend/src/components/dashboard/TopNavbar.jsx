import { Search, Bell, Plus } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Badge } from "@/components/ui/badge";

export function TopNavbar() {
  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b border-border bg-card px-6">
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
      <div className="flex items-center gap-3">
        <Button size="sm" className="hidden gap-1.5 sm:flex">
          <Plus className="h-4 w-4" />
          Add Student
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="relative text-muted-foreground"
        >
          <Bell className="h-5 w-5" />
          <Badge className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center p-0 text-[10px]">
            3
          </Badge>
        </Button>
        <div className="flex items-center gap-2 border-l border-border pl-2">
          <Avatar className="h-8 w-8">
            <AvatarFallback className="bg-primary text-sm font-medium text-primary-foreground">
              JD
            </AvatarFallback>
          </Avatar>
          <div className="hidden md:block">
            <p className="text-sm font-medium leading-none text-foreground">
              John Doe
            </p>
            <p className="text-xs text-muted-foreground">Admin</p>
          </div>
        </div>
      </div>
    </header>
  );
}
