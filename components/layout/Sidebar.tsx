"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useKairosStore } from "@/store/useKairosStore";
import {
  LayoutDashboard,
  Link2,
  Clock,
  BarChart2,
  ChevronLeft,
  ChevronRight,
  Bot,
  Power,
  Users,
  LogOut,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/conexiones", icon: Link2, label: "Conexiones" },
  { href: "/recordatorios", icon: Clock, label: "Recordatorios" },
  { href: "/meta-capi", icon: BarChart2, label: "Meta CAPI" },
];

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { aiEngineEnabled, crmEnabled, sidebarCollapsed, toggleAiEngine, toggleCrm, setSidebarCollapsed } =
    useKairosStore();

  const supabase = createClient();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/login");
  };

  return (
    <aside
      className={cn(
        "relative flex flex-col h-screen transition-all duration-300 ease-in-out flex-shrink-0",
        sidebarCollapsed ? "w-[72px]" : "w-[240px]"
      )}
      style={{
        background: "var(--bg-secondary)",
        borderRight: "1px solid var(--bg-border)",
      }}
    >
      {/* Collapse Button */}
      <button
        id="btn-sidebar-toggle"
        onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
        className="absolute -right-3 top-8 z-20 w-6 h-6 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
        style={{
          background: "var(--bg-card)",
          border: "1px solid var(--gold-border)",
          color: "var(--gold)",
        }}
      >
        {sidebarCollapsed ? (
          <ChevronRight className="w-3 h-3" />
        ) : (
          <ChevronLeft className="w-3 h-3" />
        )}
      </button>

      {/* Logo */}
      <div
        className={cn(
          "flex items-center gap-3 px-4 py-6 flex-shrink-0",
          sidebarCollapsed && "justify-center px-2"
        )}
        style={{ borderBottom: "1px solid var(--bg-border)" }}
      >
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 glow-gold"
          style={{ background: "linear-gradient(135deg, #D4AF37 0%, #B8952B 100%)" }}
        >
          <span className="text-black font-bold text-base font-outfit">K</span>
        </div>
        {!sidebarCollapsed && (
          <div className="animate-slide-in-left">
            <p className="font-bold text-sm text-gradient-gold font-outfit tracking-wide">KAIROS</p>
            <p className="text-xs" style={{ color: "var(--text-muted)" }}>
              Panel de Control
            </p>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 px-2">
        <div className="space-y-1">
          {navItems.map(({ href, icon: Icon, label }) => {
            const isActive = pathname === href || pathname.startsWith(href + "/");
            return (
              <Link
                key={href}
                id={`nav-${label.toLowerCase().replace(/\s+/g, "-")}`}
                href={href}
                className={cn(
                  "flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 group relative overflow-hidden",
                  sidebarCollapsed && "justify-center px-2"
                )}
                style={{
                  background: isActive ? "var(--gold-glow)" : "transparent",
                  border: isActive ? "1px solid var(--gold-border)" : "1px solid transparent",
                  color: isActive ? "var(--gold)" : "var(--text-secondary)",
                }}
              >
                {isActive && (
                  <div
                    className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-6 rounded-r-full"
                    style={{ background: "var(--gold)" }}
                  />
                )}
                <Icon
                  className={cn("w-5 h-5 flex-shrink-0 transition-colors duration-200",
                    !isActive && "group-hover:text-white"
                  )}
                  style={{ color: isActive ? "var(--gold)" : undefined }}
                />
                {!sidebarCollapsed && (
                  <span
                    className={cn(
                      "text-sm font-medium transition-colors duration-200 animate-slide-in-left",
                      !isActive && "group-hover:text-white"
                    )}
                  >
                    {label}
                  </span>
                )}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Global Toggles */}
      <div
        className="px-3 py-4 space-y-2 flex-shrink-0"
        style={{ borderTop: "1px solid var(--bg-border)" }}
      >
        {/* AI Engine Toggle */}
        <div
          className={cn(
            "flex items-center gap-3 px-3 py-2.5 rounded-xl",
            sidebarCollapsed && "justify-center px-2"
          )}
          style={{
            background: aiEngineEnabled ? "rgba(30,144,255,0.08)" : "var(--bg-muted)",
            border: `1px solid ${aiEngineEnabled ? "var(--electric-border)" : "var(--bg-border)"}`,
          }}
        >
          <Bot
            className="w-4 h-4 flex-shrink-0"
            style={{ color: aiEngineEnabled ? "var(--electric)" : "var(--text-muted)" }}
          />
          {!sidebarCollapsed && (
            <>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium" style={{ color: "var(--text-primary)" }}>
                  Motor IA
                </p>
                <p className="text-xs" style={{ color: aiEngineEnabled ? "var(--electric)" : "var(--text-muted)" }}>
                  {aiEngineEnabled ? "Activo" : "Inactivo"}
                </p>
              </div>
              <button
                id="toggle-ai-engine"
                onClick={toggleAiEngine}
                className={cn(
                  "relative w-10 h-5 rounded-full transition-all duration-300 flex-shrink-0"
                )}
                style={{
                  background: aiEngineEnabled
                    ? "var(--electric)"
                    : "var(--bg-border)",
                }}
              >
                <span
                  className={cn(
                    "absolute top-0.5 w-4 h-4 rounded-full transition-all duration-300",
                    aiEngineEnabled ? "left-5" : "left-0.5"
                  )}
                  style={{ background: "#fff" }}
                />
              </button>
            </>
          )}
        </div>

        {/* CRM Toggle */}
        <div
          className={cn(
            "flex items-center gap-3 px-3 py-2.5 rounded-xl",
            sidebarCollapsed && "justify-center px-2"
          )}
          style={{
            background: crmEnabled ? "var(--gold-glow)" : "var(--bg-muted)",
            border: `1px solid ${crmEnabled ? "var(--gold-border)" : "var(--bg-border)"}`,
          }}
        >
          <Users
            className="w-4 h-4 flex-shrink-0"
            style={{ color: crmEnabled ? "var(--gold)" : "var(--text-muted)" }}
          />
          {!sidebarCollapsed && (
            <>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium" style={{ color: "var(--text-primary)" }}>
                  CRM
                </p>
                <p className="text-xs" style={{ color: crmEnabled ? "var(--gold)" : "var(--text-muted)" }}>
                  {crmEnabled ? "Activo" : "Inactivo"}
                </p>
              </div>
              <button
                id="toggle-crm"
                onClick={toggleCrm}
                className="relative w-10 h-5 rounded-full transition-all duration-300 flex-shrink-0"
                style={{ background: crmEnabled ? "var(--gold)" : "var(--bg-border)" }}
              >
                <span
                  className={cn(
                    "absolute top-0.5 w-4 h-4 rounded-full transition-all duration-300",
                    crmEnabled ? "left-5" : "left-0.5"
                  )}
                  style={{ background: crmEnabled ? "#000" : "#fff" }}
                />
              </button>
            </>
          )}
        </div>

        {/* Logout */}
        <button
          id="btn-logout"
          onClick={handleLogout}
          className={cn(
            "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group",
            sidebarCollapsed && "justify-center px-2"
          )}
          style={{ color: "var(--text-muted)" }}
        >
          <Power className="w-4 h-4 flex-shrink-0 group-hover:text-red-400 transition-colors" />
          {!sidebarCollapsed && (
            <span className="text-xs group-hover:text-red-400 transition-colors">
              Cerrar Sesión
            </span>
          )}
        </button>
      </div>
    </aside>
  );
}
