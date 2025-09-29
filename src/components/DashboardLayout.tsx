import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import { Menu, Bell, Search } from "lucide-react";
import DashboardSidebar from "./DashboardSidebar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { toast } from "@/hooks/use-toast";

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [notifications, setNotifications] = useState(() => [
    { id: "n1", title: "New critical bug reported", time: "2m", read: false, description: "A new critical bug was reported in payments service." },
    { id: "n2", title: "AI analysis finished", time: "1h", read: false, description: "AI root cause analysis completed for recent batch." },
    { id: "n3", title: "Integration connected", time: "1d", read: true, description: "GitHub integration successfully connected." },
  ]);
  // layout controls header/sidebar; no per-page back button shown here

  return (
    <div className="min-h-screen bg-background flex overflow-x-hidden">
      <DashboardSidebar isOpen={sidebarOpen} onToggle={() => setSidebarOpen((s) => !s)} isCollapsed={isCollapsed} onCollapse={() => setIsCollapsed((s) => !s)} />

      <div className={`flex-1 transition-all duration-300 ${isCollapsed ? 'lg:ml-20' : 'lg:ml-80'} overflow-x-hidden`}>
        <header className="sticky top-0 z-30 bg-background/80 backdrop-blur-md border-b border-border">
          <div className="flex items-center justify-between px-6 py-4">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="icon" onClick={() => setSidebarOpen((s) => !s)} className="lg:hidden">
                <Menu className="w-5 h-5" />
              </Button>

              <div className="flex flex-col">
                <h1 className="text-2xl font-heading font-bold text-foreground">AI Bug Triage Dashboard</h1>
                <p className="text-sm text-muted-foreground">Real-time insights and intelligent bug analysis</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input type="text" placeholder="Search bugs, reports..." className="pl-10 w-full max-w-xs lg:w-64 bg-input/50 border-border/50 focus:border-primary/50" />
              </div>

              {/* Notifications Dropdown (demo functionality) */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="relative">
                    <Bell className="w-5 h-5" />
                    {notifications.filter((n) => !n.read).length > 0 && (
                      <span className="absolute -top-1 -right-1 min-w-[18px] h-4 bg-destructive rounded-full text-xs flex items-center justify-center text-white px-1">
                        {notifications.filter((n) => !n.read).length}
                      </span>
                    )}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-auto max-w-xs sm:max-w-sm">
                  <DropdownMenuLabel>Notifications</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  {notifications.length === 0 && (
                    <div className="p-3 text-sm text-muted-foreground">No notifications</div>
                  )}
                  {notifications.map((n) => (
                    <DropdownMenuItem
                      key={n.id}
                      onClick={() => {
                        // mark read and show a demo toast
                        setNotifications((prev) => prev.map((p) => (p.id === n.id ? { ...p, read: true } : p)));
                        toast({ title: n.title, description: n.description });
                      }}
                      className={`flex flex-col items-start gap-1 ${n.read ? "opacity-60" : ""}`}
                    >
                      <span className="font-medium text-sm">{n.title}</span>
                      <span className="text-xs text-muted-foreground">{n.time} ago</span>
                    </DropdownMenuItem>
                  ))}
                  {notifications.length > 0 && (
                    <>
                      <DropdownMenuSeparator />
                      <div className="flex items-center justify-between px-2 py-1">
                        <button
                          className="text-sm text-muted-foreground hover:text-foreground"
                          onClick={() => setNotifications((prev) => prev.map((p) => ({ ...p, read: true })))}
                        >
                          Mark all as read
                        </button>
                        <button
                          className="text-sm text-destructive hover:underline"
                          onClick={() => setNotifications([])}
                        >
                          Clear
                        </button>
                      </div>
                    </>
                  )}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </header>

        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
