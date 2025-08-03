import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import {
  LayoutDashboard,
  CreditCard,
  User,
  HelpCircle,
  Ticket,
  Settings,
  Code,
  Users,
  Menu
} from "lucide-react";

const menuItems = [
  { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
  { title: "Subscription", url: "/subscription", icon: CreditCard },
  { title: "Profile", url: "/profile", icon: User },
  { title: "FAQ", url: "/faq", icon: HelpCircle },
  { title: "Ticket", url: "/ticket", icon: Ticket },
  { title: "Manage Tickets", url: "/manage-tickets", icon: Settings },
  { title: "Configuration", url: "/configuration", icon: Settings },
  { title: "Codemanagement", url: "/codemanagement", icon: Code },
  { title: "Usermanagement", url: "/usermanagement", icon: Users },
];

export function VanquishSidebar() {
  const { state } = useSidebar();
  const location = useLocation();
  const currentPath = location.pathname;
  
  const collapsed = state === "collapsed";

  const isActive = (path: string) => currentPath === path;
  const getNavCls = ({ isActive }: { isActive: boolean }) =>
    isActive 
      ? "bg-vanquish-accent text-primary font-medium" 
      : "text-vanquish-text-muted hover:bg-vanquish-accent/50 hover:text-foreground transition-colors";

  return (
    <Sidebar className={`${collapsed ? "w-16" : "w-64"} border-r border-vanquish-border bg-vanquish-dark`}>
      <SidebarContent className="bg-vanquish-dark">
        {/* Header */}
        <div className="p-4 border-b border-vanquish-border">
          <div className="flex items-center gap-3">
            {!collapsed && (
              <h1 className="text-xl font-bold text-foreground">Celestial</h1>
            )}
          </div>
        </div>

        <SidebarGroup className="flex-1 px-3 py-4">
          <SidebarGroupContent>
            <SidebarMenu className="space-y-1">
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild className="w-full">
                    <NavLink 
                      to={item.url} 
                      end 
                      className={({ isActive }) => `
                        flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors
                        ${getNavCls({ isActive })}
                      `}
                    >
                      <item.icon className="h-5 w-5 flex-shrink-0" />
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