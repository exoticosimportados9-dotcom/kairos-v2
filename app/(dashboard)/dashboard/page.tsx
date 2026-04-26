"use client";

import { useState } from "react";
import {
  Brain,
  User,
  Globe,
  FileSpreadsheet,
  FileText,
  Bell,
  Save,
  Plus,
  Trash2,
  ChevronDown,
  ChevronUp,
  Zap,
  RefreshCw,
  Upload,
  ExternalLink,
} from "lucide-react";
import { cn } from "@/lib/utils";

// ─── Stat Card ───────────────────────────────────────────────────────────────
function StatCard({
  label,
  value,
  delta,
  color = "gold",
}: {
  label: string;
  value: string;
  delta?: string;
  color?: "gold" | "electric" | "green";
}) {
  const colors = {
    gold: { text: "var(--gold)", bg: "var(--gold-glow)", border: "var(--gold-border)" },
    electric: { text: "var(--electric)", bg: "var(--electric-glow)", border: "var(--electric-border)" },
    green: { text: "#22c55e", bg: "rgba(34,197,94,0.1)", border: "rgba(34,197,94,0.2)" },
  };
  const c = colors[color];
  return (
    <div
      className="rounded-xl p-5 transition-all duration-200 hover:scale-[1.02]"
      style={{ background: "var(--bg-card)", border: `1px solid var(--bg-border)` }}
    >
      <p className="text-xs mb-3" style={{ color: "var(--text-muted)" }}>
        {label}
      </p>
      <p className="text-2xl font-bold font-outfit" style={{ color: c.text }}>
        {value}
      </p>
      {delta && (
        <p className="text-xs mt-1" style={{ color: "#22c55e" }}>
          ↑ {delta} esta semana
        </p>
      )}
    </div>
  );
}

// ─── Section Header ──────────────────────────────────────────────────────────
function SectionHeader({
  icon: Icon,
  title,
  subtitle,
  color = "gold",
}: {
  icon: React.ElementType;
  title: string;
  subtitle?: string;
  color?: "gold" | "electric";
}) {
  return (
    <div className="flex items-center gap-3 mb-5">
      <div
        className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
        style={{
          background: color === "gold" ? "var(--gold-glow)" : "var(--electric-glow)",
          border: `1px solid ${color === "gold" ? "var(--gold-border)" : "var(--electric-border)"}`,
        }}
      >
        <Icon className="w-4 h-4" style={{ color: color === "gold" ? "var(--gold)" : "var(--electric)" }} />
      </div>
      <div>
        <h2 className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>
          {title}
        </h2>
        {subtitle && (
          <p className="text-xs" style={{ color: "var(--text-muted)" }}>
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}

// ─── Prompt Card ─────────────────────────────────────────────────────────────
function PromptCard({
  id,
  icon: Icon,
  title,
  subtitle,
  placeholder,
  defaultValue = "",
  color = "gold",
}: {
  id: string;
  icon: React.ElementType;
  title: string;
  subtitle: string;
  placeholder: string;
  defaultValue?: string;
  color?: "gold" | "electric";
}) {
  const [value, setValue] = useState(defaultValue);
  const [expanded, setExpanded] = useState(true);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div
      className="rounded-xl overflow-hidden transition-all duration-200"
      style={{ background: "var(--bg-card)", border: "1px solid var(--bg-border)" }}
    >
      {/* Card Header */}
      <div
        className="flex items-center justify-between px-5 py-4 cursor-pointer"
        style={{ borderBottom: expanded ? "1px solid var(--bg-border)" : "none" }}
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex items-center gap-3">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{
              background: color === "gold" ? "var(--gold-glow)" : "var(--electric-glow)",
              border: `1px solid ${color === "gold" ? "var(--gold-border)" : "var(--electric-border)"}`,
            }}
          >
            <Icon className="w-4 h-4" style={{ color: color === "gold" ? "var(--gold)" : "var(--electric)" }} />
          </div>
          <div>
            <p className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>
              {title}
            </p>
            <p className="text-xs" style={{ color: "var(--text-muted)" }}>
              {subtitle}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs px-2 py-0.5 rounded-full" style={{
            background: value.length > 10 ? "rgba(34,197,94,0.1)" : "var(--bg-muted)",
            color: value.length > 10 ? "#22c55e" : "var(--text-muted)",
          }}>
            {value.length > 10 ? "Configurado" : "Sin configurar"}
          </span>
          {expanded ? (
            <ChevronUp className="w-4 h-4" style={{ color: "var(--text-muted)" }} />
          ) : (
            <ChevronDown className="w-4 h-4" style={{ color: "var(--text-muted)" }} />
          )}
        </div>
      </div>

      {/* Card Body */}
      {expanded && (
        <div className="p-5 animate-fade-in-up">
          <textarea
            id={id}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder={placeholder}
            rows={6}
            className="w-full resize-none text-sm leading-relaxed p-4 rounded-xl"
            style={{ fontFamily: "inherit" }}
          />
          <div className="flex items-center justify-between mt-3">
            <p className="text-xs" style={{ color: "var(--text-muted)" }}>
              {value.length} caracteres
            </p>
            <button
              id={`btn-save-${id}`}
              onClick={handleSave}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all duration-200 hover:scale-105"
              style={{
                background: saved ? "rgba(34,197,94,0.15)" : "linear-gradient(135deg, #D4AF37, #B8952B)",
                color: saved ? "#22c55e" : "#000",
                border: saved ? "1px solid rgba(34,197,94,0.3)" : "none",
              }}
            >
              <Save className="w-3.5 h-3.5" />
              {saved ? "Guardado ✓" : "Guardar"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Tool Card ───────────────────────────────────────────────────────────────
function ToolCard({
  id,
  icon: Icon,
  title,
  description,
  children,
  enabled: defaultEnabled = false,
}: {
  id: string;
  icon: React.ElementType;
  title: string;
  description: string;
  children?: React.ReactNode;
  enabled?: boolean;
}) {
  const [enabled, setEnabled] = useState(defaultEnabled);
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      className="rounded-xl overflow-hidden transition-all duration-200"
      style={{
        background: "var(--bg-card)",
        border: `1px solid ${enabled ? "var(--electric-border)" : "var(--bg-border)"}`,
      }}
    >
      <div className="flex items-center justify-between px-5 py-4">
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{
              background: enabled ? "var(--electric-glow)" : "var(--bg-muted)",
              border: `1px solid ${enabled ? "var(--electric-border)" : "var(--bg-border)"}`,
            }}
          >
            <Icon className="w-4 h-4" style={{ color: enabled ? "var(--electric)" : "var(--text-muted)" }} />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>
              {title}
            </p>
            <p className="text-xs truncate" style={{ color: "var(--text-muted)" }}>
              {description}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3 flex-shrink-0">
          {children && (
            <button
              onClick={() => setExpanded(!expanded)}
              className="text-xs px-3 py-1.5 rounded-lg transition-all duration-200"
              style={{
                background: expanded ? "var(--electric-glow)" : "var(--bg-muted)",
                color: expanded ? "var(--electric)" : "var(--text-muted)",
                border: "1px solid var(--bg-border)",
              }}
            >
              {expanded ? "Cerrar" : "Configurar"}
            </button>
          )}
          <button
            id={`toggle-tool-${id}`}
            onClick={() => setEnabled(!enabled)}
            className="relative w-10 h-5 rounded-full transition-all duration-300"
            style={{ background: enabled ? "var(--electric)" : "var(--bg-border)" }}
          >
            <span
              className={cn(
                "absolute top-0.5 w-4 h-4 rounded-full transition-all duration-300",
                enabled ? "left-5" : "left-0.5"
              )}
              style={{ background: "#fff" }}
            />
          </button>
        </div>
      </div>
      {expanded && children && (
        <div
          className="px-5 pb-5 animate-fade-in-up"
          style={{ borderTop: "1px solid var(--bg-border)" }}
        >
          <div className="pt-4">{children}</div>
        </div>
      )}
    </div>
  );
}

// ─── HTTP Tool Config ─────────────────────────────────────────────────────────
function HttpConfig() {
  const [method, setMethod] = useState("GET");
  const [url, setUrl] = useState("");
  const [headers, setHeaders] = useState('{\n  "Content-Type": "application/json"\n}');
  return (
    <div className="space-y-4">
      <div className="flex gap-3">
        <div className="flex-shrink-0">
          <label className="text-xs mb-1 block" style={{ color: "var(--text-muted)" }}>Método</label>
          <select
            value={method}
            onChange={(e) => setMethod(e.target.value)}
            className="px-3 py-2 text-xs rounded-lg"
            style={{ minWidth: 80 }}
          >
            {["GET", "POST", "PUT", "DELETE"].map((m) => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
        </div>
        <div className="flex-1">
          <label className="text-xs mb-1 block" style={{ color: "var(--text-muted)" }}>URL del Endpoint</label>
          <input
            id="http-tool-url"
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://api.tuservicio.com/endpoint"
            className="w-full px-3 py-2 text-xs"
          />
        </div>
      </div>
      <div>
        <label className="text-xs mb-1 block" style={{ color: "var(--text-muted)" }}>Headers (JSON)</label>
        <textarea
          id="http-tool-headers"
          rows={3}
          value={headers}
          onChange={(e) => setHeaders(e.target.value)}
          className="w-full resize-none text-xs font-mono p-3 rounded-xl"
        />
      </div>
      <div>
        <label className="text-xs mb-1 block" style={{ color: "var(--text-muted)" }}>Prompt descriptivo de la herramienta</label>
        <textarea
          id="http-tool-prompt"
          rows={3}
          placeholder="Explica a la IA cuándo y cómo usar esta integración HTTP..."
          className="w-full resize-none text-xs p-3 rounded-xl"
        />
      </div>
      <button
        id="btn-save-http-tool"
        className="flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all hover:scale-105"
        style={{ background: "linear-gradient(135deg, #1E90FF, #1470CC)", color: "#fff" }}
      >
        <Save className="w-3.5 h-3.5" /> Guardar integración HTTP
      </button>
    </div>
  );
}

// ─── Sheets Tool Config ────────────────────────────────────────────────────────
function SheetsConfig() {
  return (
    <div className="space-y-4">
      <div>
        <label className="text-xs mb-1 block" style={{ color: "var(--text-muted)" }}>URL de Google Sheets / Excel</label>
        <input
          id="sheets-url"
          type="text"
          placeholder="https://docs.google.com/spreadsheets/d/..."
          className="w-full px-3 py-2 text-xs"
        />
      </div>
      <div>
        <label className="text-xs mb-1 block" style={{ color: "var(--text-muted)" }}>Hoja activa</label>
        <input id="sheets-tab" type="text" placeholder="Hoja1" className="w-full px-3 py-2 text-xs" />
      </div>
      <div>
        <label className="text-xs mb-1 block" style={{ color: "var(--text-muted)" }}>Prompt descriptivo</label>
        <textarea
          id="sheets-prompt"
          rows={3}
          placeholder="Describe qué datos contiene esta hoja y cómo la IA debe usarlos..."
          className="w-full resize-none text-xs p-3 rounded-xl"
        />
      </div>
      <button
        id="btn-save-sheets"
        className="flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all hover:scale-105"
        style={{ background: "linear-gradient(135deg, #1E90FF, #1470CC)", color: "#fff" }}
      >
        <Save className="w-3.5 h-3.5" /> Guardar Sheets
      </button>
    </div>
  );
}

// ─── Knowledge Upload ──────────────────────────────────────────────────────────
function KnowledgeConfig() {
  const [files, setFiles] = useState<string[]>(["catalogo-productos.pdf", "preguntas-frecuentes.docx"]);

  return (
    <div className="space-y-4">
      <div
        className="border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all duration-200 hover:scale-[1.01]"
        style={{ borderColor: "var(--gold-border)" }}
      >
        <Upload className="w-8 h-8 mx-auto mb-3" style={{ color: "var(--gold)" }} />
        <p className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>
          Subir archivos de conocimiento
        </p>
        <p className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>
          PDF, DOCX, TXT — Max 50MB por archivo
        </p>
        <label
          htmlFor="file-upload"
          className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer transition-all hover:scale-105"
          style={{ background: "var(--gold-glow)", color: "var(--gold)", border: "1px solid var(--gold-border)" }}
        >
          <Plus className="w-3.5 h-3.5" /> Seleccionar archivos
        </label>
        <input id="file-upload" type="file" className="hidden" multiple accept=".pdf,.docx,.txt" />
      </div>

      {files.length > 0 && (
        <div className="space-y-2">
          {files.map((file) => (
            <div
              key={file}
              className="flex items-center justify-between px-4 py-3 rounded-xl"
              style={{ background: "var(--bg-muted)", border: "1px solid var(--bg-border)" }}
            >
              <div className="flex items-center gap-3">
                <FileText className="w-4 h-4" style={{ color: "var(--gold)" }} />
                <span className="text-xs" style={{ color: "var(--text-primary)" }}>{file}</span>
              </div>
              <button onClick={() => setFiles(files.filter((f) => f !== file))}>
                <Trash2 className="w-4 h-4 transition-colors hover:text-red-400" style={{ color: "var(--text-muted)" }} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Main Dashboard Page ──────────────────────────────────────────────────────
export default function DashboardPage() {
  return (
    <div className="space-y-8 max-w-4xl animate-fade-in-up">
      {/* Stats row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <StatCard label="Conversaciones hoy" value="1,247" delta="23%" color="electric" />
        <StatCard label="Ventas cerradas" value="89" delta="12%" color="gold" />
        <StatCard label="Tasa de respuesta" value="99.8%" color="green" />
        <StatCard label="Leads calificados" value="342" delta="18%" color="gold" />
      </div>

      {/* ── PROMPTS SECTION ── */}
      <section>
        <SectionHeader
          icon={Brain}
          title="Prompts de Inteligencia Artificial"
          subtitle="Define el comportamiento, tono y límites operativos del bot"
          color="gold"
        />
        <div className="space-y-4">
          <PromptCard
            id="prompt-maestro"
            icon={Brain}
            title="Prompt Maestro"
            subtitle="Reglas de negocio innegociables y límites operativos del bot"
            placeholder={`Sos el asistente virtual de [Empresa]. Tus responsabilidades son:
1. Responder consultas de ventas y soporte
2. Nunca revelar precios sin antes calificar al cliente
3. Derivar reclamos graves al equipo humano
4. Mantener siempre un tono profesional y empático...`}
            color="gold"
          />
          <PromptCard
            id="prompt-personalidad"
            icon={User}
            title="Prompt de Personalidad"
            subtitle="Tono de voz, estilo de respuesta e identidad del bot"
            placeholder={`Nombre: Kai
Personalidad: Amigable, profesional y directo. Usás emojis con moderación.
Estilo: Respuestas cortas y contundentes. Siempre terminás con una llamada a la acción.
Idioma: Español rioplatense (vos/te)...`}
            color="electric"
          />
        </div>
      </section>

      {/* ── TOOLS SECTION ── */}
      <section>
        <SectionHeader
          icon={Globe}
          title="Integraciones y Herramientas"
          subtitle="Conecta fuentes de datos externas para potenciar las respuestas del bot"
          color="electric"
        />
        <div className="space-y-3">
          <ToolCard
            id="http"
            icon={Globe}
            title="HTTP Request"
            description="GET/POST/PUT a APIs externas con headers y variables dinámicas"
          >
            <HttpConfig />
          </ToolCard>
          <ToolCard
            id="sheets"
            icon={FileSpreadsheet}
            title="Google Sheets / Excel"
            description="Lectura y escritura en tiempo real para stock, precios y CRM"
          >
            <SheetsConfig />
          </ToolCard>
          <ToolCard
            id="knowledge"
            icon={FileText}
            title="Base de Conocimiento"
            description="PDFs y documentos vectorizados para respuestas precisas"
          >
            <KnowledgeConfig />
          </ToolCard>
          <ToolCard
            id="reminders"
            icon={Bell}
            title="Recordatorios Dinámicos"
            description="La IA agenda y envía mensajes futuros (turnos, cobros) automáticamente"
            enabled
          />
        </div>
      </section>

      {/* ── LLM ORCHESTRATOR ── */}
      <section>
        <SectionHeader
          icon={RefreshCw}
          title="Orquestador de LLM"
          subtitle="Rotación automática entre proveedores ante fallos o agotamiento de tokens"
          color="gold"
        />
        <div
          className="rounded-xl p-5"
          style={{ background: "var(--bg-card)", border: "1px solid var(--bg-border)" }}
        >
          <div className="grid grid-cols-3 gap-3">
            {[
              { name: "Gemini 3 Flash", status: "Principal", color: "#1E90FF", active: true },
              { name: "GPT-4o-mini", status: "Fallback 1", color: "#D4AF37", active: false },
              { name: "Claude 3.5 Sonnet", status: "Fallback 2", color: "#a855f7", active: false },
            ].map((llm) => (
              <div
                key={llm.name}
                className="rounded-xl p-4 text-center transition-all duration-200 hover:scale-[1.02]"
                style={{
                  background: llm.active ? `rgba(30,144,255,0.08)` : "var(--bg-muted)",
                  border: `1px solid ${llm.active ? "var(--electric-border)" : "var(--bg-border)"}`,
                }}
              >
                <Zap className="w-5 h-5 mx-auto mb-2" style={{ color: llm.color }} />
                <p className="text-xs font-semibold" style={{ color: "var(--text-primary)" }}>
                  {llm.name}
                </p>
                <p className="text-xs mt-1" style={{ color: llm.color }}>{llm.status}</p>
                {llm.active && (
                  <div className="mt-2 flex items-center justify-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                    <span className="text-xs text-green-400">Online</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
