import { useState } from "react";
import { ArrowLeft, Mail, SendHorizonal, CheckCircle2 } from "lucide-react";

interface RecoverPasswordProps {
  onBack: () => void;
}

export function RecoverPassword({ onBack }: RecoverPasswordProps) {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!email.trim()) {
      setError("Por favor, ingresa tu correo electrónico.");
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Ingresa un correo electrónico válido.");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSent(true);
    }, 1500);
  };

  if (sent) {
    return (
      <div className="flex flex-col items-center gap-5 py-4 text-center">
        <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ background: "#dbeafe" }}>
          <CheckCircle2 size={36} style={{ color: "#1a56db" }} />
        </div>
        <div>
          <h2 style={{ color: "#0f1f3d", fontWeight: 700, fontSize: "1.1rem", marginBottom: 8 }}>
            Correo enviado
          </h2>
          <p style={{ color: "#5a718a", fontSize: "0.9rem", lineHeight: 1.6 }}>
            Hemos enviado las instrucciones para restablecer tu contraseña a{" "}
            <span style={{ color: "#1a56db", fontWeight: 600 }}>{email}</span>.
            Revisa tu bandeja de entrada.
          </p>
        </div>
        <button
          type="button"
          onClick={onBack}
          className="mt-2 flex items-center gap-2 py-3 px-6 rounded-xl transition-all"
          style={{
            background: "linear-gradient(135deg, #1a56db 0%, #2563eb 100%)",
            color: "#ffffff",
            fontWeight: 700,
            fontSize: "0.95rem",
            border: "none",
            cursor: "pointer",
            boxShadow: "0 4px 14px rgba(26,86,219,0.35)",
          }}
        >
          <ArrowLeft size={16} />
          Volver al Login
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      {/* Back button */}
      <button
        type="button"
        onClick={onBack}
        className="flex items-center gap-1.5 transition-colors w-fit"
        style={{ color: "#1a56db", fontWeight: 600, fontSize: "0.87rem", background: "none", border: "none", cursor: "pointer", padding: 0 }}
        onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "#0f2460")}
        onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "#1a56db")}
      >
        <ArrowLeft size={15} />
        Volver al login
      </button>

      <div>
        <h2 style={{ color: "#0f1f3d", fontWeight: 700, fontSize: "1.15rem", marginBottom: 6 }}>
          Recuperar contraseña
        </h2>
        <p style={{ color: "#5a718a", fontSize: "0.9rem", lineHeight: 1.6 }}>
          Ingresa tu correo electrónico registrado y te enviaremos las instrucciones para restablecer tu contraseña.
        </p>
      </div>

      {/* Email */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="email" style={{ color: "#1e3a6e", fontWeight: 600, fontSize: "0.9rem" }}>
          Correo electrónico
        </label>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-400 pointer-events-none">
            <Mail size={18} />
          </span>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="ejemplo@perenetransport.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-xl border outline-none transition-all"
            style={{
              background: "#f0f5ff",
              border: "1.5px solid #c7d8f5",
              color: "#0f1f3d",
              fontSize: "0.95rem",
            }}
            onFocus={(e) => {
              e.target.style.border = "1.5px solid #1a56db";
              e.target.style.boxShadow = "0 0 0 3px rgba(26,86,219,0.12)";
            }}
            onBlur={(e) => {
              e.target.style.border = "1.5px solid #c7d8f5";
              e.target.style.boxShadow = "none";
            }}
          />
        </div>
      </div>

      {/* Error */}
      {error && (
        <div
          className="rounded-lg px-4 py-2.5 text-sm"
          style={{ background: "#fff0f3", border: "1px solid #fca5a5", color: "#b91c1c" }}
        >
          {error}
        </div>
      )}

      {/* Botón enviar */}
      <button
        type="submit"
        disabled={loading}
        className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl transition-all"
        style={{
          background: loading ? "#93b4d4" : "linear-gradient(135deg, #1a56db 0%, #2563eb 100%)",
          color: "#ffffff",
          fontWeight: 700,
          fontSize: "1rem",
          border: "none",
          cursor: loading ? "not-allowed" : "pointer",
          boxShadow: loading ? "none" : "0 4px 14px rgba(26,86,219,0.4)",
        }}
        onMouseEnter={(e) => {
          if (!loading) {
            (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 6px 20px rgba(26,86,219,0.5)";
            (e.currentTarget as HTMLButtonElement).style.transform = "translateY(-1px)";
          }
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 4px 14px rgba(26,86,219,0.4)";
          (e.currentTarget as HTMLButtonElement).style.transform = "translateY(0)";
        }}
      >
        {loading ? (
          <>
            <span className="inline-block w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
            Enviando...
          </>
        ) : (
          <>
            <SendHorizonal size={18} />
            Enviar instrucciones
          </>
        )}
      </button>
    </form>
  );
}
