"use client";

import {
  LayoutDashboard,
  Smartphone,
  CalendarDays,
  Users,
  Building2,
  Settings,
} from "lucide-react";
import { useApp } from "@/lib/store";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { DashboardScreen } from "@/components/dashboard/dashboard-screen";
import { MiniPageSection } from "@/components/mini-page/mini-page-section";
import { MeetingsSection } from "@/components/meetings/meetings-section";
import { ContactsSection } from "@/components/contacts/contacts-section";
import { PropertiesSection } from "@/components/properties/properties-section";
import { SettingsSection } from "@/components/settings/settings-section";

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", screen: "dashboard" as const },
  { icon: Smartphone, label: "Mini-Page", screen: "mini-page" as const },
  { icon: CalendarDays, label: "Meetings", screen: "meetings" as const },
  { icon: Users, label: "Contacts", screen: "contacts" as const },
  { icon: Building2, label: "Properties", screen: "properties" as const },
  { icon: Settings, label: "Settings", screen: "settings" as const },
];

export function AppShell() {
  const { screen, setScreen } = useApp();

  return (
    <div className="flex">
      {/* Sidebar */}
      <aside className="w-64 border-r bg-card h-screen fixed left-0 flex flex-col">
        {/* Logo */}
        <div className="p-6">
          <span className="font-semibold text-xl tracking-tight">Ciarem</span>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 space-y-1">
          {navItems.map((item) => {
            const isActive = screen === item.screen;
            return (
              <button
                key={item.screen}
                onClick={() => setScreen(item.screen)}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm w-full transition-colors ${
                  isActive
                    ? "bg-accent text-accent-foreground font-medium"
                    : "text-muted-foreground hover:bg-accent/50"
                }`}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* User Info */}
        <div className="p-4 border-t flex items-center gap-3">
          <Avatar className="h-8 w-8">
            <AvatarFallback className="text-xs">CM</AvatarFallback>
          </Avatar>
          <div className="flex flex-col min-w-0">
            <span className="text-sm font-medium truncate">Carlos Mendez</span>
            <span className="text-xs text-muted-foreground truncate">
              carlos@mendezrealty.com
            </span>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="ml-64 p-8 min-h-screen bg-background flex-1">
        {screen === "dashboard" && <DashboardScreen />}
        {screen === "mini-page" && <MiniPageSection />}
        {screen === "meetings" && <MeetingsSection />}
        {screen === "contacts" && <ContactsSection />}
        {screen === "properties" && <PropertiesSection />}
        {screen === "settings" && <SettingsSection />}
      </main>
    </div>
  );
}
