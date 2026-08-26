import { Paragraph } from "../shared/Paragraph";

interface InfoProps {
  title: string;
  description: string;
  children?: React.ReactNode;
}

export const Info = ({ title, description, children }: InfoProps) => {
  return (
    <div
      className="p-5 sm:p-6 lg:p-7 rounded-3xl border border-box-border bg-box-bg shadow-md
                    shadow-box-shadow relative overflow-hidden group hover:border-indigo-500/40 transition-all duration-300"
    >
      <div className="rounded-2xl bg-blue-50 dark:bg-slate-800 border border-blue-100 dark:border-slate-700/60 p-3 text-blue-600 dark:text-blue-400 w-max relative mb-4">
        {children}
      </div>
      <h2 className="text-heading-1 relative font-semibold md:text-xl mb-2">
        {title}
      </h2>
      <Paragraph>{description}</Paragraph>
    </div>
  );
};
