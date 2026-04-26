"use client";

import { useState, useEffect, useRef } from "react";
import {
  Link2,
  Plus,
  RefreshCw,
  CheckCircle2,
  XCircle,
  Clock,
  Wifi,
  WifiOff,
  Smartphone,
  Zap,
  MoreVertical,
  Trash2,
  Copy,
  QrCode,
  MessageCircle,
  Users,
  TrendingUp,
  Activity,
} from "lucide-react";
import { cn } from "@/lib/utils";

// ─── Types ───────────────────────────────────────────────────────────────────
type ConnectionStatus = "connected" | "disconnected" | "connecting" | "qr";
type ChannelType = "whatsapp_web" | "whatsapp_api";

interface Connection {
  id: string;
  name: string;
  type: ChannelType;
  status: ConnectionStatus;
  phone?: string;
  messagesCount: number;
  uptime?: string;
  lastSeen?: string;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────
const MOCK_CONNECTIONS: Connection[] = [
  {
    id: "1",
    name: "Ventas Principal",
    type: "whatsapp_web",
    status: "connected",
    phone: "+54 9 11 1234-5678",
    messagesCount: 1247,
    uptime: "5d 3h",
    lastSeen: "ahora",
  },
  {
    id: "2",
    name: "Soporte Técnico",
    type: "whatsapp_api",
    status: "connected",
    phone: "+54 9 11 8765-4321",
    messagesCount: 389,
    uptime: "2d 14h",
    lastSeen: "hace 2m",
  },
  {
    id: "3",
    name: "Bot Leads",
    type: "whatsapp_web",
    status: "disconnected",
    phone: "+54 9 11 5555-9999",
    messagesCount: 0,
    lastSeen: "hace 3h",
  },
];

// ─── QR Display ──────────────────────────────────────────────────────────────
function QRDisplay({ onClose }: { onClose: () => void }) {
  const [countdown, setCountdown] = useState(30);
  const [expired, setExpired] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((c) => {
        if (c <= 1) {
          setExpired(true);
          clearInterval(timer);
          return 0;
        }
        return c - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const refresh = () => {
    setCountdown(30);
    setExpired(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-6"
      style={{ background: "rgba(0,0,0,0.85)", backdropFilter: "blur(8px)" }}
    >
      <div
        className="w-full max-w-sm rounded-2xl p-8 animate-scale-in"
        style={{ background: "var(--bg-card)", border: "1px solid var(--gold-border)" }}
      >
        <div className="text-center mb-6">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-3"
            style={{ background: "var(--gold-glow)", border: "1px solid var(--gold-border)" }}
          >
            <QrCode className="w-5 h-5" style={{ color: "var(--gold)" }} />
          </div>
          <h3 className="font-semibold text-base" style={{ color: "var(--text-primary)" }}>
            Escanear QR
          </h3>
          <p className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>
            Abrí WhatsApp → Dispositivos vinculados → Vincular dispositivo
          </p>
        </div>

        {/* QR Code Area */}
        <div
          className="relative rounded-xl p-4 mb-4 flex items-center justify-center"
          style={{ background: "var(--bg-secondary)", border: "1px solid var(--bg-border)", height: 220 }}
        >
          {!expired ? (
            <>
              {/* Fake QR pattern */}
              <div className="relative">
                <div className="grid grid-cols-9 gap-0.5">
                  {Array.from({ length: 81 }).map((_, i) => {
                    const pattern = [
                      0,0,0,0,0,0,0,1,0,
                      0,1,1,1,1,1,0,1,0,
                      0,1,0,0,0,1,0,1,0,
                      0,1,0,1,0,1,0,1,0,
                      0,1,0,0,0,1,0,1,0,
                      0,1,1,1,1,1,0,1,0,
                      0,0,0,0,0,0,0,0,0,
                      1,0,1,0,1,0,1,1,1,
                      0,1,1,0,0,1,0,0,0,
                    ];
                    const val = Math.random() > 0.5 ? 1 : 0;
                    return (
                      <div
                        key={i}
                        className="w-[18px] h-[18px] rounded-[2px]"
                        style={{
                          background: pattern[i] !== undefined
                            ? (pattern[i] ? "#D4AF37" : "transparent")
                            : (val ? "var(--text-primary)" : "transparent"),
                        }}
                      />
                    );
                  })}
                </div>
                {/* Center logo */}
                <div
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center"
                    style={{ background: "linear-gradient(135deg, #D4AF37, #B8952B)" }}
                  >
                    <span className="text-black font-bold text-xs font-outfit">K</span>
                  </div>
                </div>
              </div>

              {/* Scanning animation */}
              <div
                className="absolute inset-4 rounded-lg overflow-hidden pointer-events-none"
                style={{ border: "2px solid var(--gold)" }}
              >
                <div
                  className="absolute left-0 right-0 h-0.5"
                  style={{
                    background: "linear-gradient(90deg, transparent, var(--gold), transparent)",
                    animation: "scanLine 2s linear infinite",
                  }}
                />
              </div>
            </>
          ) : (
            <div className="text-center">
              <XCircle className="w-10 h-10 mx-auto mb-3" style={{ color: "var(--error)" }} />
              <p className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>QR expirado</p>
              <p className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>Generá uno nuevo</p>
            </div>
          )}
        </div>

        {/* Timer */}
        {!expired && (
          <div className="flex items-center justify-center gap-2 mb-4">
            <Clock className="w-3.5 h-3.5" style={{ color: "var(--gold)" }} />
            <span className="text-xs" style={{ color: "var(--text-muted)" }}>
              Expira en{" "}
              <span className="font-semibold" style={{ color: countdown < 10 ? "var(--error)" : "var(--gold)" }}>
                {countdown}s
              </span>
            </span>
          </div>
        )}

        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-2.5 rounded-xl text-xs font-semibold transition-all hover:scale-105"
            style={{ background: "var(--bg-muted)", color: "var(--text-secondary)", border: "1px solid var(--bg-border)" }}
          >
            Cancelar
          </button>
          <button
            onClick={refresh}
            className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-semibold transition-all hover:scale-105"
            style={{ background: "linear-gradient(135deg, #D4AF37, #B8952B)", color: "#000" }}
          >
            <RefreshCw className="w-3.5 h-3.5" />
            {expired ? "Regenerar QR" : "Nuevo QR"}
          </button>
        </div>
      </div>
      <style>{`
        @keyframes scanLine {
          0% { top: 0; }
          100% { top: 100%; }
        }
      `}</style>
    </div>
  );
}

// ─── Connection Card ──────────────────────────────────────────────────────────
function ConnectionCard({
  conn,
  onQR,
  onDelete,
}: {
  conn: Connection;
  onQR: () => void;
  onDelete: (id: string) => void;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const statusConfig = {
    connected: { label: "Conectado", color: "#22c55e", bg: "rgba(34,197,94,0.1)", Icon: CheckCircle2 },
    disconnected: { label: "Desconectado", color: "var(--error)", bg: "rgba(239,68,68,0.1)", Icon: XCircle },
    connecting: { label: "Conectando...", color: "var(--gold)", bg: "var(--gold-glow)", Icon: Clock },
    qr: { label: "Esperando QR", color: "var(--electric)", bg: "var(--electric-glow)", Icon: QrCode },
  };

  const s = statusConfig[conn.status];

  return (
    <div
      className="rounded-xl p-5 transition-all duration-200 hover:scale-[1.005]"
      style={{
        background: "var(--bg-card)",
        border: `1px solid ${conn.status === "connected" ? "rgba(34,197,94,0.15)" : "var(--bg-border)"}`,
      }}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 flex-1 min-w-0">
          {/* Icon */}
          <div
            className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 relative"
            style={{
              background: conn.status === "connected" ? "rgba(34,197,94,0.1)" : "var(--bg-muted)",
              border: `1px solid ${conn.status === "connected" ? "rgba(34,197,94,0.2)" : "var(--bg-border)"}`,
            }}
          >
            <Smartphone className="w-5 h-5" style={{ color: conn.status === "connected" ? "#22c55e" : "var(--text-muted)" }} />
            {conn.status === "connected" && (
              <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-green-400 border-2" style={{ borderColor: "var(--bg-card)" }} />
            )}
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <p className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>
                {conn.name}
              </p>
              <span
                className="text-xs px-2 py-0.5 rounded-full font-medium"
                style={{ background: "var(--electric-glow)", color: "var(--electric)", border: "1px solid var(--electric-border)" }}
              >
                {conn.type === "whatsapp_web" ? "WA Web" : "WA API"}
              </span>
            </div>
            <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
              {conn.phone ?? "Sin número asignado"}
            </p>
          </div>
        </div>

        {/* Status + Menu */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <div
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium"
            style={{ background: s.bg, color: s.color }}
          >
            <s.Icon className="w-3 h-3" />
            {s.label}
          </div>

          <div className="relative" ref={menuRef}>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="w-8 h-8 rounded-lg flex items-center justify-center transition-all hover:scale-105"
              style={{ background: "var(--bg-muted)", color: "var(--text-muted)" }}
            >
              <MoreVertical className="w-4 h-4" />
            </button>
            {menuOpen && (
              <div
                className="absolute right-0 top-9 z-20 w-40 rounded-xl overflow-hidden animate-scale-in"
                style={{ background: "var(--bg-card)", border: "1px solid var(--bg-border)" }}
              >
                <button
                  onClick={() => { navigator.clipboard.writeText(conn.phone ?? ""); setMenuOpen(false); }}
                  className="w-full flex items-center gap-2 px-4 py-2.5 text-xs transition-colors hover:bg-white/5"
                  style={{ color: "var(--text-secondary)" }}
                >
                  <Copy className="w-3.5 h-3.5" /> Copiar número
                </button>
                {conn.status === "disconnected" && (
                  <button
                    onClick={() => { onQR(); setMenuOpen(false); }}
                    className="w-full flex items-center gap-2 px-4 py-2.5 text-xs transition-colors hover:bg-white/5"
                    style={{ color: "var(--electric)" }}
                  >
                    <QrCode className="w-3.5 h-3.5" /> Reconectar QR
                  </button>
                )}
                <button
                  onClick={() => { onDelete(conn.id); setMenuOpen(false); }}
                  className="w-full flex items-center gap-2 px-4 py-2.5 text-xs transition-colors hover:bg-red-500/10"
                  style={{ color: "var(--error)" }}
                >
                  <Trash2 className="w-3.5 h-3.5" /> Eliminar
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Stats row */}
      <div
        className="grid grid-cols-3 gap-3 mt-4 pt-4"
        style={{ borderTop: "1px solid var(--bg-border)" }}
      >
        <div>
          <p className="text-xs" style={{ color: "var(--text-muted)" }}>Mensajes</p>
          <p className="text-sm font-semibold mt-0.5" style={{ color: "var(--gold)" }}>
            {conn.messagesCount.toLocaleString("es-AR")}
          </p>
        </div>
        <div>
          <p className="text-xs" style={{ color: "var(--text-muted)" }}>Uptime</p>
          <p className="text-sm font-semibold mt-0.5" style={{ color: "var(--text-primary)" }}>
            {conn.uptime ?? "—"}
          </p>
        </div>
        <div>
          <p className="text-xs" style={{ color: "var(--text-muted)" }}>Última actividad</p>
          <p className="text-sm font-semibold mt-0.5" style={{ color: "var(--text-primary)" }}>
            {conn.lastSeen ?? "—"}
          </p>
        </div>
      </div>

      {/* Action */}
      {conn.status === "disconnected" && (
        <button
          onClick={onQR}
          className="w-full mt-4 flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-semibold transition-all hover:scale-[1.02]"
          style={{ background: "var(--gold-glow)", color: "var(--gold)", border: "1px solid var(--gold-border)" }}
        >
          <QrCode className="w-3.5 h-3.5" />
          Conectar con QR
        </button>
      )}
    </div>
  );
}

// ─── Add Connection Modal ────────────────────────────────────────────────────
function AddConnectionModal({ onClose, onAdd }: { onClose: () => void; onAdd: (c: Connection) => void }) {
  const [name, setName] = useState("");
  const [type, setType] = useState<ChannelType>("whatsapp_web");
  const [phone, setPhone] = useState("");

  const handleSubmit = () => {
    if (!name.trim()) return;
    onAdd({
      id: Date.now().toString(),
      name,
      type,
      status: "qr",
      phone: phone || undefined,
      messagesCount: 0,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-6"
      style={{ background: "rgba(0,0,0,0.85)", backdropFilter: "blur(8px)" }}
    >
      <div
        className="w-full max-w-md rounded-2xl p-8 animate-scale-in"
        style={{ background: "var(--bg-card)", border: "1px solid var(--gold-border)" }}
      >
        <div className="flex items-center gap-3 mb-6">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: "var(--gold-glow)", border: "1px solid var(--gold-border)" }}
          >
            <Plus className="w-5 h-5" style={{ color: "var(--gold)" }} />
          </div>
          <div>
            <h3 className="font-semibold" style={{ color: "var(--text-primary)" }}>Nueva Conexión</h3>
            <p className="text-xs" style={{ color: "var(--text-muted)" }}>Configurá el nuevo canal de mensajería</p>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="text-xs mb-1.5 block" style={{ color: "var(--text-muted)" }}>Nombre del canal</label>
            <input
              id="new-conn-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ej: Ventas CABA"
              className="w-full px-3 py-2.5 text-sm"
            />
          </div>

          <div>
            <label className="text-xs mb-1.5 block" style={{ color: "var(--text-muted)" }}>Tipo de conexión</label>
            <div className="grid grid-cols-2 gap-3">
              {(["whatsapp_web", "whatsapp_api"] as ChannelType[]).map((t) => (
                <button
                  key={t}
                  onClick={() => setType(t)}
                  className="py-3 rounded-xl text-xs font-medium transition-all duration-200"
                  style={{
                    background: type === t ? "var(--gold-glow)" : "var(--bg-muted)",
                    border: `1px solid ${type === t ? "var(--gold-border)" : "var(--bg-border)"}`,
                    color: type === t ? "var(--gold)" : "var(--text-secondary)",
                  }}
                >
                  {t === "whatsapp_web" ? "📱 WhatsApp Web" : "⚡ WhatsApp API"}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs mb-1.5 block" style={{ color: "var(--text-muted)" }}>Número (opcional)</label>
            <input
              id="new-conn-phone"
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+54 9 11 0000-0000"
              className="w-full px-3 py-2.5 text-sm"
            />
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          <button
            onClick={onClose}
            className="flex-1 py-2.5 rounded-xl text-xs font-semibold"
            style={{ background: "var(--bg-muted)", color: "var(--text-secondary)", border: "1px solid var(--bg-border)" }}
          >
            Cancelar
          </button>
          <button
            id="btn-create-connection"
            onClick={handleSubmit}
            disabled={!name.trim()}
            className="flex-1 py-2.5 rounded-xl text-xs font-semibold transition-all hover:scale-105 disabled:opacity-40 disabled:cursor-not-allowed"
            style={{ background: "linear-gradient(135deg, #D4AF37, #B8952B)", color: "#000" }}
          >
            Crear y escanear QR
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function ConexionesPage() {
  const [connections, setConnections] = useState<Connection[]>(MOCK_CONNECTIONS);
  const [showQR, setShowQR] = useState(false);
  const [showAdd, setShowAdd] = useState(false);

  const handleDelete = (id: string) => {
    setConnections((prev) => prev.filter((c) => c.id !== id));
  };

  const handleAdd = (conn: Connection) => {
    setConnections((prev) => [...prev, conn]);
    setShowQR(true);
  };

  const connected = connections.filter((c) => c.status === "connected").length;
  const totalMessages = connections.reduce((a, c) => a + c.messagesCount, 0);

  return (
    <>
      {showQR && <QRDisplay onClose={() => setShowQR(false)} />}
      {showAdd && <AddConnectionModal onClose={() => setShowAdd(false)} onAdd={handleAdd} />}

      <div className="max-w-4xl space-y-8 animate-fade-in-up">
        {/* Summary stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: "Canales activos", value: String(connected), Icon: Wifi, color: "#22c55e" },
            { label: "Total canales", value: String(connections.length), Icon: Link2, color: "var(--gold)" },
            { label: "Mensajes hoy", value: totalMessages.toLocaleString("es-AR"), Icon: MessageCircle, color: "var(--electric)" },
            { label: "Disponibilidad", value: "99.9%", Icon: Activity, color: "#a855f7" },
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

        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{ background: "var(--gold-glow)", border: "1px solid var(--gold-border)" }}
            >
              <Smartphone className="w-4 h-4" style={{ color: "var(--gold)" }} />
            </div>
            <div>
              <h2 className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>
                Canales Conectados
              </h2>
              <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                {connected} de {connections.length} activos
              </p>
            </div>
          </div>
          <button
            id="btn-add-connection"
            onClick={() => setShowAdd(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all hover:scale-105"
            style={{ background: "linear-gradient(135deg, #D4AF37, #B8952B)", color: "#000" }}
          >
            <Plus className="w-3.5 h-3.5" />
            Nueva conexión
          </button>
        </div>

        {/* Connection Cards */}
        <div className="space-y-3">
          {connections.length === 0 ? (
            <div
              className="rounded-xl p-12 text-center"
              style={{ background: "var(--bg-card)", border: "2px dashed var(--bg-border)" }}
            >
              <WifiOff className="w-10 h-10 mx-auto mb-3" style={{ color: "var(--text-muted)" }} />
              <p className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>
                Sin conexiones
              </p>
              <p className="text-xs mt-1 mb-4" style={{ color: "var(--text-muted)" }}>
                Agregá tu primer canal de WhatsApp
              </p>
              <button
                onClick={() => setShowAdd(true)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all hover:scale-105"
                style={{ background: "var(--gold-glow)", color: "var(--gold)", border: "1px solid var(--gold-border)" }}
              >
                <Plus className="w-3.5 h-3.5" /> Agregar canal
              </button>
            </div>
          ) : (
            connections.map((conn) => (
              <ConnectionCard
                key={conn.id}
                conn={conn}
                onQR={() => setShowQR(true)}
                onDelete={handleDelete}
              />
            ))
          )}
        </div>

        {/* Info banner */}
        <div
          className="rounded-xl p-5 flex items-start gap-4"
          style={{ background: "var(--electric-glow)", border: "1px solid var(--electric-border)" }}
        >
          <Zap className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: "var(--electric)" }} />
          <div>
            <p className="text-sm font-semibold" style={{ color: "var(--electric)" }}>
              Evolution API v2.1 activa
            </p>
            <p className="text-xs mt-1" style={{ color: "var(--text-secondary)" }}>
              Todos los mensajes pasan por Evolution API y se sincronizan con Chatwoot en tiempo real.
              El handoff automático se activa cuando un agente interviene en el CRM.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
