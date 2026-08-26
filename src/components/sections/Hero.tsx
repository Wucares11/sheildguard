import { useState } from "react";
import { Button } from "../shared/Button";
import { Container } from "../shared/Container";
import { Paragraph } from "../shared/Paragraph";
import { Numbers } from "./Numbers";

export const Hero = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setLoading(true);
    setSuccessMessage(null);
    setErrorMessage(null);

    try {
      const res = await fetch("/api/leads/trial", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to start trial.");
      }

      setSuccessMessage(data.message || "14-Day Free Trial activated! Check your email.");
      setEmail("");
    } catch (err: unknown) {
      if (err instanceof Error) {
        setErrorMessage(err.message);
      } else {
        setErrorMessage("An unexpected error occurred. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative pt-32 lg:pt-36">
      {" "}
      <Container className="flex flex-col lg:flex-row gap-10 lg:gap-12">
        <div className="absolute w-full lg:w-1/2 inset-y-0 lg:right-0 pointer-events-none">
          <span
            className="absolute -left-6 md:left-4 top-24 lg:top-28 w-28 h-28 rotate-90 
                        skew-x-12 rounded-3xl bg-gradient-to-r from-blue-600 to-indigo-600
                        blur-2xl opacity-30 dark:opacity-60 lg:block hidden"
          ></span>
          <span className="absolute right-4 bottom-12 w-28 h-28 rounded-3xl bg-indigo-500 blur-2xl opacity-20 dark:opacity-40"></span>
        </div>

        <div
          className="relative flex flex-col items-center text-center lg:text-left lg:py-8 lg:items-start
                        lg:max-w-none max-w-3xl mx-auto lg:mx-0 lg:flex-1 lg:w-1/2"
        >
          <h1 className="text-heading-1 text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-bold tracking-tight">
            Defend Your Infrastructure
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 ml-2">
              with Next-Gen Defense
            </span>
          </h1>
          <Paragraph className="mt-8">
            ShieldGuard provides autonomous cloud security, real-time threat intelligence,
            and proactive vulnerability management. Stop breaches before they happen with
            enterprise-grade zero-trust architecture.
          </Paragraph>
          <div className="mt-10 w-full flex flex-col max-w-md mx-auto lg:mx-0">
            <form
              onSubmit={handleSubmit}
              className="py-1.5 pl-6 w-full pr-1.5 flex gap-3 items-center text-heading-3
                                        shadow-lg shadow-box-shadow border border-box-border
                                        bg-box-bg rounded-full ease-linear focus-within:bg-box-bg
                                        focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20 transition-all duration-200"
            >
              <span className="min-w-max pr-2 border-r border-box-border text-slate-400 dark:text-slate-500">
                {" "}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                  className="w-5 h-5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21.75 9v.906a2.25 2.25 0 01-1.183 1.981l-6.478 3.488M2.25 9v.906a2.25 2.25 0 001.183 1.981l6.478 3.488m8.839 2.51l-4.66-2.51m0 0l-1.023-.55a2.25 2.25 0 00-2.134 0l-1.022.55m0 0l-4.661 2.51m16.5 1.615a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V8.844a2.25 2.25 0 011.183-1.98l7.5-4.04a2.25 2.25 0 012.134 0l7.5 4.04a2.25 2.25 0 011.183 1.98V19.5z"
                  />
                </svg>
              </span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="enterprise@company.com"
                className="w-full py-2.5 outline-none bg-transparent text-heading-1 placeholder:text-slate-400 text-sm sm:text-base"
              />
              <Button className="min-w-max text-white">
                {loading ? (
                  <span className="flex items-center gap-1.5 text-xs sm:text-sm">
                    <svg className="animate-spin h-4 w-4 text-white" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Activating...
                  </span>
                ) : (
                  <span className="relative z-[5]">Start Free Trial</span>
                )}
              </Button>
            </form>

            {successMessage && (
              <div className="mt-3 text-xs sm:text-sm font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 rounded-xl px-4 py-2 flex items-center gap-2 animate-in fade-in">
                <span>✅</span>
                <span>{successMessage}</span>
              </div>
            )}

            {errorMessage && (
              <div className="mt-3 text-xs sm:text-sm font-medium text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800 rounded-xl px-4 py-2 flex items-center gap-2 animate-in fade-in">
                <span>⚠️</span>
                <span>{errorMessage}</span>
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-1 lg:w-1/2 lg:h-auto relative lg:max-w-non lg:mx-0 mx-auto max-w-3xl">
          <img
            src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1260&q=80"
            alt="Cybersecurity & Cloud Defense"
            width={2350}
            height={2359}
            className="lg:absolute lg:w-full lg:h-full rounded-3xl object-cover lg:max-h-non max-h-96 shadow-2xl border border-box-border/60"
          />
        </div>
      </Container>
      <Numbers />
    </section>
  );
};
