"use client";

import { usePathname } from "next/navigation";
import { Bell, Search } from "lucide-react";
import { useKairosStore } from "@/store/useKairosStore";

const pageTitles: Record<string, { title: string; subtitle: string }> = {
  "/dashboard": { title: "Dashboard", subtitle: "Configuración de prompts e integraciones" },
  "/conexiones": { title: "Conexiones", subtitle: "Vinculación de canales y QR WhatsApp" },
  "/recordatorios": { title: "Recordatorios", subtitle: "Mensajes programados y automatizaciones" },
  "/meta-capi": { title: "Meta CAPI", subtitle: "Atribución de conversiones y eventos del Pixel" },
};

export function Header() {
  const pathname = usePathname();
  const { notificationCount, aiEngineEnabled } = useKairosStore();
  const page = pageTitles[pathname] ?? { title: "Kairos", subtitle: "" };

  return (
    <header
      className="flex items-center justify-between px-6 py-4 flex-shrink-0"
      style={{ borderBottom: "1px solid var(--bg-border)", background: "var(--bg-primary)" }}
    >
      {/* Page Info */}
      <div>
        <h1 className="text-lg font-semibold" style={{ color: "var(--text-primary)" }}>
          {page.title}
        </h1>
        <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
          {page.subtitle}
        </p>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-3">
        {/* AI Status pill */}
        <div
          className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium"
          style={{
            background: aiEngineEnabled ? "rgba(30,144,255,0.1)" : "var(--bg-card)",
            border: `1px solid ${aiEngineEnabled ? "var(--electric-border)" : "var(--bg-border)"}`,
            color: aiEngineEnabled ? "var(--electric)" : "var(--text-muted)",
          }}
        >
          <span
            className="w-1.5 h-1.5 rounded-full"
            style={{ background: aiEngineEnabled ? "var(--electric)" : "var(--text-muted)",
              animation: aiEngineEnabled ? "pulseGold 2s infinite" : "none" }}
          />
          IA {aiEngineEnabled ? "Online" : "Offline"}
        </div>

        {/* Search */}
        <button
          id="btn-search"
          className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 hover:scale-105"
          style={{ background: "var(--bg-card)", border: "1px solid var(--bg-border)", color: "var(--text-muted)" }}
        >
          <Search className="w-4 h-4" />
        </button>

        {/* Notifications */}
        <button
          id="btn-notifications"
          className="relative w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 hover:scale-105"
          style={{ background: "var(--bg-card)", border: "1px solid var(--bg-border)", color: "var(--text-muted)" }}
        >
          <Bell className="w-4 h-4" />
          {notificationCount > 0 && (
            <span
              className="absolute -top-1 -right-1 w-4 h-4 rounded-full text-[10px] font-bold flex items-center justify-center"
              style={{ background: "var(--gold)", color: "#000" }}
            >
              {notificationCount}
            </span>
          )}
        </button>

        {/* Avatar */}
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center text-xs font-bold"
          style={{ background: "linear-gradient(135deg, #D4AF37 0%, #B8952B 100%)", color: "#000" }}
        >
          K
        </div>
      </div>
    </header>
  );
}
