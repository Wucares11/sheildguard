import { Container } from "../shared/Container";

export const Numbers = () => {
  return (
    <section className="relative mt-12 md:mt-16">
      <Container className="flex justify-center align-center">
        <div
          className="mx-auto lg:mx-0 p-6 sm:p-8 max-w-5xl rounded-3xl bg-box-bg
                        border border-box-border shadow-lg shadow-box-shadow md:divide-x divide-box-border
                        grid grid-cols-2 md:grid-cols-4 gap-y-6 md:gap-y-0"
        >
          <div className="text-center px-4 sm:px-6">
            <h2 className="font-bold text-2xl sm:text-3xl md:text-4xl text-heading-1 tracking-tight">
              10M+
            </h2>
            <p className="mt-2 text-sm sm:text-base text-heading-3"> Threats Blocked Daily</p>
          </div>
          <div className="text-center px-4 sm:px-6">
            <h2 className="font-bold text-2xl sm:text-3xl md:text-4xl text-heading-1 tracking-tight">
              500+
            </h2>
            <p className="mt-2 text-sm sm:text-base text-heading-3"> Enterprise SOCs</p>
          </div>
          <div className="text-center px-4 sm:px-6">
            <h2 className="font-bold text-2xl sm:text-3xl md:text-4xl text-heading-1 tracking-tight">
              99.99%
            </h2>
            <p className="mt-2 text-sm sm:text-base text-heading-3"> SLA Defense Uptime</p>
          </div>
          <div className="text-center px-4 sm:px-6">
            <h2 className="font-bold text-2xl sm:text-3xl md:text-4xl text-heading-1 tracking-tight">
              &lt; 1ms
            </h2>
            <p className="mt-2 text-sm sm:text-base text-heading-3"> Detection Latency</p>
          </div>
        </div>
      </Container>
    </section>
  );
};
