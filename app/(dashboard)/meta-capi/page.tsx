"use client";

import { useState } from "react";
import {
  BarChart2,
  TrendingUp,
  Target,
  Activity,
  Save,
  CheckCircle2,
  Settings,
  AlertCircle,
  Copy,
  ExternalLink,
} from "lucide-react";

export default function MetaCapiPage() {
  const [pixelId, setPixelId] = useState("");
  const [accessToken, setAccessToken] = useState("");
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="max-w-4xl space-y-8 animate-fade-in-up">
      {/* Summary stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Eventos hoy", value: "2,451", Icon: Activity, color: "var(--electric)" },
          { label: "Compras", value: "128", Icon: Target, color: "var(--gold)" },
          { label: "Match Rate", value: "94.2%", Icon: CheckCircle2, color: "#22c55e" },
          { label: "ROAS Estimado", value: "4.8x", Icon: TrendingUp, color: "#a855f7" },
        ].map(({ label, value, Icon, color }) => (
          <div
            key={label}
            className="rounded-xl p-4 transition-all hover:scale-[1.02]"
            style={{ background: "var(--bg-card)", border: "1px solid var(--bg-border)" }}
          >
            <div className="flex items-center gap-2 mb-2">
              <Icon className="w-3.5 h-3.5" style={{ color }} />
              <p className="text-xs" style={{ color: "var(--text-muted)" }}>{label}</p>
            </div>
            <p className="text-2xl font-bold font-outfit" style={{ color }}>{value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Main Config */}
        <div className="md:col-span-2 space-y-6">
          <div
            className="rounded-xl p-6"
            style={{ background: "var(--bg-card)", border: "1px solid var(--bg-border)" }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: "var(--electric-glow)", border: "1px solid var(--electric-border)" }}
              >
                <Settings className="w-5 h-5" style={{ color: "var(--electric)" }} />
              </div>
              <div>
                <h2 className="text-base font-semibold" style={{ color: "var(--text-primary)" }}>
                  Configuración de API de Conversiones
                </h2>
                <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                  Conecta tu Pixel de Meta para enviar eventos desde el servidor.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-xs mb-1.5 block font-medium" style={{ color: "var(--text-secondary)" }}>
                  Pixel ID
                </label>
                <input
                  type="text"
                  value={pixelId}
                  onChange={(e) => setPixelId(e.target.value)}
                  placeholder="Ej: 123456789012345"
                  className="w-full px-4 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="text-xs mb-1.5 block font-medium" style={{ color: "var(--text-secondary)" }}>
                  Token de Acceso (Access Token)
                </label>
                <textarea
                  value={accessToken}
                  onChange={(e) => setAccessToken(e.target.value)}
                  placeholder="EAA..."
                  rows={4}
                  className="w-full px-4 py-2.5 text-sm resize-none"
                />
                <p className="text-[10px] mt-1" style={{ color: "var(--text-muted)" }}>
                  Genera este token en el Administrador de Eventos de Meta &gt; Configuración &gt; API de conversiones.
                </p>
              </div>

              <div className="pt-2">
                <button
                  onClick={handleSave}
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-xl text-xs font-semibold transition-all hover:scale-[1.02]"
                  style={{
                    background: saved ? "rgba(34,197,94,0.15)" : "linear-gradient(135deg, #1E90FF, #1470CC)",
                    color: saved ? "#22c55e" : "#fff",
                    border: saved ? "1px solid rgba(34,197,94,0.3)" : "none",
                  }}
                >
                  <Save className="w-4 h-4" />
                  {saved ? "Configuración Guardada ✓" : "Guardar Configuración"}
                </button>
              </div>
            </div>
          </div>

          {/* Event Mapping (Visual Only) */}
          <div
            className="rounded-xl p-6"
            style={{ background: "var(--bg-card)", border: "1px solid var(--bg-border)" }}
          >
            <h3 className="text-sm font-semibold mb-4" style={{ color: "var(--text-primary)" }}>
              Eventos Automáticos Mapeados
            </h3>
            <div className="space-y-3">
              {[
                { name: "Lead", trigger: "Cuando un usuario proporciona su teléfono/email." },
                { name: "InitiateCheckout", trigger: "Cuando el bot envía un link de pago." },
                { name: "Purchase", trigger: "Cuando se confirma un pago (vía webhook)." },
                { name: "Contact", trigger: "Cuando la conversación requiere atención humana." },
              ].map((event) => (
                <div
                  key={event.name}
                  className="flex items-center justify-between p-3 rounded-lg"
                  style={{ background: "var(--bg-muted)", border: "1px solid var(--bg-border)" }}
                >
                  <div>
                    <p className="text-xs font-semibold" style={{ color: "var(--text-primary)" }}>{event.name}</p>
                    <p className="text-[10px]" style={{ color: "var(--text-muted)" }}>{event.trigger}</p>
                  </div>
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ background: "#22c55e", boxShadow: "0 0 8px rgba(34,197,94,0.4)" }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar Help */}
        <div className="space-y-6">
          <div
            className="rounded-xl p-5"
            style={{ background: "var(--bg-card)", border: "1px solid var(--bg-border)" }}
          >
            <div className="flex items-center gap-2 mb-3">
              <AlertCircle className="w-4 h-4" style={{ color: "var(--gold)" }} />
              <h3 className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>
                ¿Por qué CAPI?
              </h3>
            </div>
            <p className="text-xs leading-relaxed" style={{ color: "var(--text-muted)" }}>
              La API de Conversiones de Meta (CAPI) permite enviar eventos directamente desde los servidores de Kairos a Meta.
              Esto mejora drásticamente el seguimiento frente a las restricciones de los navegadores (iOS 14+).
            </p>
          </div>

          <div
            className="rounded-xl p-5"
            style={{ background: "rgba(30,144,255,0.05)", border: "1px solid var(--electric-border)" }}
          >
            <h3 className="text-sm font-semibold mb-2" style={{ color: "var(--electric)" }}>
              Test Event Code
            </h3>
            <p className="text-[10px] mb-3" style={{ color: "var(--text-secondary)" }}>
              Usa este código para probar eventos en el Administrador de Eventos.
            </p>
            <div className="flex items-center gap-2">
              <input
                type="text"
                placeholder="TEST12345"
                className="flex-1 px-3 py-2 text-xs"
              />
              <button
                className="p-2 rounded-lg transition-colors hover:bg-white/10"
                style={{ background: "var(--bg-secondary)", border: "1px solid var(--bg-border)", color: "var(--text-muted)" }}
              >
                <Copy className="w-4 h-4" />
              </button>
            </div>
          </div>
          
          <a
            href="#"
            className="flex items-center justify-between p-4 rounded-xl transition-all hover:bg-white/5"
            style={{ background: "var(--bg-card)", border: "1px solid var(--bg-border)" }}
          >
            <span className="text-xs font-medium" style={{ color: "var(--text-secondary)" }}>Ver documentación</span>
            <ExternalLink className="w-3.5 h-3.5" style={{ color: "var(--text-muted)" }} />
          </a>
        </div>
      </div>
    </div>
  );
}
