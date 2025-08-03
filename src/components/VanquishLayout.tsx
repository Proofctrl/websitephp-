import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { VanquishSidebar } from "./VanquishSidebar";
import { Menu } from "lucide-react";

interface VanquishLayoutProps {
  children: React.ReactNode;
}

export function VanquishLayout({ children }: VanquishLayoutProps) {
  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-vanquish-dark">
        <VanquishSidebar />
        
        <div className="flex-1 flex flex-col">
          {/* Top Header */}
          <header className="h-14 flex items-center justify-between px-6 border-b border-vanquish-border bg-vanquish-panel">
            <SidebarTrigger className="text-vanquish-text-muted hover:text-foreground">
              <Menu className="h-5 w-5" />
            </SidebarTrigger>
            
            <div className="flex items-center gap-4">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <span className="text-primary-foreground text-sm font-medium">A</span>
              </div>
            </div>
          </header>

          {/* Main Content */}
          <main className="flex-1 p-6 bg-vanquish-dark">
            {children}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}