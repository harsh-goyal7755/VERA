import React from 'react';
import { LucideIcon, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';

interface ModuleCardProps {
  title: string;
  subtitle: string;
  description: string;
  icon: LucideIcon;
  badge: string;
  badgeVariant?: 'purple' | 'violet' | 'emerald' | 'amber';
  features: string[];
  statusText: string;
  onClick: () => void;
}

export const ModuleCard: React.FC<ModuleCardProps> = ({
  title,
  subtitle,
  description,
  icon: Icon,
  badge,
  badgeVariant = 'purple',
  features,
  statusText,
  onClick,
}) => {
  return (
    <Card
      clickable
      onClick={onClick}
      className="p-6 flex flex-col justify-between group relative overflow-hidden border border-[#A855F7]/20 hover:border-[#A855F7]/60"
    >
      {/* Top Header */}
      <div>
        <div className="flex items-start justify-between mb-4">
          <div className="p-3 rounded-2xl bg-gradient-to-br from-[#7C3AED]/30 to-[#A855F7]/10 border border-[#A855F7]/30 text-[#C4B5FD] group-hover:scale-105 group-hover:text-white transition-all shadow-glow-sm">
            <Icon className="w-6 h-6" />
          </div>
          <div className="flex items-center gap-2">
            <Badge variant={badgeVariant} dot>
              {badge}
            </Badge>
            <div className="p-1.5 rounded-lg bg-[#0D1020] text-[#9CA3AF] group-hover:text-white group-hover:bg-[#7C3AED]/30 transition-colors">
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </div>
        </div>

        <div className="space-y-1 mb-3">
          <span className="text-[11px] font-semibold tracking-wider text-[#A855F7] uppercase">
            {subtitle}
          </span>
          <h3 className="text-xl font-bold text-white group-hover:text-[#DDD6FE] transition-colors font-display">
            {title}
          </h3>
        </div>

        <p className="text-xs sm:text-sm text-[#9CA3AF] mb-5 leading-relaxed line-clamp-2">
          {description}
        </p>

        {/* Feature Checkpoints */}
        <div className="space-y-2 mb-6">
          {features.map((feat, i) => (
            <div key={i} className="flex items-center gap-2 text-xs text-[#D1D5DB]">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#A855F7] flex-shrink-0" />
              <span>{feat}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Footer Status */}
      <div className="pt-4 border-t border-[#A855F7]/15 flex items-center justify-between text-xs">
        <span className="text-[#9CA3AF] flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          {statusText}
        </span>
        <span className="text-[#C4B5FD] font-semibold group-hover:translate-x-1 transition-transform flex items-center gap-1">
          Open Module &rarr;
        </span>
      </div>
    </Card>
  );
};
