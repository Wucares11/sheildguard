import React, { useState, useEffect } from "react";
import { Button } from "../shared/Button";

interface AuditModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AuditModal: React.FC<AuditModalProps> = ({ isOpen, onClose }) => {
  const [companyName, setCompanyName] = useState("");
  const [email, setEmail] = useState("");
  const [cloudProvider, setCloudProvider] = useState("AWS");
  const [endpoints, setEndpoints] = useState("50-250");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/leads/audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          companyName,
          email,
          cloudProvider,
          endpoints,
          message,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to schedule audit.");
      }

      setSuccess(true);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unexpected error occurred. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleResetAndClose = () => {
    setSuccess(false);
    setError(null);
    setCompanyName("");
    setEmail("");
    setMessage("");
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs animate-in fade-in duration-200"
      onClick={handleResetAndClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="relative w-full max-w-lg rounded-3xl bg-box-bg border border-box-border shadow-2xl p-6 sm:p-8 overflow-hidden text-left"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={handleResetAndClose}
          aria-label="Close modal"
          className="absolute top-5 right-5 text-heading-3 hover:text-heading-1 p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-5 h-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {success ? (
          <div className="text-center py-6 space-y-4">
            <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400 rounded-full flex items-center justify-center mx-auto text-2xl shadow-inner">
              ???
            </div>
            <h3 className="text-2xl font-bold text-heading-1">Audit Scheduled!</h3>
            <p className="text-heading-3 text-sm sm:text-base">
              Thank you, <strong className="text-heading-1">{companyName}</strong>. Our SecOps engineering team will analyze your infrastructure profile and email <strong className="text-heading-1">{email}</strong> within 2 hours.
            </p>
            <div className="pt-4">
              <Button onClick={handleResetAndClose} className="w-full">
                Done
              </Button>
            </div>
          </div>
        ) : (
          <div>
            <div className="mb-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800 mb-2">
                ?? Enterprise Security Assessment
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-heading-1">
                Schedule Zero-Trust Audit
              </h2>
              <p className="text-sm text-heading-3 mt-1">
                Get a comprehensive vulnerability assessment and perimeter defense map.
              </p>
            </div>

            {error && (
              <div className="mb-4 p-3 rounded-xl bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 text-sm">
                ?? {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4 text-heading-3 text-sm">
              <div>
                <label className="block font-medium text-heading-2 mb-1">
                  Company Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="Acme Technologies, Inc."
                  className="w-full px-4 py-2.5 rounded-xl border border-box-border bg-body text-heading-1 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
                />
              </div>

              <div>
                <label className="block font-medium text-heading-2 mb-1">
                  Work Email <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ciso@acme.com"
                  className="w-full px-4 py-2.5 rounded-xl border border-box-border bg-body text-heading-1 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-medium text-heading-2 mb-1">
                    Primary Cloud Provider
                  </label>
                  <select
                    value={cloudProvider}
                    onChange={(e) => setCloudProvider(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-box-border bg-body text-heading-1 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
                  >
                    <option value="AWS">Amazon Web Services (AWS)</option>
                    <option value="GCP">Google Cloud Platform (GCP)</option>
                    <option value="Azure">Microsoft Azure</option>
                    <option value="Multi-Cloud">Multi-Cloud / Hybrid</option>
                    <option value="On-Premises">On-Premises Infrastructure</option>
                  </select>
                </div>

                <div>
                  <label className="block font-medium text-heading-2 mb-1">
                    Endpoints / Nodes
                  </label>
                  <select
                    value={endpoints}
                    onChange={(e) => setEndpoints(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-box-border bg-body text-heading-1 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
                  >
                    <option value="1-50">1 - 50 Endpoints</option>
                    <option value="50-250">50 - 250 Endpoints</option>
                    <option value="250-1000">250 - 1,000 Endpoints</option>
                    <option value="1000+">1,000+ Enterprise Nodes</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-medium text-heading-2 mb-1">
                  Specific Requirements or Vulnerabilities (Optional)
                </label>
                <textarea
                  rows={2}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="E.g., Preparing for SOC 2 Type II audit, Kubernetes security review..."
                  className="w-full px-4 py-2 rounded-xl border border-box-border bg-body text-heading-1 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all resize-none"
                />
              </div>

              <div className="pt-2">
                <Button className="w-full py-3.5 text-base">
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Submitting Request...
                    </span>
                  ) : (
                    "Submit Audit Request"
                  )}
                </Button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
