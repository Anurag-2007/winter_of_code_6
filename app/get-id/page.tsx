
"use client";

import { useState } from "react";

type Participant = {
  name: string;
};

export default function GetIdPage() {
  const [email, setEmail] = useState("");
  const [participant, setParticipant] = useState<Participant | null>(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleVerify(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setLoading(true);
    setMessage("");
    setParticipant(null);

    try {
      const response = await fetch("/api/verify", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        setMessage(data.message || "Verification failed. Please try again.");
        return;
      }

      setParticipant(data.participant);
    } catch {
      setMessage("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-black text-white px-5 py-20">
      <div className="max-w-3xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-12">
          <p className="text-[#609CFF] tracking-[0.3em] text-xs font-semibold mb-4">
            WINTER OF CODE 6.0
          </p>

          <h1 className="font-[var(--font-chakra)] text-4xl md:text-6xl font-bold mb-4">
            GET YOUR ID CARD
          </h1>

          <p className="text-white/50 text-sm md:text-base">
            Verify your registration and generate your participant identity card.
          </p>
        </div>

        {/* Verification form */}
        {!participant && (
          <form
            onSubmit={handleVerify}
            className="max-w-xl mx-auto border border-white/10 bg-white/[0.03] rounded-2xl p-6 md:p-8"
          >
            <label className="block text-sm text-white/70 mb-3">
              Registered Devfolio Email
            </label>

            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full bg-black border border-white/15 rounded-xl px-4 py-4 text-white outline-none focus:border-[#609CFF] transition-colors placeholder:text-white/25"
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-5 bg-[#609CFF] hover:bg-[#4b8cf5] disabled:opacity-50 text-black font-bold rounded-xl py-4 transition-all"
            >
              {loading ? "VERIFYING..." : "VERIFY & GENERATE ID CARD"}
            </button>

            {message && (
              <p
                role="alert"
                className="mt-5 text-center text-sm text-red-400"
              >
                {message}
              </p>
            )}

            <p className="text-xs text-white/35 text-center mt-5 leading-relaxed">
              Use the same email address you used for your Winter of Code 6.0
              Devfolio registration.
            </p>
          </form>
        )}

        {/* Participant ID Card */}
        {participant && (
          <div className="max-w-xl mx-auto">
            <div
              id="woc-id-card"
              className="relative overflow-hidden rounded-2xl border border-[#609CFF]/40 bg-gradient-to-br from-[#101c35] via-[#080d19] to-black p-7 md:p-10 shadow-[0_0_50px_rgba(96,156,255,0.12)]"
            >
              {/* Decorative elements */}
              <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-[#609CFF]/10 blur-3xl" />

              <div className="relative z-10">
                <div className="flex justify-between items-start gap-4 mb-12">
                  <div>
                    <p className="text-[#609CFF] text-xs tracking-[0.25em] font-bold">
                      GDG ON CAMPUS
                    </p>
                    <p className="text-white/40 text-[10px] tracking-widest mt-1">
                      IIIT KALYANI
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="text-white font-bold text-lg">WOC<span className="text-[#609CFF]">6.0</span></p>
                    <p className="text-white/40 text-[9px] tracking-widest">
                      PARTICIPANT CARD
                    </p>
                  </div>
                </div>

                <p className="text-white/40 text-xs tracking-[0.25em] mb-3">
                  VERIFIED PARTICIPANT
                </p>

                <h2 className="font-[var(--font-chakra)] text-3xl md:text-4xl font-bold break-words">
                  {participant.name}
                </h2>

                <div className="h-px bg-gradient-to-r from-[#609CFF]/70 to-transparent my-8" />

                <div className="flex justify-between items-end gap-4">
                  <div>
                    <p className="text-white/40 text-[9px] tracking-widest">
                      EVENT
                    </p>
                    <p className="text-white/80 text-sm mt-1">
                      Winter of Code 6.0
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="text-[#609CFF] text-xs font-bold tracking-widest">
                      VERIFIED
                    </p>
                    <p className="text-white/35 text-[9px] mt-1">
                      2027 EDITION
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <p className="text-center text-white/40 text-xs mt-5">
              Your Winter of Code 6.0 participant identity card.
            </p>

            <button
              onClick={() => window.print()}
              className="w-full mt-6 border border-white/20 hover:border-[#609CFF] rounded-xl py-4 text-sm font-semibold transition-colors"
            >
              PRINT / SAVE AS PDF
            </button>

            <button
              onClick={() => {
                setParticipant(null);
                setEmail("");
                setMessage("");
              }}
              className="w-full mt-3 text-white/40 hover:text-white text-sm py-2"
            >
              Verify another email
            </button>
          </div>
        )}

        <p className="text-center text-white/25 text-xs mt-16">
          WINTER OF CODE 6.0 · GDG ON CAMPUS IIIT KALYANI
        </p>
      </div>
    </main>
  );
}
