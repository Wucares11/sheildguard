import { Paragraph } from "../shared/Paragraph";

interface ServiceProps {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export const Service = ({ title, description, icon }: ServiceProps) => {
  return (
    <div
      className="p-6 sm:p-7 lg:p-8 rounded-3xl border border-box-border bg-box-bg shadow-md
                    shadow-box-shadow relative overflow-hidden group hover:border-indigo-500/40 transition-all duration-300 hover:-translate-y-1"
    >
      <div className="rounded-2xl bg-blue-50 dark:bg-slate-800 border border-blue-100 dark:border-slate-700/60 p-3.5 text-blue-600 dark:text-blue-400 w-max relative group-hover:scale-110 transition-transform duration-300">
        {icon}
      </div>
      <div className="mt-6 space-y-3 relative">
        <h2 className="text-lg md:text-xl font-semibold text-heading-1">
          {title}
        </h2>
        <Paragraph>{description}</Paragraph>
      </div>
    </div>
  );
};
