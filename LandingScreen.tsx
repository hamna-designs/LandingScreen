import { useState, useEffect } from "react";
import {
  FileText,
  BarChart3,
  Table2,
  StickyNote,
  ArrowRight,
  Link2,
} from "lucide-react";
import atlasLogo from "figma:asset/b94dc2772bd94ac1704800fed66b65b71f089192.png";
import svgPaths from "../imports/svg-qi9d3gmag5";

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
}: LandingScreenProps) {
  const [step, setStep] = useState<Step>("animation");
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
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

  const handleCodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const fullCode = codeDigits.join("");
    if (fullCode.length === 6) {
      setStep("verified");
      setTimeout(() => {
        setStep("loading");
        setTimeout(onComplete, 400);
      }, 1200);
    }
  };

  const handleCodeInput = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return; // Only allow digits

    const newDigits = [...codeDigits];
    newDigits[index] = value.slice(-1); // Only take last character
    setCodeDigits(newDigits);

    // Auto-focus next input
    if (value && index < 5) {
      const nextInput = document.getElementById(`code-${index + 1}`);
      nextInput?.focus();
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
    const digits = pastedData.split("").filter(char => /^\d$/.test(char));
    
    const newDigits = [...codeDigits];
    digits.forEach((digit, i) => {
      if (i < 6) newDigits[i] = digit;
    });
    setCodeDigits(newDigits);

    // Focus last filled input or first empty
    const focusIndex = Math.min(digits.length, 5);
    document.getElementById(`code-${focusIndex}`)?.focus();
  };

  return (
    <div className="fixed inset-0 bg-background overflow-hidden">
      {/* Animation Phase */}
      {step === "animation" && (
        <div className="absolute inset-0">
          {/* Headline */}
          <div className="absolute inset-x-0 top-[8%] text-center px-8 z-20 headline">
            <h1 className="text-4xl font-bold text-foreground mb-3">
              Information chaos
            </h1>
            <p className="text-lg text-muted-foreground">
              Too many files, no structure
            </p>
          </div>

          {/* Files */}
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
                    } as any
                  }
                >
                  <div className="bg-card border border-border rounded-lg p-4 w-28 shadow-lg">
                    <Icon className="w-6 h-6 text-muted-foreground mx-auto mb-2" />
                    <div className="text-[10px] text-muted-foreground text-center truncate">
                      {file.label}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Laptop */}
          <div className="absolute inset-0 flex items-center justify-center z-5 laptop">
            <div className="relative">
              <div className="relative">
                {/* Screen */}
                <div
                  className="bg-card border-2 border-border rounded-t-2xl shadow-2xl overflow-hidden"
                  style={{ width: "480px", height: "300px" }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-slate-500/5 via-transparent to-slate-500/5" />

                  {/* ATLAS logo in screen */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center logo-content">
                    <img
                      src={atlasLogo}
                      alt="ATLAS"
                      className="w-[200px] h-auto object-contain mb-3"
                    />
                    <p className="text-sm text-muted-foreground">
                      Structure from chaos
                    </p>
                  </div>
                </div>

                {/* Base */}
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

      {/* Login Phase */}
      {step !== "animation" && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className="w-96"
            style={{ animation: "fadeInUp 0.6s ease both" }}
          >
            {/* Login Card */}
            <div className="bg-card border border-border rounded-2xl shadow-xl overflow-hidden transition-all duration-500">
              {step === "email" && (
                <div
                  className="flex flex-col transition-opacity duration-300 relative"
                  style={{ animation: "fadeIn 0.4s ease both" }}
                >
                  {/* Animated border sweep */}
                  <div className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none">
                    <div className="absolute top-0 left-0 right-0 h-[2px] border-sweep"></div>
                  </div>

                  {/* Logo section */}
                  <div className="bg-background pt-16 pb-10">
                    <div className="flex flex-col items-center">
                      <img
                        src={atlasLogo}
                        alt="ATLAS"
                        className="w-44 h-auto object-contain mb-3"
                      />
                      <p className="text-[10px] text-muted-foreground/60 tracking-[0.2em] uppercase font-medium">
                        Linking Structure to Intelligence
                      </p>
                    </div>
                  </div>

                  {/* Form section */}
                  <div className="px-10 pb-12 pt-6">
                    <form onSubmit={handleEmailSubmit} className="space-y-8">
                      {/* Input group */}
                      <div className="relative">
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="peer w-full px-5 py-4 bg-muted/30 text-foreground border border-border/50 rounded-xl focus:border-foreground/40 focus:bg-muted/40 focus:outline-none text-sm transition-all placeholder-transparent"
                          placeholder="you@company.com"
                          id="email"
                          autoFocus
                          required
                        />
                        <label
                          htmlFor="email"
                          className="absolute left-5 -top-2.5 bg-card px-2 text-[10px] font-semibold text-muted-foreground uppercase tracking-wider peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:text-muted-foreground/50 peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-focus:-top-2.5 peer-focus:text-[10px] peer-focus:text-muted-foreground peer-focus:uppercase peer-focus:tracking-wider transition-all"
                        >
                          Email Address
                        </label>
                      </div>

                      {/* Action buttons */}
                      <div className="space-y-3">
                        <button
                          type="submit"
                          className="w-full bg-foreground text-background py-4 rounded-xl font-semibold text-sm hover:scale-[1.02] active:scale-[0.98] transition-transform shadow-lg shadow-foreground/10"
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

                    {/* Footer text */}
                    <p className="text-center text-[10px] text-muted-foreground/40 mt-8 leading-relaxed">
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
                  <div className="w-10 h-10 border-3 border-muted border-t-foreground rounded-full animate-spin mb-4" />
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
                  {/* Heading */}
                  <div className="flex flex-col gap-2 items-center">
                    <h1 className="text-lg font-bold text-foreground">
                      Enter verification code
                    </h1>
                    <p className="text-xs text-muted-foreground text-center">
                      We sent a 6-digit code to<br />{email}
                    </p>
                  </div>

                  {/* Form */}
                  <form
                    onSubmit={handleCodeSubmit}
                    className="flex flex-col gap-6"
                  >
                    {/* 6 separate code boxes */}
                    <div className="flex gap-3 justify-center">
                      {codeDigits.map((digit, index) => (
                        <input
                          key={index}
                          type="text"
                          inputMode="numeric"
                          value={digit}
                          onChange={(e) => handleCodeInput(index, e.target.value)}
                          onKeyDown={(e) => handleCodeKeyDown(index, e)}
                          onPaste={handleCodePaste}
                          className="w-12 h-14 bg-muted/30 text-foreground border border-border/50 rounded-xl focus:border-foreground/40 focus:bg-muted/40 focus:outline-none text-xl font-mono text-center transition-all"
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
                      className="w-full bg-foreground text-background py-4 rounded-xl font-semibold text-sm hover:scale-[1.02] active:scale-[0.98] transition-transform shadow-lg shadow-foreground/10 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100"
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

                  {/* Skip option */}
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
                    className="w-16 h-16 rounded-full bg-[#10b981]/10 flex items-center justify-center mb-4"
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
                  <div className="w-10 h-10 border-3 border-muted border-t-foreground rounded-full animate-spin mb-4" />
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
        /* Headline: fade in, then fade out */
        .headline {
          animation: headlineFade 5s ease both;
        }

        /* Files: float, then swoosh */
        .file-card {
          animation: 
            fileFloat 2s ease-in-out infinite,
            fileSwoosh 2s cubic-bezier(0.68, -0.55, 0.27, 1.55) 2s both;
          animation-delay: 0s, calc(2s + var(--delay));
          transform: translate(var(--start-x), var(--start-y)) rotate(var(--start-rotate));
        }

        /* Laptop: slide up */
        .laptop {
          animation: laptopSlide 2s cubic-bezier(0.34, 1.56, 0.64, 1) 1.8s both;
        }

        /* Logo content: fade in */
        .logo-content {
          animation: fadeIn 0.8s ease 3.5s both;
        }

        /* Animated border gradient */
        .border-gradient {
          background: linear-gradient(90deg, 
            transparent 0%, 
            var(--muted-foreground) 50%, 
            transparent 100%);
          opacity: 0.2;
          height: 2px;
          width: 200%;
          animation: borderMove 3s linear infinite;
        }

        /* Border sweep animation */
        .border-sweep {
          background: linear-gradient(90deg, 
            transparent 0%, 
            var(--muted-foreground) 50%, 
            transparent 100%);
          opacity: 0.25;
          width: 200%;
          animation: borderSweep 4s linear infinite;
        }

        @keyframes borderMove {
          0% {
            transform: translateX(-50%);
          }
          100% {
            transform: translateX(0%);
          }
        }

        @keyframes borderSweep {
          0% {
            transform: translateX(-50%);
          }
          100% {
            transform: translateX(0%);
          }
        }

        @keyframes headlineFade {
          0% {
            opacity: 0;
            transform: translateY(-20px);
          }
          15% {
            opacity: 1;
            transform: translateY(0);
          }
          65% {
            opacity: 1;
            transform: translateY(0);
          }
          85% {
            opacity: 0;
            transform: translateY(-10px);
          }
          100% {
            opacity: 0;
            transform: translateY(-10px);
          }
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
          0% {
            transform: translateY(100vh);
            opacity: 0;
          }
          100% {
            transform: translateY(0);
            opacity: 1;
          }
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes scaleIn {
          0% {
            transform: scale(0);
            opacity: 0;
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
}