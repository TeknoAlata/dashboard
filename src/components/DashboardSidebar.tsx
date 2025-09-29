import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  BarChart3,
  Bug,
  Search,
  Settings,
  FileText,
  Zap,
  Menu,
  X,
  LogOut,
  User,
  Brain,
  Shield,
  Database,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { toast } from "@/hooks/use-toast";
import logoImage from "@/assets/logo.svg";

interface NavigationItem {
  name: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
}

const navigationItems: NavigationItem[] = [
  { name: "Overview", href: "/dashboard", icon: BarChart3 },
  { name: "Bug Reports", href: "/dashboard/bugs", icon: Bug, badge: "12" },
  { name: "Analytics", href: "/dashboard/analytics", icon: BarChart3 },
  { name: "Root Cause", href: "/dashboard/root-cause", icon: Brain },
  { name: "Integrations", href: "/dashboard/integrations", icon: Zap },
  { name: "Reports", href: "/dashboard/reports", icon: FileText },
  { name: "Settings", href: "/dashboard/settings", icon: Settings },
];

interface DashboardSidebarProps {
  isOpen: boolean;
  onToggle: () => void;
  // optional controlled collapsed state (desktop)
  isCollapsed?: boolean;
  // optional callback when collapse toggles
  onCollapse?: () => void;
}

export default function DashboardSidebar({ isOpen, onToggle, isCollapsed: collapsedProp, onCollapse }: DashboardSidebarProps) {
  const { user, logout } = useAuth();
  const location = useLocation();
  // Support controlled or uncontrolled collapsed state. If parent provides isCollapsed, use it;
  // otherwise fall back to internal state.
  const [internalCollapsed, setInternalCollapsed] = useState(false);

  const isActive = (path: string) => {
    if (path === "/dashboard") {
      return location.pathname === "/dashboard";
    }
    return location.pathname.startsWith(path);
  };

  const handleLogout = () => {
    logout();
  };

  const handleNavigation = (section: string) => {
    const sectionDemos = {
      "Overview": "📊 Loading comprehensive dashboard with real-time metrics and AI insights",
      "Bug Reports": "🐛 Opening bug management system with advanced filtering and sorting",
      "Analytics": "📈 Launching analytics suite with predictive modeling and trends", 
      "Root Cause": "🔍 Initializing AI-powered root cause analysis with machine learning",
      "Integrations": "🔗 Managing third-party integrations and API connections",
      "Reports": "📄 Generating executive reports with custom templates and exports",
      "Settings": "⚙️ Accessing system configuration and user preferences"
    };

    toast({
      title: `${section} Section`,
      description: sectionDemos[section] || `Navigating to ${section} - Demo functionality`,
    });
  };

  const handleProfileAction = (action: string) => {
    const profileActions = {
      "Profile": "👤 Opening user profile management - Update personal information and preferences",
      "Logout": "🚪 Signing out securely - Session terminated and redirecting to login"
    };

    if (action === "Logout") {
      handleLogout();
      return;
    }

    toast({
      title: `${action} Demo`,
      description: profileActions[action] || `${action} functionality - Demo feature`,
    });
  };

  // Determine the collapsed state to use for rendering.
  // Use the prop if provided, otherwise use internal state.
  const collapsed = typeof collapsedProp === "boolean" ? collapsedProp : internalCollapsed;

  const toggleCollapsed = () => {
    if (typeof collapsedProp === "boolean") {
      onCollapse?.();
    } else {
      setInternalCollapsed((s) => !s);
    }
  };

  return (
    <>
      {/* Mobile Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 lg:hidden"
            onClick={onToggle}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.div
        initial={false}
        animate={{
          x: isOpen || window.innerWidth >= 1024 ? 0 : -320,
          width: collapsed ? 80 : 320,
        }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className={`fixed top-0 left-0 h-full bg-sidebar border-r border-sidebar-border z-50 flex flex-col ${
          collapsed ? "w-20" : "w-80"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-sidebar-border">
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center space-x-3"
            >
              <img src={logoImage} alt="TeknoAlata" className="w-30 h-10" />
              
            </motion.div>
          )}
          
          <div className="flex items-center space-x-2">
            {/* Collapse Toggle - Desktop */}
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleCollapsed}
              className="hidden lg:flex text-sidebar-foreground hover:bg-sidebar-accent"
            >
              {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            </Button>

            {/* Close Button - Mobile */}
            <Button
              variant="ghost"
              size="icon"
              onClick={onToggle}
              className="lg:hidden text-sidebar-foreground hover:bg-sidebar-accent"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto py-4">
          <nav className="space-y-1 px-3">
            {navigationItems.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={() => {
                    // Show demo toast for navigation
                    handleNavigation(item.name);
                    // Close mobile sidebar if open and on small screens
                    try {
                      if (isOpen && window.innerWidth < 1024) {
                        onToggle();
                      }
                    } catch (e) {
                      // ignore in SSR or test environments
                    }
                  }}
                >
                  <motion.div
                    whileHover={{ x: 4 }}
                    whileTap={{ scale: 0.98 }}
                    className={`flex items-center px-3 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                      active
                        ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-lg neon-glow"
                        : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                    }`}
                  >
                    <item.icon className={`w-5 h-5 ${collapsed ? "" : "mr-3"} flex-shrink-0`} />
                    {!collapsed && (
                      <span className="truncate">{item.name}</span>
                    )}
                    {!collapsed && item.badge && (
                      <span className="ml-auto bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full">
                        {item.badge}
                      </span>
                    )}
                  </motion.div>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* User Profile */}
        <div className="border-t border-sidebar-border p-4">
          <div className={`flex items-center ${collapsed ? "justify-center" : "space-x-3"}`}>
            <Avatar className="w-10 h-10">
              <AvatarFallback className="bg-primary text-primary-foreground font-semibold">
                {user?.name?.charAt(0) || "U"}
              </AvatarFallback>
            </Avatar>
            
            {!collapsed && (
              <div className="flex-1 min-w-0">
                <p className="text-sidebar-foreground font-medium text-sm truncate">
                  {user?.name || "User"}
                </p>
                <p className="text-sidebar-foreground/60 text-xs truncate">
                  {user?.email || "user@example.com"}
                </p>
              </div>
            )}
          </div>
          
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mt-3 flex space-x-2"
            >
              <Button
                variant="ghost"
                size="sm" 
                onClick={() => handleProfileAction("Profile")}
                className="flex-1 text-sidebar-foreground hover:bg-sidebar-accent"
              >
                <User className="w-4 h-4 mr-2" />
                Profile
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleProfileAction("Logout")}
                className="flex-1 text-sidebar-foreground hover:bg-sidebar-accent"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </motion.div>
          )}
        </div>
      </motion.div>
    </>
  );
}