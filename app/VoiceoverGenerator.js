"use client";

import { useState, useRef } from "react";

const angleColors = {
  "Direct Response / Problem-Solution": { bg: "#FF4D4D", label: "🎯 PROBLEM-SOLUTION" },
  "UGC / Social Proof Style": { bg: "#00C48C", label: "👤 UGC STYLE" },
  "Authority / High-Status": { bg: "#FFB800", label: "👑 AUTHORITY" },
};

export default function VoiceoverGenerator() {
  const [productInput, setProductInput] = useState("");
  const [scripts, setScripts] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copiedIdx, setCopiedIdx] = useState(null);
  const textareaRef = useRef(null);

  const charCount = (text) => text?.length || 0;

  const handleGenerate = async () => {
    if (!productInput.trim()) {
      setError("Te rog introdu descrierea produsului sau link-ul!");
      return;
    }
    setError("");
    setLoading(true);
    setScripts(null);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productInput }),
      });

      const data = await response.json();

      if (!response.ok || data.error) {
        setError(data.error || "Eroare la generare. Încearcă din nou!");
        return;
      }

      setScripts(data.scripts);
    } catch (err) {
      setError("Eroare de conexiune. Verifică internetul și încearcă din nou!");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = (text, idx) => {
    navigator.clipboard.writeText(text);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 2000);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0A0A0F",
        color: "#F0F0F0",
        fontFamily: "'Syne', sans-serif",
        padding: "0",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background grid */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 0,
          backgroundImage: `
            linear-gradient(rgba(255,77,77,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,77,77,0.04) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
          pointerEvents: "none",
        }}
      />
      {/* Glow blobs */}
      <div
        style={{
          position: "fixed",
          top: "-200px",
          left: "-200px",
          width: "600px",
          height: "600px",
          background: "radial-gradient(circle, rgba(255,77,77,0.08) 0%, transparent 70%)",
          zIndex: 0,
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "fixed",
          bottom: "-200px",
          right: "-200px",
          width: "600px",
          height: "600px",
          background: "radial-gradient(circle, rgba(255,184,0,0.06) 0%, transparent 70%)",
          zIndex: 0,
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 1,
          maxWidth: "820px",
          margin: "0 auto",
          padding: "48px 24px 80px",
        }}
      >
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "52px" }}>
          <div
            style={{
              display: "inline-block",
              background: "linear-gradient(135deg, #FF4D4D, #FFB800)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              fontSize: "11px",
              fontWeight: "800",
              letterSpacing: "4px",
              textTransform: "uppercase",
              marginBottom: "12px",
            }}
          >
            ⚡ AI VOICEOVER GENERATOR
          </div>
          <h1
            style={{
              fontSize: "clamp(32px, 6vw, 56px)",
              fontWeight: "900",
              lineHeight: "1.05",
              margin: "0 0 16px",
              background: "linear-gradient(180deg, #FFFFFF 0%, #888888 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              letterSpacing: "-1.5px",
            }}
          >
            Scripturi care
            <br />
            <span
              style={{
                background: "linear-gradient(90deg, #FF4D4D, #FFB800)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              opresc scroll-ul.
            </span>
          </h1>
          <p
            style={{
              color: "#666",
              fontSize: "15px",
              margin: 0,
              maxWidth: "420px",
              marginInline: "auto",
              lineHeight: "1.6",
            }}
          >
            Generează 3 variante de voice-over optimizate pentru ElevenLabs, TikTok & Meta Ads
            — în 10 secunde.
          </p>
        </div>

        {/* Input card */}
        <div
          style={{
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: "20px",
            padding: "28px",
            marginBottom: "28px",
            backdropFilter: "blur(12px)",
          }}
        >
          <label
            style={{
              fontSize: "11px",
              fontWeight: "700",
              letterSpacing: "3px",
              color: "#FF4D4D",
              textTransform: "uppercase",
              display: "block",
              marginBottom: "12px",
            }}
          >
            Descrie produsul tău
          </label>
          <textarea
            ref={textareaRef}
            value={productInput}
            onChange={(e) => setProductInput(e.target.value)}
            placeholder={`Ex: Cremă anti-îmbătrânire cu retinol 0.5% și acid hialuronic. Preț: 149 lei. Rezultate vizibile în 14 zile. Fabricată în Franța. Link: https://...`}
            rows={5}
            style={{
              width: "100%",
              boxSizing: "border-box",
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "12px",
              color: "#F0F0F0",
              fontSize: "14px",
              lineHeight: "1.7",
              padding: "16px",
              resize: "vertical",
              outline: "none",
              fontFamily: "inherit",
              transition: "border-color 0.2s",
            }}
            onFocus={(e) => (e.target.style.borderColor = "rgba(255,77,77,0.5)")}
            onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
          />
          {error && (
            <p style={{ color: "#FF4D4D", fontSize: "13px", marginTop: "8px", marginBottom: 0 }}>
              ⚠ {error}
            </p>
          )}

          <button
            onClick={handleGenerate}
            disabled={loading}
            style={{
              marginTop: "18px",
              width: "100%",
              background: loading
                ? "rgba(255,77,77,0.3)"
                : "linear-gradient(135deg, #FF4D4D 0%, #FF8C00 100%)",
              border: "none",
              borderRadius: "12px",
              color: "#fff",
              fontFamily: "inherit",
              fontSize: "15px",
              fontWeight: "800",
              letterSpacing: "1px",
              textTransform: "uppercase",
              padding: "18px 32px",
              cursor: loading ? "not-allowed" : "pointer",
              transition: "all 0.2s",
            }}
          >
            {loading ? (
              <span
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "10px",
                }}
              >
                <span style={{ display: "inline-block", animation: "spin 1s linear infinite" }}>
                  ⏳
                </span>
                Generez scripturi...
              </span>
            ) : (
              "⚡ Generează 3 Scripturi"
            )}
          </button>
        </div>

        {/* Loading skeleton */}
        {loading && (
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.06)",
                  borderRadius: "20px",
                  padding: "28px",
                  animation: "pulse 1.5s ease-in-out infinite",
                  animationDelay: `${i * 0.2}s`,
                }}
              >
                <div
                  style={{
                    height: "12px",
                    background: "rgba(255,255,255,0.07)",
                    borderRadius: "6px",
                    width: "40%",
                    marginBottom: "16px",
                  }}
                />
                <div
                  style={{
                    height: "8px",
                    background: "rgba(255,255,255,0.05)",
                    borderRadius: "4px",
                    marginBottom: "8px",
                  }}
                />
                <div
                  style={{
                    height: "8px",
                    background: "rgba(255,255,255,0.05)",
                    borderRadius: "4px",
                    width: "85%",
                    marginBottom: "8px",
                  }}
                />
                <div
                  style={{
                    height: "8px",
                    background: "rgba(255,255,255,0.05)",
                    borderRadius: "4px",
                    width: "70%",
                  }}
                />
              </div>
            ))}
          </div>
        )}

        {/* Scripts output */}
        {scripts && !loading && (
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            {scripts.map((script, idx) => {
              const meta = angleColors[script.angle] || { bg: "#666", label: script.angle };
              const chars = charCount(script.text);
              return (
                <div
                  key={idx}
                  style={{
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    borderRadius: "20px",
                    overflow: "hidden",
                    transition: "transform 0.15s, box-shadow 0.15s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-2px)";
                    e.currentTarget.style.boxShadow = "0 12px 40px rgba(0,0,0,0.4)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  {/* Card header */}
                  <div
                    style={{
                      background: meta.bg,
                      padding: "12px 24px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <div>
                      <span
                        style={{
                          fontSize: "11px",
                          fontWeight: "800",
                          letterSpacing: "2px",
                          color: "#fff",
                        }}
                      >
                        {meta.label}
                      </span>
                      <span
                        style={{
                          fontSize: "11px",
                          color: "rgba(255,255,255,0.7)",
                          marginLeft: "12px",
                        }}
                      >
                        {script.variant}
                      </span>
                    </div>
                    <span
                      style={{
                        fontSize: "11px",
                        color: "rgba(255,255,255,0.85)",
                        background: "rgba(0,0,0,0.2)",
                        borderRadius: "20px",
                        padding: "3px 10px",
                        fontWeight: "700",
                      }}
                    >
                      {chars} chr
                    </span>
                  </div>

                  <div style={{ padding: "24px 28px" }}>
                    <p
                      style={{
                        fontSize: "12px",
                        color: "#666",
                        marginTop: 0,
                        marginBottom: "14px",
                        fontStyle: "italic",
                      }}
                    >
                      {script.description}
                    </p>
                    <p
                      style={{
                        fontSize: "15px",
                        lineHeight: "1.85",
                        color: "#E8E8E8",
                        margin: "0 0 20px",
                        whiteSpace: "pre-wrap",
                      }}
                    >
                      {script.text}
                    </p>
                    <button
                      onClick={() => handleCopy(script.text, idx)}
                      style={{
                        background:
                          copiedIdx === idx
                            ? "rgba(0,196,140,0.15)"
                            : "rgba(255,255,255,0.06)",
                        border: `1px solid ${
                          copiedIdx === idx
                            ? "rgba(0,196,140,0.4)"
                            : "rgba(255,255,255,0.1)"
                        }`,
                        borderRadius: "8px",
                        color: copiedIdx === idx ? "#00C48C" : "#999",
                        fontSize: "12px",
                        fontWeight: "700",
                        letterSpacing: "1px",
                        textTransform: "uppercase",
                        padding: "10px 20px",
                        cursor: "pointer",
                        fontFamily: "inherit",
                        transition: "all 0.2s",
                      }}
                    >
                      {copiedIdx === idx ? "✓ Copiat!" : "Copiază Scriptul"}
                    </button>
                  </div>
                </div>
              );
            })}

            {/* Regenerate */}
            <button
              onClick={handleGenerate}
              style={{
                background: "transparent",
                border: "1px solid rgba(255,77,77,0.3)",
                borderRadius: "12px",
                color: "#FF4D4D",
                fontSize: "13px",
                fontWeight: "700",
                letterSpacing: "1px",
                textTransform: "uppercase",
                padding: "14px 24px",
                cursor: "pointer",
                fontFamily: "inherit",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.background = "rgba(255,77,77,0.08)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.background = "transparent")
              }
            >
              ↻ Regenerează Variante Noi
            </button>
          </div>
        )}
      </div>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 0.6; }
          50% { opacity: 1; }
        }
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #0A0A0F; }
        ::-webkit-scrollbar-thumb { background: rgba(255,77,77,0.3); border-radius: 3px; }
      `}</style>
    </div>
  );
}
