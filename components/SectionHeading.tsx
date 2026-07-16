import type { LucideIcon } from "lucide-react";

interface SectionHeadingProps {
  title: string;
  icon?: LucideIcon;
  id?: string;
  className?: string;
}

export default function SectionHeading({ title, icon: Icon, id, className }: SectionHeadingProps) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className ?? ""}`}>
      <div className="h-px bg-gradient-to-r from-transparent via-green-400/50 to-transparent flex-1 max-w-[80px]" />
      <h2 id={id} className="text-green-800 text-xl md:text-2xl font-semibold flex items-center gap-2">
        {Icon && <Icon className="w-5 h-5 text-green-500" aria-hidden />}
        {title}
      </h2>
      <div className="h-px bg-gradient-to-r from-transparent via-green-400/50 to-transparent flex-1 max-w-[80px]" />
    </div>
  );
}
