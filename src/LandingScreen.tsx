import { useState, useEffect } from "react";
import {
  FileText,
  BarChart3,
  Table2,
  StickyNote,
  Sun,
  Moon,
} from "lucide-react";

const atlasLogo = "/atlas-logo.png";

interface FileCard {
  id: string;
  icon: typeof FileText;
  label: string;
  x: number;
  y: number;
  rotate: number;
}

const files: FileCard[] = [
  {
    id: "1",
    icon: FileText,
    label: "Report.pdf",
    x: -280,
    y: -150,
    rotate: -12,
  },
  {
    id: "2",
    icon: BarChart3,
    label: "Analytics",
    x: 300,
    y: -120,
    rotate: 15,
  },
  {
    id: "3",
    icon: Table2,
    label: "Data.xlsx",
    x: -250,
    y: 140,
    rotate: -8,
  },
  {
    id: "4",
    icon: StickyNote,
    label: "Notes",
    x: 280,
    y: 160,
    rotate: 18,
  },
  {
    id: "5",
    icon: FileText,
    label: "Proposal",
    x: 0,
    y: -200,
    rotate: -5,
  },
  {
    id: "6",
    icon: BarChart3,
    label: "Metrics",
    x: -320,
    y: 20,
    rotate: 10,
  },
];

interface LandingScreenProps {
  onComplete: () => void;
  darkMode: boolean;
  onThemeChange: (dark: boolean) => void;
}

type Step =
  | "animation"
  | "email"
  | "code"
  | "sending"
  | "verified"
  | "loading";

export default function LandingScreen({
  onComplete,
  darkMode,
  onThemeChange,
}: LandingScreenProps) {
  const [step, setStep] = useState<Step>("animation");
  const [email, setEmail] = useState("");
  const [codeDigits, setCodeDigits] = useState<string[]>(["", "", "", "", "", ""]);

  useEffect(() => {
    if (step === "animation") {
      const timer = setTimeout(() => setStep("email"), 5000);
      return () => clearTimeout(timer);
    }
  }, [step]);

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setStep("sending");
      setTimeout(() => setStep("code"), 1500);
    }
  };

  const triggerVerification = () => {
    setStep("verified");
    setTimeout(() => {
      setStep("loading");
      setTimeout(onComplete, 400);
    }, 1200);
  };

  const handleCodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const fullCode = codeDigits.join("");
    if (fullCode.length === 6) triggerVerification();
  };

  const handleCodeInput = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;

    const newDigits = [...codeDigits];
    newDigits[index] = value.slice(-1);
    setCodeDigits(newDigits);

    if (value && index < 5) {
      const nextInput = document.getElementById(`code-${index + 1}`);
      nextInput?.focus();
    } else if (value && newDigits.join("").length === 6) {
      triggerVerification();
    }
  };

  const handleCodeKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !codeDigits[index] && index > 0) {
      const prevInput = document.getElementById(`code-${index - 1}`);
      prevInput?.focus();
    }
  };

  const handleCodePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").slice(0, 6);
    const digits = pastedData.split("").filter((char) => /^\d$/.test(char));

    const newDigits = [...codeDigits];
    digits.forEach((digit, i) => {
      if (i < 6) newDigits[i] = digit;
    });
    setCodeDigits(newDigits);

    const focusIndex = Math.min(digits.length, 5);
    document.getElementById(`code-${focusIndex}`)?.focus();

    if (newDigits.join("").length === 6) triggerVerification();
  };

  // --- Light mode classes ---
  const light = {
    root: "fixed inset-0 overflow-hidden bg-background",
    toggle:
      "absolute top-5 right-5 z-30 p-2.5 rounded-xl bg-card border border-border text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors shadow-sm",
    primaryBtn:
      "w-full py-4 rounded-xl font-semibold text-sm hover:scale-[1.02] active:scale-[0.98] transition-transform shadow-lg bg-black text-white shadow-black/10",
    primaryBtnDisabled:
      "disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100",
    emailInput:
      "peer w-full px-5 py-4 rounded-xl focus:outline-none text-sm transition-all placeholder-transparent bg-muted/30 text-foreground border border-border/50 focus:border-foreground/40 focus:bg-muted/40",
    codeInput:
      "w-12 h-14 rounded-xl focus:outline-none text-xl font-mono text-center transition-all bg-muted/30 text-foreground border border-border/50 focus:border-foreground/40 focus:bg-muted/40",
    inputLabel:
      "absolute left-5 -top-2.5 bg-card px-2 text-[10px] font-semibold uppercase tracking-wider peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-focus:-top-2.5 peer-focus:text-[10px] peer-focus:uppercase peer-focus:tracking-wider transition-all text-muted-foreground peer-placeholder-shown:text-muted-foreground/50 peer-focus:text-muted-foreground",
    tagline: "text-[10px] text-muted-foreground/60 tracking-[0.2em] uppercase font-medium",
    footer: "text-center text-[10px] text-muted-foreground/40 mt-8 leading-relaxed",
    logo: "w-44 h-auto object-contain mb-3",
    logoLaptop: "w-[200px] h-auto object-contain mb-3",
  };

  // --- Dark mode classes ---
  const dark = {
    root: "fixed inset-0 overflow-hidden dark-theme-bg",
    toggle:
      "absolute top-5 right-5 z-30 p-2.5 rounded-xl bg-card border border-border text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors shadow-[0_4px_14px_var(--hover-tint)] hover:shadow-[0_6px_20px_var(--hover-tint)]",
    primaryBtn:
      "w-full py-4 rounded-xl font-semibold text-sm hover:scale-[1.02] active:scale-[0.98] transition-transform shadow-lg bg-white text-[rgb(23,23,67)] shadow-[0_4px_14px_rgba(255,255,255,0.15)] hover:shadow-[0_6px_24px_rgba(255,255,255,0.2)]",
    primaryBtnDisabled:
      "disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100",
    emailInput:
      "peer w-full px-5 py-4 rounded-xl focus:outline-none text-sm transition-all placeholder-transparent bg-white text-[rgb(23,23,67)] border border-gray-200 focus:border-[#334155] focus:ring-2 focus:ring-[#334155]/25 focus:bg-white placeholder:text-gray-400",
    codeInput:
      "w-12 h-14 rounded-xl focus:outline-none text-xl font-mono text-center transition-all bg-white text-[rgb(23,23,67)] border border-gray-200 focus:border-[#334155] focus:ring-2 focus:ring-[#334155]/25",
    inputLabel:
      "absolute left-5 -top-2.5 bg-card px-2 text-[10px] font-semibold uppercase tracking-wider peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-focus:-top-2.5 peer-focus:text-[10px] peer-focus:uppercase peer-focus:tracking-wider transition-all text-muted-foreground peer-placeholder-shown:text-muted-foreground/50 peer-focus:text-muted-foreground",
    tagline: "text-[10px] text-muted-foreground tracking-[0.2em] uppercase font-medium",
    footer: "text-center text-[10px] text-muted-foreground mt-8 leading-relaxed opacity-90",
    logo: "w-44 h-auto object-contain mb-3 invert",
    logoLaptop: "w-[200px] h-auto object-contain mb-3 invert",
  };

  const t = darkMode ? dark : light;

  return (
    <div className={t.root}>
      {darkMode && (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 80% 50% at 20% 40%, rgba(51, 65, 85, 0.15) 0%, transparent 50%), radial-gradient(ellipse 60% 40% at 80% 60%, rgba(51, 65, 85, 0.08) 0%, transparent 50%)",
          }}
        />
      )}

      <button
        type="button"
        onClick={() => onThemeChange(!darkMode)}
        className={t.toggle}
        aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
      >
        {darkMode ? (
          <Sun className="w-5 h-5" />
        ) : (
          <Moon className="w-5 h-5" />
        )}
      </button>

      {step === "animation" && (
        <div className="absolute inset-0">
          <div className="absolute inset-x-0 top-[8%] text-center px-8 z-20 headline">
            <h1 className="text-4xl font-bold text-foreground mb-3">
              Information chaos
            </h1>
            <p className="text-lg text-muted-foreground">
              Too many files, no structure
            </p>
          </div>

          <div className="absolute inset-0 flex items-center justify-center">
            {files.map((file, idx) => {
              const Icon = file.icon;

              return (
                <div
                  key={file.id}
                  className="absolute pointer-events-none z-10 file-card"
                  style={
                    {
                      "--start-x": `${file.x}px`,
                      "--start-y": `${file.y}px`,
                      "--start-rotate": `${file.rotate}deg`,
                      "--delay": `${idx * 0.08}s`,
                    } as React.CSSProperties & Record<string, string>
                  }
                >
                  <div className="file-card-inner bg-card border border-border rounded-lg p-4 w-28 shadow-lg">
                    <Icon className="w-6 h-6 text-muted-foreground mx-auto mb-2" />
                    <div className="text-[10px] text-muted-foreground text-center truncate">
                      {file.label}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="absolute inset-0 flex items-center justify-center z-5 laptop">
            <div className="relative">
              <div className="relative">
                <div
                  className="laptop-screen bg-card border-2 border-border rounded-t-2xl shadow-2xl overflow-hidden"
                  style={{ width: "480px", height: "300px" }}
                >
                  <div className={`absolute inset-0 bg-gradient-to-br from-slate-500/5 via-transparent to-slate-500/5 ${darkMode ? "from-slate-400/5 to-slate-500/5" : ""}`} />

                  <div className="absolute inset-0 flex flex-col items-center justify-center logo-content">
                    <img
                      src={atlasLogo}
                      alt="ATLAS"
                      className={t.logoLaptop}
                    />
                    <p className="text-sm text-muted-foreground">
                      Structure from chaos
                    </p>
                  </div>
                </div>

                <div
                  className="border-2 border-t-0 border-border rounded-b-2xl"
                  style={{
                    width: "520px",
                    height: "18px",
                    marginLeft: "-20px",
                    background:
                      "linear-gradient(to bottom, var(--card), var(--muted))",
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {step !== "animation" && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className="w-96"
            style={{ animation: "fadeInUp 0.6s ease both" }}
          >
            <div className="login-card bg-card border border-border rounded-2xl shadow-xl overflow-hidden transition-all duration-500">
              {step === "email" && (
                <div
                  className="flex flex-col transition-opacity duration-300 relative"
                  style={{ animation: "fadeIn 0.4s ease both" }}
                >
                  <div className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none">
                    <div className="absolute top-0 left-0 right-0 h-[2px] border-sweep"></div>
                  </div>

                  <div className="bg-background pt-16 pb-10">
                    <div className="flex flex-col items-center">
                      <img
                        src={atlasLogo}
                        alt="ATLAS"
                        className={t.logo}
                      />
                      <p className={t.tagline}>
                        Linking Structure to Intelligence
                      </p>
                    </div>
                  </div>

                  <div className="px-10 pb-12 pt-6">
                    <form onSubmit={handleEmailSubmit} className="space-y-8">
                      <div className="relative">
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className={t.emailInput}
                          placeholder="you@company.com"
                          id="email"
                          autoFocus
                          required
                        />
                        <label
                          htmlFor="email"
                          className={t.inputLabel}
                        >
                          Email Address
                        </label>
                      </div>

                      <div className="space-y-3">
                        <button
                          type="submit"
                          className={`btn-primary ${t.primaryBtn}`}
                        >
                          Login
                        </button>

                        <button
                          type="button"
                          onClick={onComplete}
                          className="w-full bg-transparent text-muted-foreground py-3 rounded-xl text-xs font-medium hover:text-foreground hover:bg-muted/20 transition-all border border-transparent hover:border-border/30"
                        >
                          View Demo Instead
                        </button>
                      </div>
                    </form>

                    <p className={t.footer}>
                      By continuing, you agree to our terms and conditions
                    </p>
                  </div>
                </div>
              )}

              {step === "sending" && (
                <div
                  className="flex flex-col items-center justify-center py-16 px-8 transition-opacity duration-300"
                  style={{ animation: "fadeIn 0.4s ease both" }}
                >
                  <div className="spinner w-10 h-10 border-[3px] border-muted border-t-foreground rounded-full animate-spin mb-4" />
                  <h2 className="text-lg font-bold text-foreground mb-2">
                    Sending code
                  </h2>
                  <p className="text-sm text-muted-foreground text-center">
                    Check your email for a verification code
                  </p>
                </div>
              )}

              {step === "code" && (
                <div
                  className="flex flex-col gap-8 py-12 px-10 transition-opacity duration-300"
                  style={{ animation: "fadeIn 0.4s ease both" }}
                >
                  <div className="flex flex-col gap-2 items-center">
                    <h1 className="text-lg font-bold text-foreground">
                      Enter verification code
                    </h1>
                    <p className="text-xs text-muted-foreground text-center">
                      We sent a 6-digit code to<br />
                      {email}
                    </p>
                  </div>

                  <form
                    onSubmit={handleCodeSubmit}
                    className="flex flex-col gap-6"
                  >
                    <div className="flex gap-3 justify-center">
                      {codeDigits.map((digit, index) => (
                        <input
                          key={index}
                          type="text"
                          inputMode="numeric"
                          value={digit}
                          onChange={(e) =>
                            handleCodeInput(index, e.target.value)
                          }
                          onKeyDown={(e) => handleCodeKeyDown(index, e)}
                          onPaste={handleCodePaste}
                          className={t.codeInput}
                          maxLength={1}
                          id={`code-${index}`}
                          autoFocus={index === 0}
                          required
                        />
                      ))}
                    </div>

                    <button
                      type="submit"
                      disabled={codeDigits.join("").length !== 6}
                      className={`btn-primary ${t.primaryBtn} ${t.primaryBtnDisabled}`}
                    >
                      Verify & Continue
                    </button>

                    <button
                      type="button"
                      onClick={() => setStep("email")}
                      className="w-full text-xs text-muted-foreground hover:text-foreground transition-colors"
                    >
                      ← Use different email
                    </button>
                  </form>

                  <div className="pt-4 border-t border-border/30">
                    <button
                      onClick={onComplete}
                      className="w-full text-xs text-muted-foreground hover:text-foreground transition-colors text-center py-2"
                    >
                      Skip to demo →
                    </button>
                  </div>
                </div>
              )}

              {step === "verified" && (
                <div
                  className="flex flex-col items-center justify-center py-16 px-8 transition-opacity duration-300"
                  style={{ animation: "fadeIn 0.4s ease both" }}
                >
                  <div
                    className="success-badge w-16 h-16 rounded-full bg-[#10b981]/10 flex items-center justify-center mb-4"
                    style={{
                      animation: "scaleIn 0.3s ease both",
                    }}
                  >
                    <svg
                      className="w-8 h-8 text-[#10b981]"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="2.5"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <h2 className="text-lg font-bold text-foreground mb-2">
                    Verified
                  </h2>
                  <p className="text-sm text-muted-foreground text-center">
                    Logging you in...
                  </p>
                </div>
              )}

              {step === "loading" && (
                <div
                  className="flex flex-col items-center justify-center py-16 px-8 transition-opacity duration-300"
                  style={{ animation: "fadeIn 0.4s ease both" }}
                >
                  <div className="spinner w-10 h-10 border-[3px] border-muted border-t-foreground rounded-full animate-spin mb-4" />
                  <p className="text-sm text-muted-foreground">
                    Loading...
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <style>{`
        /* Dark: base gradient */
        .dark-theme-bg {
          background: linear-gradient(180deg, #0a0f1a 0%, #0c111b 50%, #0e1420 100%);
        }

        /* Dark: frosted file cards */
        .dark .file-card-inner {
          background: rgba(21, 27, 40, 0.85);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          box-shadow: 0 4px 24px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(148, 163, 184, 0.06);
        }

        /* Dark: laptop multi-layer shadow */
        .dark .laptop-screen {
          box-shadow: 0 25px 50px -12px rgba(51, 65, 85, 0.15), 0 40px 80px -20px rgba(51, 65, 85, 0.1), 0 0 0 1px var(--border);
        }

        /* Dark: login card elevation + inner glow */
        .dark .login-card {
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5), 0 0 0 1px var(--border), inset 0 1px 0 rgba(148, 163, 184, 0.06);
        }

        /* Dark: border sweep slate gradient */
        .dark .border-sweep {
          background: linear-gradient(90deg, transparent 0%, rgba(148, 163, 184, 0.4) 50%, transparent 100%);
          opacity: 1;
        }

        /* Dark: success badge glow */
        .dark .success-badge {
          filter: brightness(1.1);
          box-shadow: 0 0 24px rgba(16, 185, 129, 0.35);
        }
        .dark .success-badge svg {
          filter: drop-shadow(0 0 8px rgba(16, 185, 129, 0.4));
        }

        /* Dark: spinner slate + drop-shadow */
        .dark .spinner {
          border-top-color: #cbd5e1;
          filter: drop-shadow(0 0 6px rgba(203, 213, 225, 0.4));
        }

        .headline {
          animation: headlineFade 5s ease both;
        }

        .file-card {
          animation:
            fileFloat 2s ease-in-out infinite,
            fileSwoosh 2s cubic-bezier(0.68, -0.55, 0.27, 1.55) 2s both;
          animation-delay: 0s, calc(2s + var(--delay));
          transform: translate(var(--start-x), var(--start-y)) rotate(var(--start-rotate));
        }

        .laptop {
          animation: laptopSlide 2s cubic-bezier(0.34, 1.56, 0.64, 1) 1.8s both;
        }

        .logo-content {
          animation: fadeIn 0.8s ease 3.5s both;
        }

        .border-sweep {
          background: linear-gradient(90deg,
            transparent 0%,
            var(--muted-foreground) 50%,
            transparent 100%);
          opacity: 0.25;
          width: 200%;
          animation: borderSweep 4s linear infinite;
        }

        @keyframes borderSweep {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0%); }
        }

        @keyframes headlineFade {
          0% { opacity: 0; transform: translateY(-20px); }
          15% { opacity: 1; transform: translateY(0); }
          65% { opacity: 1; transform: translateY(0); }
          85% { opacity: 0; transform: translateY(-10px); }
          100% { opacity: 0; transform: translateY(-10px); }
        }

        @keyframes fileFloat {
          0%, 100% {
            transform: translate(var(--start-x), var(--start-y)) rotate(var(--start-rotate)) translateY(0);
          }
          50% {
            transform: translate(var(--start-x), var(--start-y)) rotate(var(--start-rotate)) translateY(-15px);
          }
        }

        @keyframes fileSwoosh {
          0% {
            transform: translate(var(--start-x), var(--start-y)) rotate(var(--start-rotate)) scale(1);
            opacity: 1;
          }
          100% {
            transform: translate(0, 0) rotate(0deg) scale(0.2);
            opacity: 0;
          }
        }

        @keyframes laptopSlide {
          0% { transform: translateY(100vh); opacity: 0; }
          100% { transform: translateY(0); opacity: 1; }
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes scaleIn {
          0% { transform: scale(0); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  );
}
