"use client";

import { useState } from "react";
import {
  Calendar as CalendarIcon,
  Clock,
  Plus,
  Search,
  MoreVertical,
  Trash2,
  Edit2,
  CheckCircle2,
  AlertCircle,
  MessageSquare,
  Filter,
} from "lucide-react";
import { cn } from "@/lib/utils";

// ─── Types ───────────────────────────────────────────────────────────────────
type ReminderStatus = "pending" | "sent" | "failed";

interface Reminder {
  id: string;
  clientName: string;
  phone: string;
  message: string;
  scheduledFor: string;
  status: ReminderStatus;
  type: "cobro" | "turno" | "seguimiento" | "promocion";
}

// ─── Mock Data ────────────────────────────────────────────────────────────────
const MOCK_REMINDERS: Reminder[] = [
  {
    id: "1",
    clientName: "Juan Pérez",
    phone: "+54 9 11 1234-5678",
    message: "Hola Juan, te recordamos que mañana tenés tu turno a las 15:00hs.",
    scheduledFor: "2026-04-26T15:00:00",
    status: "pending",
    type: "turno",
  },
  {
    id: "2",
    clientName: "María Gómez",
    phone: "+54 9 11 8765-4321",
    message: "María, tu suscripción vence en 3 días. Podés renovarla aquí: [LINK]",
    scheduledFor: "2026-04-25T10:00:00",
    status: "sent",
    type: "cobro",
  },
  {
    id: "3",
    clientName: "Carlos López",
    phone: "+54 9 11 5555-9999",
    message: "Carlos, ¿pudiste ver la propuesta que te enviamos?",
    scheduledFor: "2026-04-25T14:30:00",
    status: "failed",
    type: "seguimiento",
  },
];

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function RecordatoriosPage() {
  const [reminders, setReminders] = useState<Reminder[]>(MOCK_REMINDERS);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | ReminderStatus>("all");

  const filteredReminders = reminders.filter((r) => {
    const matchesSearch =
      r.clientName.toLowerCase().includes(search.toLowerCase()) ||
      r.phone.includes(search);
    const matchesFilter = filter === "all" || r.status === filter;
    return matchesSearch && matchesFilter;
  });

  const getStatusConfig = (status: ReminderStatus) => {
    switch (status) {
      case "pending":
        return { label: "Pendiente", color: "var(--gold)", bg: "var(--gold-glow)", Icon: Clock };
      case "sent":
        return { label: "Enviado", color: "#22c55e", bg: "rgba(34,197,94,0.1)", Icon: CheckCircle2 };
      case "failed":
        return { label: "Fallido", color: "var(--error)", bg: "rgba(239,68,68,0.1)", Icon: AlertCircle };
    }
  };

  const getTypeConfig = (type: Reminder["type"]) => {
    switch (type) {
      case "cobro":
        return { label: "Cobro", color: "#ef4444" };
      case "turno":
        return { label: "Turno", color: "var(--electric)" };
      case "seguimiento":
        return { label: "Seguimiento", color: "var(--gold)" };
      case "promocion":
        return { label: "Promoción", color: "#a855f7" };
    }
  };

  return (
    <div className="max-w-5xl space-y-8 animate-fade-in-up">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold" style={{ color: "var(--text-primary)" }}>
            Mensajes Programados
          </h2>
          <p className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>
            Gestioná recordatorios, seguimientos y automatizaciones.
          </p>
        </div>
        <button
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all hover:scale-105"
          style={{ background: "linear-gradient(135deg, #D4AF37, #B8952B)", color: "#000" }}
        >
          <Plus className="w-3.5 h-3.5" />
          Nuevo Recordatorio
        </button>
      </div>

      {/* Filters & Search */}
      <div
        className="p-4 rounded-xl flex flex-col sm:flex-row gap-4"
        style={{ background: "var(--bg-card)", border: "1px solid var(--bg-border)" }}
      >
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "var(--text-muted)" }} />
          <input
            type="text"
            placeholder="Buscar por cliente o teléfono..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-sm"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4" style={{ color: "var(--text-muted)" }} />
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value as any)}
            className="px-3 py-2 text-sm"
          >
            <option value="all">Todos los estados</option>
            <option value="pending">Pendientes</option>
            <option value="sent">Enviados</option>
            <option value="failed">Fallidos</option>
          </select>
        </div>
      </div>

      {/* List */}
      <div className="space-y-3">
        {filteredReminders.length === 0 ? (
          <div
            className="rounded-xl p-12 text-center"
            style={{ background: "var(--bg-card)", border: "2px dashed var(--bg-border)" }}
          >
            <CalendarIcon className="w-10 h-10 mx-auto mb-3" style={{ color: "var(--text-muted)" }} />
            <p className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>
              No hay recordatorios
            </p>
            <p className="text-xs mt-1 mb-4" style={{ color: "var(--text-muted)" }}>
              No se encontraron mensajes programados.
            </p>
          </div>
        ) : (
          filteredReminders.map((r) => {
            const status = getStatusConfig(r.status);
            const type = getTypeConfig(r.type);
            const date = new Date(r.scheduledFor);

            return (
              <div
                key={r.id}
                className="rounded-xl p-5 flex flex-col sm:flex-row sm:items-center gap-5 transition-all duration-200 hover:scale-[1.005]"
                style={{ background: "var(--bg-card)", border: "1px solid var(--bg-border)" }}
              >
                {/* Status Icon */}
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: status.bg }}
                >
                  <status.Icon className="w-4 h-4" style={{ color: status.color }} />
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <p className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>
                      {r.clientName}
                    </p>
                    <span className="text-xs" style={{ color: "var(--text-muted)" }}>•</span>
                    <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
                      {r.phone}
                    </p>
                    <span
                      className="text-[10px] px-2 py-0.5 rounded-full font-medium ml-2"
                      style={{ background: "var(--bg-muted)", color: type.color, border: "1px solid var(--bg-border)" }}
                    >
                      {type.label}
                    </span>
                  </div>
                  <div className="flex items-start gap-2">
                    <MessageSquare className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" style={{ color: "var(--text-muted)" }} />
                    <p className="text-xs leading-relaxed line-clamp-2" style={{ color: "var(--text-muted)" }}>
                      {r.message}
                    </p>
                  </div>
                </div>

                {/* Date & Actions */}
                <div className="flex items-center justify-between sm:justify-end gap-6 flex-shrink-0">
                  <div className="text-right">
                    <p className="text-xs font-semibold" style={{ color: "var(--text-primary)" }}>
                      {date.toLocaleDateString("es-AR", { day: "2-digit", month: "short" })}
                    </p>
                    <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                      {date.toLocaleTimeString("es-AR", { hour: "2-digit", minute: "2-digit" })}hs
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      className="w-8 h-8 rounded-lg flex items-center justify-center transition-all hover:bg-white/5"
                      style={{ color: "var(--text-muted)" }}
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      className="w-8 h-8 rounded-lg flex items-center justify-center transition-all hover:bg-red-500/10 hover:text-red-400"
                      style={{ color: "var(--text-muted)" }}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
