import { useState } from "react";
import { Eye, EyeOff, LogIn, User, Lock } from "lucide-react";

interface LoginPanelProps {
  onForgotPassword: () => void;
}

export function LoginPanel({ onForgotPassword }: LoginPanelProps) {
  const [usuario, setUsuario] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!usuario.trim() || !password.trim()) {
      setError("Por favor, completa todos los campos.");
      return;
    }
    setLoading(true);
    // Simulate auth
    setTimeout(() => {
      setLoading(false);
      setError("Credenciales incorrectas. Verifica tu usuario y contraseña.");
    }, 1500);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div>
        <p className="text-center mb-6" style={{ color: "#5a718a", fontSize: "0.95rem" }}>
          Ingresa tus credenciales para acceder al sistema
        </p>
      </div>

      {/* Usuario */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="usuario" style={{ color: "#1e3a6e", fontWeight: 600, fontSize: "0.9rem" }}>
          Usuario
        </label>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-400 pointer-events-none">
            <User size={18} />
          </span>
          <input
            id="usuario"
            type="text"
            autoComplete="username"
            placeholder="Ingresa tu usuario"
            value={usuario}
            onChange={(e) => setUsuario(e.target.value)}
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

      {/* Contraseña */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="password" style={{ color: "#1e3a6e", fontWeight: 600, fontSize: "0.9rem" }}>
          Contraseña
        </label>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-400 pointer-events-none">
            <Lock size={18} />
          </span>
          <input
            id="password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            placeholder="Ingresa tu contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full pl-10 pr-11 py-3 rounded-xl border outline-none transition-all"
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
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-blue-400 hover:text-blue-600 transition-colors"
            tabIndex={-1}
            aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>
      </div>

      {/* Error message */}
      {error && (
        <div
          className="rounded-lg px-4 py-2.5 text-sm"
          style={{ background: "#fff0f3", border: "1px solid #fca5a5", color: "#b91c1c" }}
        >
          {error}
        </div>
      )}

      {/* Botón Iniciar Sesión */}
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
          transform: "translateY(0)",
          transition: "all 0.2s ease",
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
            <span
              className="inline-block w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin"
            />
            Verificando...
          </>
        ) : (
          <>
            <LogIn size={18} />
            Iniciar Sesión
          </>
        )}
      </button>

      {/* Olvidaste tu contraseña */}
      <div className="text-center">
        <button
          type="button"
          onClick={onForgotPassword}
          className="text-sm transition-colors"
          style={{ color: "#1a56db", fontWeight: 600, background: "none", border: "none", cursor: "pointer" }}
          onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "#0f2460")}
          onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "#1a56db")}
        >
          ¿Olvidaste tu contraseña?
        </button>
      </div>
    </form>
  );
}
