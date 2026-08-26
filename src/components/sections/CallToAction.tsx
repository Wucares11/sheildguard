import { useState } from "react";
import { Button } from "../shared/Button";
import { Container } from "../shared/Container";
import { Paragraph } from "../shared/Paragraph";
import { AuditModal } from "../modals/AuditModal";

export const CTA = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <section id="cta" className="pb-20 relative">
        {" "}
        <Container>
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-blue-500/10 via-indigo-500/10 to-cyan-500/10 dark:from-blue-600/20 dark:via-indigo-600/20 dark:to-cyan-600/10 border border-indigo-500/20 shadow-xl shadow-box-shadow p-2">
            <div className="relative z-10 mx-auto text-center max-w-xl md:max-w-2xl py-12 md:py-16 px-6 md:px-8">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-heading-1 tracking-tight">
                {" "}
                Secure Your Enterprise With{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500">
                  Zero-Trust
                </span>{" "}
                Defense
              </h1>
              <Paragraph className="pt-8 max-w-lg mx-auto">
                Deploy ShieldGuard in under 5 minutes with zero downtime. Get end-to-end cloud
                protection, automated vulnerability patching, and 24/7 autonomous threat containment.
              </Paragraph>
              <div className="mx-auto max-w-md sm:max-w-xl pt-10">
                <Button
                  onClick={() => setIsModalOpen(true)}
                  className="px-8 py-4 text-base shadow-lg shadow-indigo-500/30"
                >
                  Schedule Security Audit
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <AuditModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
};
