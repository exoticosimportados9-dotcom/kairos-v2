"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Globe, Zap, Shield, TrendingUp } from "lucide-react";


export default function LoginPage() {
  const [loading, setLoading] = useState(false);

  const handleGoogleLogin = async () => {
    setLoading(true);
    const supabase = createClient();
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    });
    setLoading(false);
  };

  return (
    <main className="min-h-screen flex items-center justify-center relative overflow-hidden"
      style={{ background: "var(--bg-primary)" }}>

      {/* Ambient background glows */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full opacity-10"
          style={{ background: "radial-gradient(circle, #D4AF37 0%, transparent 70%)" }} />
        <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full opacity-10"
          style={{ background: "radial-gradient(circle, #1E90FF 0%, transparent 70%)" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full opacity-5"
          style={{ background: "radial-gradient(circle, #D4AF37 0%, transparent 60%)" }} />
      </div>

      {/* Grid pattern */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(212,175,55,0.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(212,175,55,0.5) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }} />

      <div className="relative z-10 w-full max-w-md px-6 animate-fade-in-up">
        {/* Logo */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center mb-6">
            <div className="relative">
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center glow-gold"
                style={{ background: "linear-gradient(135deg, #D4AF37 0%, #B8952B 100%)" }}>
                <span className="text-black font-bold text-2xl tracking-tight font-outfit">K</span>
              </div>
              <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full animate-pulse-gold"
                style={{ background: "#1E90FF" }} />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-gradient-gold font-outfit tracking-tight">KAIROS</h1>
          <p className="text-sm mt-2" style={{ color: "var(--text-muted)" }}>
            Plataforma de Ventas con Inteligencia Artificial
          </p>
        </div>

        {/* Card */}
        <div className="glass rounded-2xl p-8 animate-scale-in"
          style={{ borderColor: "var(--gold-border)", border: "1px solid var(--gold-border)" }}>

          <h2 className="text-xl font-semibold text-center mb-2" style={{ color: "var(--text-primary)" }}>
            Iniciar Sesión
          </h2>
          <p className="text-center text-sm mb-8" style={{ color: "var(--text-secondary)" }}>
            Ingresa a tu panel de control corporativo
          </p>

          {/* Google Login Button */}
          <button
            id="btn-google-login"
            onClick={handleGoogleLogin}
            disabled={loading}
            className="w-full flex items-center justify-center gap-3 py-4 px-6 rounded-xl font-semibold text-sm transition-all duration-300 group relative overflow-hidden"
            style={{
              background: "linear-gradient(135deg, #D4AF37 0%, #B8952B 100%)",
              color: "#000000",
            }}
          >
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ background: "linear-gradient(135deg, #E8C547 0%, #D4AF37 100%)" }} />
            {loading ? (
              <div className="relative flex items-center gap-3">
                <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                <span>Conectando...</span>
              </div>
            ) : (
              <div className="relative flex items-center gap-3">
                <Globe className="w-5 h-5" />
                <span>Continuar con Google</span>
              </div>
            )}
          </button>

          <div className="mt-6 flex items-center gap-3">
            <div className="flex-1 h-px" style={{ background: "var(--bg-border)" }} />
            <span className="text-xs" style={{ color: "var(--text-muted)" }}>acceso seguro</span>
            <div className="flex-1 h-px" style={{ background: "var(--bg-border)" }} />
          </div>

          {/* Features */}
          <div className="mt-6 grid grid-cols-3 gap-3">
            {[
              { icon: Zap, label: "IA 24/7", color: "#D4AF37" },
              { icon: Shield, label: "Seguro", color: "#1E90FF" },
              { icon: TrendingUp, label: "Escalable", color: "#22c55e" },
            ].map(({ icon: Icon, label, color }) => (
              <div key={label} className="flex flex-col items-center gap-2 py-3 rounded-xl"
                style={{ background: "var(--bg-secondary)", border: "1px solid var(--bg-border)" }}>
                <Icon className="w-4 h-4" style={{ color }} />
                <span className="text-xs" style={{ color: "var(--text-muted)" }}>{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-xs mt-6" style={{ color: "var(--text-muted)" }}>
          +15 integraciones con e-commerce, ERPs y APIs
        </p>
        <p className="text-center text-xs mt-2" style={{ color: "var(--text-muted)" }}>
          © 2026 Grupo Kairos. La IA más avanzada de LATAM.
        </p>
      </div>
    </main>
  );
}
